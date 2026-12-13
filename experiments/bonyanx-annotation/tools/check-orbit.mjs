import assert from 'node:assert/strict'
import { chromium, webkit, firefox } from 'playwright-core'
import { preview } from 'vite'

const engine = { chromium, firefox, webkit }[process.env.BROWSER_ENGINE ?? 'chromium']
assert(engine, 'Set BROWSER_ENGINE to chromium, firefox or webkit')
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const base = 'http://127.0.0.1:' + server.httpServer.address().port
let browser

// Measure the actual direction from the hub to the dot, independent of SVG scale.
async function readOrbit(page) {
  return page.locator('.project--featured').evaluate(card => {
    const bounds = selector => card.querySelector(selector).getBoundingClientRect()
    const center = selector => {
      const r = bounds(selector)
      return [r.x + r.width / 2, r.y + r.height / 2]
    }
    const [x, y] = center('circle')
    const angle = ([a, b]) => Math.atan2(b - y, a - x) * 180 / Math.PI
    const target = bounds('.annotation .label')
    const dot = card.querySelector('.art-satellite')
    return {
      angle: angle(center('.art-satellite')),
      target: angle([target.x + 2, target.y + target.height / 2]),
      hub: [x, y - bounds('.project-art').y],
      rings: getComputedStyle(card.querySelector('.art-orbits')).transform,
      timeline: getComputedStyle(dot).animationName,
      duration: getComputedStyle(dot).transitionDuration,
    }
  })
}

function aligned(state) {
  assert(Math.abs(state.angle - state.target) < 3, JSON.stringify(state))
}
async function settle(page, position) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  if (position) {
    // A finished transition may still have one unpainted frame in WebKit.
    await page.waitForFunction(position => {
      const style = getComputedStyle(document.querySelector('.project--featured .art-satellite'))
      const matrix = new DOMMatrix(style.transform === 'none' ? undefined : style.transform)
      const target = position === 'aligned' ? parseFloat(style.getPropertyValue('--orbit-turn')) : 0
      return Math.abs(Math.atan2(matrix.b, matrix.a) * 180 / Math.PI - target) < .01
    }, position)
  }
  return readOrbit(page)
}

try {
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_BIN : undefined })
  const page = await browser.newPage({ viewport: { width: 1366, height: 850 }, reducedMotion: 'no-preference' })
  page.setDefaultTimeout(10000)
  await page.goto(base)
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => document.fonts.ready)
  const card = page.locator('.project--featured')
  const link = page.locator('#case-link')
  for (const width of [1366, 768, 689, 688, 390, 320]) {
    await page.setViewportSize({ width, height: 850 })
    await card.evaluate(el => el.scrollIntoView({ block: 'center' }))
    await card.locator('.annotation').hover()
    const rest = await settle(page, 'rest')
    assert(Math.abs(rest.angle + 44) < .1)
    const hitArea = await link.boundingBox()
    await link.hover()
    const active = await settle(page, 'aligned')
    aligned(active)
    assert.deepEqual(active.hub, rest.hub)
    assert.equal(active.rings, rest.rings)
    assert.deepEqual(await link.boundingBox(), hitArea)
    await card.locator('h3').hover()
    assert(Math.abs((await settle(page, 'rest')).angle - rest.angle) < .1)
  }
  await page.locator('#work').focus()
  await page.keyboard.press('Tab')
  assert(await link.evaluate(a => a.matches(':focus-visible')))
  aligned(await settle(page, 'aligned'))
  await page.keyboard.press('Enter')
  await page.waitForSelector('#services-detail:focus')
  await page.goBack()
  await page.waitForSelector('#case-link:focus')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await link.hover()
  const reduced = await settle(page)
  aligned(reduced)
  assert.equal(reduced.duration, '0s')
  assert.equal(reduced.timeline, 'none')
  await page.close()

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true })
  phone.setDefaultTimeout(10000)
  await phone.goto(base)
  await phone.waitForSelector('html[data-docked]')
  await phone.evaluate(() => document.fonts.ready)
  async function enter(fraction) {
    await phone.locator('.project--featured').evaluate((el, f) => {
      const { top, height } = el.getBoundingClientRect()
      scrollBy(0, top - innerHeight + f * height)
    }, fraction)
    return settle(phone)
  }
  const start = await enter(.2)
  const middle = await enter(.5)
  const end = await enter(.95)
  const reverse = await enter(.5)
  aligned(end)
  if (start.timeline === 'align-satellite') {
    assert(start.angle < middle.angle && middle.angle < end.angle)
    assert(Math.abs(middle.angle - reverse.angle) < 1)
  } else aligned(start)
  await phone.emulateMedia({ reducedMotion: 'reduce' })
  const still = await enter(.2)
  aligned(still)
  assert.equal(still.timeline, 'none')
  await enter(.95)
  await phone.locator('#case-link').tap()
  await phone.waitForSelector('#services-detail:focus')
  console.log(engine.name(), 'passed hover, alignment, Tab, Back, touch and reduced motion. Touch timeline:', start.timeline)
} finally {
  await browser?.close()
  await server.close()
}
