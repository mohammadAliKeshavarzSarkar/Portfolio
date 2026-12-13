import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const url = 'http://127.0.0.1:' + server.httpServer.address().port
const row = '#project-link-toolgostar'
const short = row + ' .art-lines path:nth-child(3)'
let browser

async function measure(link) {
  return link.evaluate(el => {
    const bounds = node => {
      const { x, y, width, height } = node.getBoundingClientRect()
      return [x, y, width, height]
    }
    const lines = [...el.querySelectorAll('.art-lines path')].map(bounds)
    return {
      fixed: [el, ...el.querySelectorAll('h3,p,svg > path,circle')].map(bounds),
      lines,
    }
  })
}

try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })
  for (const width of [1366, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } })
    await page.goto(url)
    await page.waitForSelector('html[data-docked]')
    await page.evaluate(() => document.fonts.ready)
    const link = page.locator(row)
    await link.evaluate(el => el.scrollIntoView({ block: 'center' }))
    const start = await measure(link)
    await link.hover()
    await page.waitForFunction(selector =>
      new DOMMatrix(getComputedStyle(document.querySelector(selector)).transform).e === 0, short)
    const end = await measure(link)
    assert.deepEqual(end.fixed, start.fixed)
    assert.equal(end.lines.length, 10)
    const [left, , length] = start.lines[0]
    end.lines.forEach(([x, y, w, h], i) => {
      assert(Math.abs(x - left) < .01)
      const [oldX, ...rest] = start.lines[i]
      assert.deepEqual([y, w, h], rest)
      if (i % 3 === 2) assert(oldX > x && Math.abs(oldX + w - left - length) < .01)
      else assert.equal(oldX, x)
    })
    console.log(width, 'travel', (start.lines[2][0] - left).toFixed(2))
    await page.mouse.move(0, 422)
    await page.locator('#project-link-ghahveh-khavarmiane').focus()
    await page.keyboard.press('Tab')
    assert(await link.evaluate(el => el.matches(':focus-visible')))
    await page.keyboard.press('Enter')
    await page.waitForSelector('#project-story:focus')
    await page.goBack()
    await page.waitForSelector(row + ':focus')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.keyboard.press('Tab')
    assert.equal(await page.locator(short).evaluate(el => getComputedStyle(el).transform), 'none')
    await page.close()
  }
  const phone = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } })
  await phone.goto(url)
  await phone.waitForSelector('html[data-docked]')
  await phone.evaluate(() => document.fonts.ready)
  const offset = fraction => phone.locator(short).evaluate(async (line, f) => {
    const r = line.closest('a').getBoundingClientRect()
    scrollBy(0, r.top - innerHeight + r.height * f)
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    return new DOMMatrix(getComputedStyle(line).transform).e
  }, fraction)
  const early = await offset(.1)
  const mid = await offset(.5)
  const end = await offset(1.1)
  const reverse = await offset(.5)
  console.log('touch', early, mid, end, reverse)
  assert(early > mid && mid > end && end === 0 && Math.abs(reverse - mid) < .5)
  await phone.locator(row).tap()
  await phone.waitForSelector('#project-story:focus')
  await phone.locator('#case-return').tap()
  await phone.waitForSelector(row + ':focus')
} finally {
  await browser?.close()
  await server.close()
}
