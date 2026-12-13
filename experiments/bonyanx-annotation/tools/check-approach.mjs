import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'

const engine = { chromium, firefox, webkit }[process.env.BROWSER_ENGINE ?? 'chromium']
assert(engine, 'Use chromium, firefox or webkit')
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser

async function sample(page, fraction) {
  return page.evaluate(async fraction => {
    const section = document.querySelector('.home-approach')
    const mark = section.querySelector('.approach-mark')
    const slash = mark.querySelector('.code-slash')
    scrollBy(0, mark.getBoundingClientRect().top - innerHeight * (1 - fraction))
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const bounds = section.getBoundingClientRect()
    const items = [...section.querySelectorAll('h2, p, a, .approach-mark, path:first-child')]
    return {
      geometry: items.map(node => {
        const { x, y, width, height } = node.getBoundingClientRect()
        return [x, y - bounds.top, width, height].map(Math.round)
      }),
      visible: items.every(node => getComputedStyle(node).opacity === '1'),
      heading: getComputedStyle(section.querySelector('h2')).animationName,
      scale: new DOMMatrix(getComputedStyle(slash).transform === 'none' ? undefined : getComputedStyle(slash).transform).a,
    }
  }, fraction)
}

try {
  const base = 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_BIN : undefined })
  for (const [width, height, hasTouch] of [[1366, 850, false], [390, 844, true]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch, reducedMotion: 'no-preference' })
    page.setDefaultTimeout(8000)
    await page.goto(base)
    await page.waitForSelector('html[data-docked]')
    await page.evaluate(() => document.fonts.ready)
    const link = page.getByRole('link', { name: 'Kala Chemie', exact: true })
    const supports = await page.evaluate(() => CSS.supports('(animation-timeline: view()) and (animation-range: entry 0% cover 26%)'))
    const first = await sample(page, -.03)
    const middle = await sample(page, .1)
    const last = await sample(page, .3)
    const reverse = await sample(page, .1)
    for (const state of [first, middle, last, reverse]) {
      assert(state.visible)
      assert.equal(state.heading, 'none')
      assert.deepEqual(state.geometry, first.geometry)
    }
    assert.equal(last.scale, 1)
    assert(Math.abs(middle.scale - reverse.scale) < .01)
    if (supports) assert(first.scale < middle.scale && middle.scale < last.scale)
    else assert.equal(first.scale, 1)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal((await sample(page, .05)).scale, 1)
    assert.equal((await sample(page, .3)).scale, 1)
    if (!hasTouch) await page.emulateMedia({ reducedMotion: 'no-preference' })

    await link.evaluate(a => a.scrollIntoView({ block: 'center' }))
    assert((await link.boundingBox()).height >= 44)
    const origin = await page.evaluate(() => scrollY)
    const activate = node => hasTouch ? node.tap() : node.press('Enter')
    const focused = id => page.waitForFunction(id => document.activeElement.id === id, id)
    await activate(link)
    await focused('project-story')
    await page.goBack()
    await focused('kala-story-link')
    await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, origin)
    await activate(link)
    await focused('project-story')
    await activate(page.getByRole('link', { name: 'Back to How I work', exact: true }))
    await focused('kala-story-link')
    assert.equal(page.url(), base + '/index.html#kala-story-link')
    await page.keyboard.press('Tab')
    await focused('home-about-link')
    console.log(engine.name(), width, supports ? 'Scroll and reverse' : 'Static fallback', 'passed with reduced motion, Back and case return.')
    await page.close()
  }
} finally {
  await browser?.close()
  await server.close()
}
