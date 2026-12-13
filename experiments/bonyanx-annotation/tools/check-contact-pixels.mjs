import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })
try {
  const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/about/index.html#contact'
  const page = await browser.newPage({ viewport: { width: 1366, height: 850 } })
  page.setDefaultTimeout(6000)
  await page.goto(url)
  const cells = page.locator('.contact-pixels i')
  await cells.first().waitFor({ state: 'attached' })
  await page.evaluate(() => document.fonts.ready)
  const panel = page.locator('.contact')
  const bounds = await panel.boundingBox()
  const active = () => panel.evaluate(el => el.querySelector('.contact-pixels').getAnimations({ subtree: true }).length)
  await page.mouse.move(bounds.x + bounds.width * .6, bounds.y + 100)
  await page.mouse.move(bounds.x + bounds.width * .72, bounds.y + 150, { steps: 9 })
  assert(await active() > 0)
  assert.equal(await cells.count(), 12)
  assert.deepEqual(await panel.boundingBox(), bounds)
  await page.waitForTimeout(500)
  assert.equal(await active(), 0)
  await page.mouse.move(bounds.x + bounds.width * .65, bounds.y + 120)
  await page.mouse.move(0, 0)
  assert.equal(await active(), 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await cells.first().waitFor({ state: 'detached' })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await cells.first().waitFor({ state: 'attached' })
  await page.emulateMedia({ forcedColors: 'active' })
  await cells.first().waitFor({ state: 'detached' })
  const phone = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } })
  await phone.goto(url)
  await phone.waitForSelector('html[data-docked]')
  assert.equal(await phone.locator('.contact-pixels i').count(), 0)
  await phone.locator('#contact-link').tap({ trial: true })
  console.log('Trace, fade, exit, stable bounds, motion preferences, forced colors and touch passed.')
} finally {
  await browser.close()
  await server.close()
}
