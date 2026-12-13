import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })
try {
  const url = 'http://127.0.0.1:' + server.httpServer.address().port
  const page = await browser.newPage({ viewport: { width: 1366, height: 850 } })
  page.setDefaultTimeout(5000)
  await page.goto(url)
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => document.fonts.ready)
  const title = page.getByRole('heading', { level: 1, name: 'Mohammad Ali Keshavarz', exact: true })
  const bounds = await title.boundingBox()
  const ink = 'rgb(22, 22, 22)'
  const signal = 'rgb(230, 75, 60)'
  const waitForColor = color => page.waitForFunction(color =>
    [...document.querySelectorAll('#name .initial')].every(node => getComputedStyle(node).color === color), color)
  assert.deepEqual(await title.locator('.initial').allTextContents(), ['M', 'A', 'K'])
  await waitForColor(ink)
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  assert(await page.locator('#home-nav').evaluate(node => node.matches(':focus-visible')))
  await waitForColor(signal)
  await page.keyboard.press('Tab')
  await waitForColor(ink)
  await title.locator('.name-word').last().hover()
  await waitForColor(signal)
  assert.deepEqual(await title.boundingBox(), bounds)
  assert.deepEqual(await title.locator('.initial').evaluateAll(nodes =>
    nodes.map(node => getComputedStyle(node).transitionDelay)), ['0s', '0.045s', '0.09s'])
  await page.mouse.move(0, 0)
  await waitForColor(ink)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('#home-nav').hover()
  await waitForColor(signal)
  assert(await title.locator('.initial').evaluateAll(nodes =>
    nodes.every(node => getComputedStyle(node).transitionDuration === '0s')))
  const mobile = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } })
  await mobile.goto(url)
  await mobile.waitForSelector('html[data-docked]')
  await mobile.locator('.name-word').first().tap()
  assert.equal(await mobile.locator('.initial').first().evaluate(node => getComputedStyle(node).color), ink)
  console.log('Name, logo focus, hover, geometry, reduced motion and touch passed.')
} finally {
  await browser.close()
  await server.close()
}
