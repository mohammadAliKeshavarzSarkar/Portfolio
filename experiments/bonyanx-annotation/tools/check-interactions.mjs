import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'

const engine = { chromium, firefox, webkit }[process.env.BROWSER_ENGINE ?? 'chromium']
assert(engine, 'Use chromium, firefox or webkit')
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const base = 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_BIN : undefined })
  console.log(engine.name(), browser.version())
  const page = await browser.newPage({ viewport: { width: 1366, height: 850 }, reducedMotion: 'no-preference' })
  page.setDefaultTimeout(8000)
  await page.goto(base)
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => document.fonts.ready)
  const progress = await page.evaluate(() => CSS.supports('animation-timeline: scroll(root)'))
  for (const portion of [0, .5, 1, .25, 0]) {
    await page.evaluate(value => scrollTo(0, value * (document.documentElement.scrollHeight - innerHeight)), portion)
    await page.waitForFunction(value => {
      const header = document.querySelector('header')
      if (Math.abs(header.getBoundingClientRect().top) > 1) return false
      const line = getComputedStyle(header, '::after')
      return value === null ? line.animationName === 'none'
        : Math.abs(new DOMMatrix(line.transform).a - value) < .01
    }, progress ? portion : null)
  }
  console.log('Header stays in place through the scroll sweep.', progress ? 'Progress tracked in both directions.' : 'Static rule.')

  const primary = page.locator('#home-intro-primary')
  await primary.press('Enter')
  await page.waitForFunction(() => {
    const work = document.querySelector('#work')
    const clearance = work.getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom
    return document.activeElement === work && clearance >= 0 && clearance < 40
      && document.querySelector('#selected-work-nav').ariaCurrent === 'location'
  })
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'case-link')
  const row = page.locator('.project-row').first()
  await row.hover()
  await page.waitForFunction(() => {
    const row = document.querySelector('.project-row')
    return new DOMMatrix(getComputedStyle(row, '::before').transform).a > .99
  })
  await row.locator('p').click()
  await page.waitForFunction(() => document.activeElement.id === 'project-story')
  assert(await page.evaluate(() => document.querySelector('.case-intro .label').getBoundingClientRect().top
    >= document.querySelector('header').getBoundingClientRect().bottom))
  await page.goBack()
  await page.waitForFunction(() => document.activeElement === document.querySelector('.project-row'))
  console.log('Home jump, next tab stop, row hover, description click, visible case role and Back focus passed.')

  await page.setViewportSize({ width: 844, height: 320 })
  await page.waitForFunction(() => getComputedStyle(document.querySelector('header')).position !== 'sticky')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-docked'))
  console.log('Landscape and enlarged header release the reading area.')

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' })
  phone.setDefaultTimeout(8000)
  await phone.goto(base)
  await phone.waitForSelector('html[data-docked]')
  await phone.locator('#home-intro-primary').tap()
  await phone.waitForFunction(() => document.activeElement.id === 'work')
  assert(await phone.evaluate(() => {
    const bar = document.querySelector('header')
    return document.querySelector('#work').getBoundingClientRect().top > bar.getBoundingClientRect().bottom
      && getComputedStyle(bar, '::after').animationName === 'none'
      && getComputedStyle(document.querySelector('.home-section'), '::after').animationName === 'none'
      && getComputedStyle(document.querySelector('.annotation .label'), '::before').animationName === 'none'
      && getComputedStyle(document.querySelector('.project-row'), '::before').transitionDuration === '0s'
  }))
  await phone.locator('.project-row p').nth(1).tap()
  await phone.waitForURL(/kala-chemie\.html/)
  await phone.locator('#contact-nav').tap()
  await phone.waitForFunction(() => document.activeElement.id === 'contact'
    && document.querySelector('#contact-nav').ariaCurrent === 'location')
  await phone.keyboard.press('Tab')
  assert.equal(await phone.evaluate(() => document.activeElement.id), 'contact-link')
  console.log('Reduced-motion touch route reached Kala Chemie and Contact. Tab reached LinkedIn.')
} finally {
  await browser?.close()
  await server.close()
}
