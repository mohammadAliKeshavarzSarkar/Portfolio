import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'

const engine = { chromium, firefox, webkit }[process.env.BROWSER_ENGINE ?? 'chromium']
assert(engine, 'Set BROWSER_ENGINE to chromium, firefox or webkit')
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const base = 'http://127.0.0.1:' + server.httpServer.address().port
const id = 'project-link-poushesh-caspian'
const row = '#' + id
const cover = row + ' .art-cover'
let browser

async function position(page, expected) {
  await page.waitForFunction(({ cover, expected }) => {
    const value = getComputedStyle(document.querySelector(cover)).transform
    const y = value === 'none' ? 0 : new DOMMatrix(value).f
    return Math.abs(y - expected) < .01
  }, { cover, expected })
}

// Compare in screen coordinates so a moving parent cannot mask a moving sheet.
async function geometry(page) {
  return page.locator(row).evaluate(link => {
    const sheet = link.querySelector('.art-cover')
    const bounds = node => {
      const { x, y, width, height } = node.getBoundingClientRect()
      return [x, y, width, height]
    }
    const back = [...link.querySelectorAll('svg > g > path')]
    const stationary = [link, link.querySelector('h3'), link.querySelector('p'), ...back]
    return {
      fixed: stationary.map(bounds),
      moving: [...sheet.querySelectorAll('path, circle')].map(bounds),
    }
  })
}

try {
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_BIN : undefined })
  const page = await browser.newPage({ reducedMotion: 'no-preference' })
  page.setDefaultTimeout(15000)
  const link = page.locator(row)
  for (const width of [1366, 390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto(base)
    await page.waitForSelector('html[data-docked]')
    await page.evaluate(() => document.fonts.ready)
    await page.mouse.move(0, 422)
    await link.evaluate(a => a.scrollIntoView({ block: 'center' }))
    await position(page, -32)
    const start = await geometry(page)
    // Keep the pointer off the viewport edges so drag cancellation cannot auto-scroll.
    const [left, top, w, h] = start.fixed[0]
    await page.mouse.move(left + w / 2, top + h / 2)
    await position(page, 0)
    const end = await geometry(page)
    assert.equal(end.fixed.length, 11)
    assert.deepEqual(end.fixed, start.fixed)
    assert.equal(end.moving.length, 3)
    const offsets = end.moving.map(([x, y], i) => [x - start.moving[i][0], y - start.moving[i][1]])
    const [dx, dy] = offsets[0]
    assert(dx < 0 && dy > 0)
    assert(offsets.every(([x, y]) => Math.hypot(x - dx, y - dy) < .1))
    console.log(width, 'cover travel in px', Math.hypot(dx, dy).toFixed(2))
    await page.mouse.down()
    await page.mouse.move(0, 422)
    await page.mouse.up()
    await position(page, -32)
  }
  await page.locator('#case-link').focus()
  await page.keyboard.press('Tab')
  assert(await link.evaluate(a => a.matches(':focus-visible')))
  await position(page, 0)
  await page.keyboard.press('Enter')
  await page.waitForSelector('#project-story:focus')
  // Compare rendered transforms. Firefox can serialize an untransformed SVG group as ''.
  const byline = page.locator('.case-byline .art-cover')
  await byline.waitFor({ state: 'visible' })
  assert(await byline.evaluate(el => {
    const sheet = el.getScreenCTM()
    const stack = el.parentElement.getScreenCTM()
    return ['a', 'b', 'c', 'd', 'e', 'f'].every(key => Math.abs(sheet[key] - stack[key]) < .01)
      && el.getAnimations({ subtree: true }).length === 0
  }))
  await page.goBack()
  await page.waitForSelector(row + ':focus')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.mouse.move(0, 0)
  await page.keyboard.press('Tab')
  await position(page, 0)
  assert.equal(await page.locator(cover).evaluate(el => getComputedStyle(el).transitionDuration), '0s')
  await page.close()

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true })
  phone.setDefaultTimeout(15000)
  await phone.goto(base)
  await phone.waitForSelector('html[data-docked]')
  await phone.evaluate(() => document.fonts.ready)
  const enter = fraction => phone.locator(row).evaluate(async (link, f) => {
    const { top, height } = link.getBoundingClientRect()
    scrollBy(0, top - innerHeight + height * f)
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const style = getComputedStyle(link.querySelector('.art-cover'))
    return style.transform === 'none' ? 0 : new DOMMatrix(style.transform).f
  }, fraction)
  const early = await enter(.1)
  const middle = await enter(.5)
  const final = await enter(1.2)
  const reverse = await enter(.5)
  const timeline = await phone.locator(cover).evaluate(el => getComputedStyle(el).animationName)
  if (timeline === 'seat-cover') assert(early < middle && middle < final)
  else assert.equal(early, 0)
  assert.equal(final, 0)
  assert(Math.abs(middle - reverse) < .5)
  await phone.locator(row).tap()
  await phone.waitForSelector('#project-story:focus')
  await phone.locator('#case-return').tap()
  await phone.waitForSelector(row + ':focus')
  console.log(engine.name(), 'keyboard, Back, reduced motion and one-tap case return passed. Touch timeline:', timeline)
} finally {
  await browser?.close()
  await server.close()
}
