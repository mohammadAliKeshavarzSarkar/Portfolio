import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'

const engine = { chromium, firefox, webkit }[process.env.BROWSER_ENGINE ?? 'chromium']
assert(engine, 'Set BROWSER_ENGINE to chromium, firefox or webkit')
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const base = 'http://127.0.0.1:' + server.httpServer.address().port
const row = '#project-link-ghahveh-khavarmiane'
const hand = row + ' .art-hand'
let browser

async function waitForAngle(page, degrees) {
  await page.waitForFunction(({ hand, degrees }) => {
    const m = document.querySelector(hand).getScreenCTM()
    return Math.abs(Math.atan2(m.b, m.a) * 180 / Math.PI - degrees) < .01
  }, { hand, degrees })
}

// Measure the painted geometry to catch a tilted parent or a moving dial.
async function geometry(link) {
  return link.evaluate(el => {
    const ticks = [...el.querySelectorAll('.art-clock path')]
    const fixed = [el, ...el.querySelectorAll('h3, p, svg > g:last-child')]
    const pointer = el.querySelector('.art-hand')
    const tip = pointer.getPointAtLength((pointer.getTotalLength() - pointer.getBBox().width) / 2)
    const { x, y } = tip.matrixTransform(pointer.getScreenCTM())
    return {
      // Vertical SVG lines can have empty client rects. Check both endpoints directly.
      ticks: ticks.map(tick => [0, tick.getTotalLength()].map(distance => {
        const point = tick.getPointAtLength(distance).matrixTransform(tick.getScreenCTM())
        return [point.x, point.y]
      })),
      fixed: fixed.map(node => {
        const { x, y, width, height } = node.getBoundingClientRect()
        return [x, y, width, height]
      }),
      x, y,
    }
  })
}

try {
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_BIN : undefined })
  const page = await browser.newPage({ reducedMotion: 'no-preference' })
  page.setDefaultTimeout(20000)
  const link = page.locator(row)
  for (const width of [1366, 390, 320]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto(base)
    await page.waitForSelector('html[data-docked]')
    await page.evaluate(() => document.fonts.ready)
    await page.mouse.move(0, 422)
    await link.evaluate(el => el.scrollIntoView({ block: 'center' }))
    await waitForAngle(page, -30)
    assert.match(await link.innerText(), /in one day/)
    const start = await geometry(link)
    await link.hover()
    await waitForAngle(page, 0)
    const end = await geometry(link)
    assert.equal(end.fixed.length, 4)
    assert.equal(end.ticks.length, 48)
    assert.deepEqual(end.fixed, start.fixed)
    assert.deepEqual(end.ticks, start.ticks)
    const [tickX, tickY] = end.ticks[0][1]
    assert(Math.abs(end.x - tickX) < .1 && end.y > tickY, JSON.stringify({ tip: [end.x, end.y], tickX, tickY }))
    assert(start.x < end.x && start.y > end.y)
    console.log(width, 'pointer tip travel in px', Math.hypot(end.x - start.x, end.y - start.y).toFixed(2))
    await page.mouse.down()
    await page.mouse.move(0, 422)
    await page.mouse.up()
    await waitForAngle(page, -30)
  }

  await page.locator('#project-link-kala-chemie').focus()
  await page.keyboard.press('Tab')
  assert(await link.evaluate(el => el.matches(':focus-visible')))
  await waitForAngle(page, 0)
  await page.keyboard.press('Enter')
  await page.waitForSelector('#project-story:focus')
  assert.equal(await page.locator('.case-byline .art-hand').isVisible(), false)
  await page.goBack()
  await page.waitForSelector(row + ':focus')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.keyboard.press('Tab')
  await waitForAngle(page, 0)
  assert.equal(await page.locator(hand).evaluate(el => getComputedStyle(el).transitionDuration), '0s')
  await page.close()

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true })
  phone.setDefaultTimeout(20000)
  await phone.goto(base)
  await phone.waitForSelector('html[data-docked]')
  await phone.evaluate(() => document.fonts.ready)
  const enter = fraction => phone.locator(hand).evaluate(async (pointer, f) => {
    const { top, height } = pointer.closest('a').getBoundingClientRect()
    scrollBy(0, top - innerHeight + height * f)
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const m = pointer.getScreenCTM()
    return Math.atan2(m.b, m.a) * 180 / Math.PI
  }, fraction)
  const early = await enter(.1)
  const middle = await enter(.5)
  const end = await enter(1.2)
  const reverse = await enter(.5)
  const timeline = await phone.locator(hand).evaluate(el => getComputedStyle(el).animationName)
  console.log(engine.name(), timeline, [early, middle, end, reverse].map(n => n.toFixed(2)))
  if (timeline === 'sweep-hand') assert(early < middle && middle < end)
  else assert.deepEqual([early, middle], [0, 0])
  assert(Math.abs(end) < .01 && Math.abs(middle - reverse) < .5)
  await phone.locator(row).tap()
  await phone.waitForSelector('#project-story:focus')
  await phone.locator('#case-return').tap()
  await phone.waitForSelector(row + ':focus')
  console.log('Keyboard, Back, reduced motion and one-tap case return passed')
} finally {
  await browser?.close()
  await server.close()
}
