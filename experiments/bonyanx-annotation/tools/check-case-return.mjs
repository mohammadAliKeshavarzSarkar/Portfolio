import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const executablePath = process.env.CHROMIUM_BIN
assert(executablePath, 'Set CHROMIUM_BIN to an installed Chromium or Chrome executable')

const entries = [
  { url: '/', from: null, returnPath: '/index.html', returnQuery: '', returnLabel: 'Back to featured project' },
  { url: '/?annotation=reveal', from: 'reveal', returnPath: '/index.html', returnQuery: '?annotation=reveal', returnLabel: 'Back to featured project' },
  { url: '/work/index.html', from: 'work', returnPath: '/work/index.html', returnQuery: '', returnLabel: 'Back to all projects' },
]
const profiles = [
  { width: 320, height: 620, touch: false, reducedMotion: 'no-preference' },
  { width: 390, height: 620, touch: true, reducedMotion: 'reduce' },
  { width: 1440, height: 800, touch: false, reducedMotion: 'no-preference' },
]

async function focused(page, id) {
  await page.waitForFunction(target => document.activeElement?.id === target, id)
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const address = server.httpServer.address()
  assert(address && typeof address !== 'string')
  const base = `http://127.0.0.1:${address.port}`
  browser = await chromium.launch({ executablePath })

  for (const { width, height, touch, reducedMotion } of profiles) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, reducedMotion })
    page.setDefaultTimeout(8000)
    try {
      const pageErrors = []
      page.on('pageerror', error => pageErrors.push(error.message))
      for (const { url, from, returnPath, returnQuery, returnLabel } of entries) {
        await page.goto(base + url)
        const link = page.locator('#case-link')
        await link.waitFor()
        await page.evaluate(async () => {
          await document.fonts.ready
          scrollTo(0, 80)
        })
        await link.focus()
        const initialY = await page.evaluate(() => scrollY)
        assert(initialY > 0)

        if (touch) await link.tap()
        else await link.press('Enter')
        await focused(page, 'services-detail')
        assert.equal(new URL(page.url()).searchParams.get('from'), from)

        await page.goBack()
        await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, initialY)
        await focused(page, 'case-link')
        const restoredY = await page.evaluate(() => scrollY)

        await link.press('Enter')
        await focused(page, 'services-detail')
        await page.getByRole('link', { name: returnLabel, exact: true }).press('Enter')
        await focused(page, 'case-link')
        const destination = new URL(page.url())
        assert.equal(destination.pathname, returnPath)
        assert.equal(destination.search, returnQuery)
        assert.equal(destination.hash, '#case-link')
        assert(await link.evaluate(element => {
          const { top, bottom } = element.getBoundingClientRect()
          return top >= 0 && bottom <= innerHeight
        }))
        assert.deepEqual(pageErrors, [])
        console.log(`${width}px ${url}: Back ${initialY} → ${restoredY}px, explicit return ${destination.pathname}${destination.search} focuses origin`)
      }
    } finally {
      await page.close()
    }
  }

  const direct = await browser.newPage()
  await direct.goto(base + '/case/index.html?from=unknown#services-detail')
  await focused(direct, 'services-detail')
  await direct.getByRole('link', { name: 'Back to featured project', exact: true }).press('Enter')
  await focused(direct, 'case-link')
  assert.equal(direct.url(), base + '/index.html#case-link')
  console.log('Unrecognized case entry returns to the featured project.')
} finally {
  await browser?.close()
  await server.close()
}
