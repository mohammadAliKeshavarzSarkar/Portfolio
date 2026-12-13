import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const textSpacing = `
  * {
    line-height: 1.5 !important;
    letter-spacing: .12em !important;
    word-spacing: .16em !important;
  }
  p { margin-block-end: 2em !important; }
`

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const address = server.httpServer.address()
  assert(address && typeof address !== 'string')
  const base = `http://127.0.0.1:${address.port}`
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })

  const beforeApp = await browser.newPage()
  try {
    await beforeApp.route('**/assets/main-*.js', route => route.abort())
    await beforeApp.goto(`${base}/index.html#work`)
    const marker = await beforeApp.locator('#work').evaluate(heading => {
      const cue = getComputedStyle(heading, '::before')
      return [cue.content, cue.animationName]
    })
    assert.deepEqual(marker, ['""', 'none'])
    const caseUrl = `${base}/work/ghahveh-khavarmiane.html`
    await beforeApp.goto(caseUrl)
    assert.equal(await beforeApp.locator('html').getAttribute('data-case-type'), null)
    assert.equal(await beforeApp.locator('html').getAttribute('data-case-layout'), null)
    await beforeApp.goto(`${caseUrl}?case-type=compact&case-layout=reading`)
    assert.equal(await beforeApp.locator('html').getAttribute('data-case-type'), 'compact')
    assert.equal(await beforeApp.locator('html').getAttribute('data-case-layout'), 'reading')
    console.log('The case selects its title and reading layout before the application bundle runs.')

    const appBundle = '**/assets/main-*.js'
    await beforeApp.unroute(appBundle)
    const startupTargets = [
      ['/index.html#work', '#case-link'],
      ['/index.html#work', '#work'],
      ['/', '.brand'],
      ['/', '.site-nav a[href="#work"]'],
      ['/', '.site-nav a[href="./about/index.html"]'],
      ['/', '.home-intro-primary'],
      ['/', '#portrait-link'],
      ['/', '#home-about-link'],
      ['/', 'main a[href="./work/index.html"]'],
    ]
    for (const [route, target] of startupTargets) {
      const { promise: waitForReader, resolve: finishLoading } = Promise.withResolvers()
      await beforeApp.route(appBundle, async route => {
        await waitForReader
        await route.continue()
      })
      try {
        await beforeApp.goto('about:blank')
        await beforeApp.goto(base + route, { waitUntil: 'commit' })
        const readingTarget = beforeApp.locator(target)
        await readingTarget.waitFor()
        await beforeApp.waitForFunction(() => document.fonts.status === 'loaded')
        await readingTarget.focus()
        if (target === '#work') await beforeApp.evaluate(() => scrollBy(0, 260))
        const readingPosition = await beforeApp.evaluate(() => scrollY)
        finishLoading()
        await beforeApp.waitForLoadState('load')
        await beforeApp.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
        assert(await readingTarget.evaluate(element => element === document.activeElement), `${route} ${target} lost focus`)
        assert(await beforeApp.evaluate(y => Math.abs(y - scrollY) <= 1, readingPosition), `${route} ${target} moved the reader`)
      } finally {
        finishLoading()
        await beforeApp.unroute(appBundle)
      }
    }
    console.log(startupTargets.length, 'delayed-bundle checks kept the focused link or heading at the same scroll position.')
  } finally {
    await beforeApp.close()
  }

  const routes = [
    '/', '/?annotation=reveal',
    '/?labels=abilities&journey=story', '/?labels=abilities&journey=story&story-action=only',
    '/?labels=abilities&journey=story&arrival=static',
    '/?labels=abilities&journey=story&intro=split',
    '/?labels=abilities&journey=story&intro=split&portrait=editorial',
    '/work/index.html', '/case/index.html', '/about/index.html',
    '/about/index.html?portrait=none',
    '/about/index.html?portrait=editorial&surface=ink',
    '/about/index.html?portrait=studio&surface=ink',
    '/about/index.html?signature=name#contact',
    '/work/index.html?layout=grid',
    '/work/index.html?layout=grid&link=title',
    '/work/poushesh-caspian.html', '/work/kala-chemie.html',
    '/work/ghahveh-khavarmiane.html', '/work/toolgostar.html',
    '/work/ghahveh-khavarmiane.html?case-type=compact#project-story',
    '/work/poushesh-caspian.html?case-type=compact&case-layout=reading#project-story',
    '/work/kala-chemie.html?case-jump=contribution#project-story',
    '/work/kala-chemie.html?case-arrival=mark#project-contribution',
    '/work/kala-chemie.html?case-arrival=settle#project-contribution',
    '/case/index.html?case-jump=contribution',
    '/case/index.html?case-jump=contribution&case-arrival=settle#contribution',
    '/case/index.html?case-jump=contribution&case-evidence=link#contribution',
  ]

  for (const width of [320, 390, 480, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'reduce' })
    try {
      for (const route of routes) {
        await page.goto(base + route)
        await page.locator('main h1').waitFor()
        await page.evaluate(() => document.fonts.ready)
        const spacing = await page.addStyleTag({ content: textSpacing })
        for (const scale of [100, 200]) {
          for (const useTextSpacing of [false, true]) {
            const layout = await spacing.evaluate((style, { fontScale, useTextSpacing }) => {
              style.sheet.disabled = !useTextSpacing
              document.documentElement.style.fontSize = `${fontScale}%`
              const viewportWidth = document.documentElement.clientWidth
              const elements = document.querySelectorAll('.site-nav a, .evidence, main h1, main h2, main p, main a, main button, main dt, main dd')
              const overflow = [...elements].filter(element => {
                const box = element.getBoundingClientRect()
                return box.left + scrollX < -1 || box.right + scrollX > viewportWidth + 1
                  || (element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 1)
              })
              // A link can fit while the last letter of its name wraps onto a line by itself.
              const brokenWords = []
              for (const label of document.querySelectorAll('#preview-label, #preview-title')) {
                const range = document.createRange()
                for (const match of label.textContent.matchAll(/\S+/g)) {
                  range.setStart(label.firstChild, match.index)
                  range.setEnd(label.firstChild, match.index + match[0].length)
                  if (range.getClientRects().length > 1) brokenWords.push(match[0])
                }
              }
              // Wrapped labels need room for the point on the current link
              // and for the thin rule under the other links on hover or focus.
              const navLinks = [...document.querySelectorAll('.site-nav a')]
              const markedText = navLinks.filter(link => {
                const text = document.createRange()
                text.selectNodeContents(link)
                const rule = getComputedStyle(link, link.hasAttribute('aria-current') ? '::before' : '::after')
                const top = link.getBoundingClientRect().bottom - parseFloat(rule.bottom) - parseFloat(rule.height)
                return text.getBoundingClientRect().bottom > top
              })
              return {
                brokenWords,
                markedText: markedText.map(link => link.id),
                documentWidth: document.documentElement.scrollWidth,
                viewportWidth,
                overflow: overflow.map(element => element.textContent.trim()),
                navigationHeight: Math.min(...navLinks.map(link => link.getBoundingClientRect().height)),
              }
            }, { fontScale: scale, useTextSpacing })
            const context = `${width}px ${route} at ${scale}% root font size with ${useTextSpacing ? 'adjusted' : 'default'} text spacing`
            assert.equal(layout.documentWidth, layout.viewportWidth, context)
            assert.deepEqual(layout.overflow, [], context)
            assert.deepEqual(layout.brokenWords, [], context)
            assert.deepEqual(layout.markedText, [], `Navigation mark overlaps text at ${context}`)
            assert(layout.navigationHeight >= 44, context)
          }
        }
      }
      await page.goto(base)
      await page.locator('main h1').waitFor()
      await page.addStyleTag({ content: textSpacing })
      await page.evaluate(() => document.documentElement.style.fontSize = '200%')
      for (let tab = 0; tab < 6; tab++) await page.keyboard.press('Tab')
      const contact = page.getByRole('link', { name: 'Contact', exact: true })
      assert(await contact.evaluate(link => link === document.activeElement && link.matches(':focus-visible')))
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => document.activeElement?.id === 'contact')
      assert.equal(new URL(page.url()).hash, '#contact')
      console.log(`${width}px: ${routes.length} routes fit at both text sizes and spacing settings; the Contact link works with both overrides and keyboard input.`)
    } finally {
      await page.close()
    }
  }
} finally {
  await browser?.close()
  await server.close()
}
