import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'

const engineName = process.env.BROWSER_ENGINE ?? 'chromium'
const engines = { chromium, firefox, webkit }
assert(Object.hasOwn(engines, engineName), 'Set BROWSER_ENGINE to chromium, firefox, or webkit')
const engine = engines[engineName]
const executablePath = engineName === 'chromium' ? process.env.CHROMIUM_BIN : undefined

const entries = [
  { url: '/', from: 'home', returnPath: '/index.html', returnQuery: '', returnLabel: 'Back to featured project' },
  { url: '/?annotation=reveal', from: 'reveal', returnPath: '/index.html', returnQuery: '?annotation=reveal', returnLabel: 'Back to featured project' },
  { url: '/work/index.html', from: 'work', returnPath: '/work/index.html', returnQuery: '', returnLabel: 'Back to all projects' },
]
const profiles = [
  { width: 320, height: 620, touch: false, reducedMotion: 'no-preference' },
  { width: 390, height: 620, touch: true, reducedMotion: 'reduce' },
  { width: 1440, height: 800, touch: false, reducedMotion: 'no-preference' },
]
const directCases = [
  ['/case/index.html', 'case-link'],
  ['/work/poushesh-caspian.html', 'project-link-poushesh-caspian'],
  ['/work/kala-chemie.html', 'project-link-kala-chemie'],
  ['/work/ghahveh-khavarmiane.html', 'project-link-ghahveh-khavarmiane'],
  ['/work/toolgostar.html', 'project-link-toolgostar'],
]

async function focused(page, id) {
  await page.waitForFunction(target => document.activeElement?.id === target, id)
}

// A link can intersect the viewport and still be behind the sticky header.
// Match a reader who has brought the link into view before recording
// the origin. Otherwise Playwright can scroll again as part of tap().
async function visibleLinkPosition(link) {
  await link.scrollIntoViewIfNeeded()
  return link.evaluate(anchor => {
    const canHit = () => {
      const rect = anchor.getBoundingClientRect()
      return anchor.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
    }
    if (!canHit()) anchor.scrollIntoView({ block: 'center' })
    if (!canHit()) throw new Error(`Cannot reach ${anchor.id} before the jump`)
    return scrollY
  })
}

const [siteUrl] = process.argv.slice(2)
assert(!siteUrl || URL.canParse(siteUrl), 'Pass the site URL after npm run test:case-return --')
const server = siteUrl ? null : await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const address = server?.httpServer.address()
  assert(!server || (address && typeof address !== 'string'), 'Vite preview needs a TCP port')
  const target = new URL(siteUrl ?? `http://127.0.0.1:${address.port}`)
  assert(
    ['https:', 'http:'].includes(target.protocol) && !target.username && !target.password
      && !target.search && !target.hash,
    'Use a site URL without credentials, a query, or a fragment',
  )
  const base = target.href.replace(/\/$/, '')
  const basePath = target.pathname.replace(/\/$/, '')
  browser = await engine.launch({ executablePath })
  console.log(`${engineName} ${browser.version()} at ${target.href}`)

  for (const { width, height, touch, reducedMotion } of profiles) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, reducedMotion })
    page.setDefaultTimeout(8000)
    try {
      const pageErrors = []
      page.on('pageerror', error => pageErrors.push(error.message))
      const workEntry = `${base}/work/index.html`
      await page.goto(workEntry)
      await page.evaluate(() => document.fonts.ready)
      await page.keyboard.press('Tab')
      await focused(page, 'skip-link')
      await page.keyboard.press('Enter')
      await focused(page, 'main')
      await page.keyboard.press('Tab')
      assert(await page.evaluate(() => Boolean(document.activeElement.closest('main'))))
      await page.goBack()
      await focused(page, 'skip-link')
      await page.goForward()
      await focused(page, 'main')
      await page.goto(`${base}/index.html`)
      await page.goto(`${workEntry}#main`)
      await focused(page, 'main')
      await page.keyboard.press('Tab')
      assert(await page.evaluate(() => Boolean(document.activeElement.closest('main'))))

      for (const { url, from, returnPath, returnQuery, returnLabel } of entries) {
        await page.goto(base + url)
        const link = page.locator('#case-link')
        await link.waitFor()
        const layout = await page.evaluate(async () => {
          await document.fonts.ready
          scrollTo(0, 80)
          return {
            width: document.documentElement.scrollWidth,
            interLoaded: [...document.fonts].some(font => font.family === 'Inter Variable' && font.status === 'loaded'),
          }
        })
        assert.equal(layout.width, width)
        assert(layout.interLoaded)
        await link.focus()
        if (from === 'reveal') {
          const motion = await page.locator('.annotation-copy').evaluate(element => ({
            allowed: matchMedia('(prefers-reduced-motion: no-preference)').matches,
            supported: CSS.supports('animation-timeline: --annotation')
              && CSS.supports('animation-range: entry 0% entry 75%'),
            animation: getComputedStyle(element).animationName,
            opacity: getComputedStyle(element).opacity,
          }))
          assert.equal(motion.opacity, '1')
          assert.equal(motion.animation, motion.allowed && motion.supported ? 'settle-annotation' : 'none')
          console.log(`${width}px reveal with ${reducedMotion}: ${motion.animation}`)
        }

        const initialY = await visibleLinkPosition(link)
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
        assert.equal(destination.pathname, basePath + returnPath)
        assert.equal(destination.search, returnQuery)
        assert.equal(destination.hash, '#case-link')
        assert(await link.evaluate(element => {
          const { top, bottom } = element.getBoundingClientRect()
          return top >= 0 && bottom <= innerHeight
        }))
        assert.deepEqual(pageErrors, [])
        console.log(`${width}px ${url}: Back ${initialY} → ${restoredY}px, explicit return ${destination.pathname}${destination.search} focuses origin`)
      }

      for (const [path, linkId] of directCases) {
        await page.goto(base + path)
        const directory = page.getByRole('navigation', { name: 'Case navigation' })
          .getByRole('link', { name: 'View all projects', exact: true })
        if (touch) await directory.tap()
        else await directory.press('Enter')
        await focused(page, linkId)
        assert.equal(page.url(), `${base}/work/index.html#${linkId}`)
      }
      assert.deepEqual(pageErrors, [])
      console.log(`${width}px: all five source-free cases lead to their entries in All projects`)

      for (const [path, linkId, nextFocus] of [
        ['/case/index.html?from=work#services-detail', 'case-next', 'project-story'],
        ['/work/kala-chemie.html?from=case#project-story', 'case-contact', 'contact'],
        ['/case/index.html#contribution', 'contact-nav', 'contact'],
      ]) {
        await page.goto(base + path)
        const link = page.locator(`#${linkId}`)
        await page.evaluate(() => document.fonts.ready)
        const initialY = await visibleLinkPosition(link)
        if (touch) await link.tap()
        else await link.press('Enter')
        await focused(page, nextFocus)
        await page.goBack()
        await focused(page, linkId)
        await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, initialY)
      }
      console.log(`${width}px: Back restores the case link and scroll after Next project or either Contact link`)

      const homeStory = `${base}/index.html?journey=story&arrival=static#home-story`
      await page.goto(homeStory)
      await focused(page, 'home-story')
      const homeContact = page.locator('#home-contact-link')
      await page.evaluate(() => document.fonts.ready)
      const homeContactScroll = await visibleLinkPosition(homeContact)
      if (touch) await homeContact.tap()
      else await homeContact.press('Enter')
      await focused(page, 'contact')
      await page.goBack()
      await page.waitForURL(homeStory)
      await focused(page, 'home-contact-link')
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, homeContactScroll)
      await page.goForward()
      await focused(page, 'contact')
      console.log(`${width}px: forward and back preserve focus between Home and Contact`)

      const directoryVariant = `${base}/work/index.html?layout=grid&link=title`
      await page.goto(directoryVariant)
      const featuredTitle = page.getByRole('link', { name: 'BonyanX', exact: true })
      if (touch) await featuredTitle.tap()
      else await featuredTitle.press('Enter')
      await focused(page, 'services-detail')
      for (const [path] of directCases.slice(1)) {
        const next = page.locator('#case-next[href*="layout=grid&link=title"]')
        if (touch) await next.tap()
        else await next.press('Enter')
        await page.waitForURL(`${base}${path}?from=case&layout=grid&link=title#project-story`)
        await focused(page, 'project-story')
      }
      const headerProjects = page.locator('#projects-nav[href*="layout=grid&link=title"]')
      if (touch) await headerProjects.tap()
      else await headerProjects.press('Enter')
      await page.waitForURL(directoryVariant)
      await featuredTitle.waitFor()
      assert.equal(await page.locator('#projects-nav').getAttribute('href'), '../work/index.html?layout=grid&link=title')
      await page.goBack()
      await focused(page, 'projects-nav')
      const viewProjects = page.locator('#case-return[href*="layout=grid&link=title"]')
      if (touch) await viewProjects.tap()
      else await viewProjects.press('Enter')
      await page.waitForURL(`${directoryVariant}#project-link-toolgostar`)
      await featuredTitle.waitFor()
      await focused(page, 'project-link-toolgostar')
      assert.equal(await page.locator('#project-link-toolgostar').innerText(), 'ToolGostar')
      console.log(`${width}px: Next project and both directory links preserve the grid and title links through all five cases`)

      const shortcutProject = width === 320 ? 'ghahveh-khavarmiane' : 'kala-chemie'
      for (const [path, start, destination] of [
        [`/work/${shortcutProject}.html`, '#project-story', 'project-contribution'],
        ['/case/index.html', width === 1440 ? '' : '#services-detail', 'contribution'],
      ]) {
        const shortcutCase = `${base}${path}?case-jump=contribution`
        await page.goto(shortcutCase + start)
        const shortcut = page.getByRole('link', { name: 'Jump to my contribution', exact: true })
        await page.evaluate(async enlarge => {
          if (enlarge) document.documentElement.style.fontSize = '200%'
          await document.fonts.ready
        }, width === 320)
        const shortcutScroll = await visibleLinkPosition(shortcut)
        if (touch) await shortcut.tap()
        else await shortcut.press('Enter')
        await page.waitForURL(`${shortcutCase}#${destination}`)
        await focused(page, destination)
        await page.goBack()
        await page.waitForURL(shortcutCase + start)
        await focused(page, 'case-contribution-link')
        await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, shortcutScroll)
        await page.goForward()
        await focused(page, destination)
        console.log(`${width}px ${path}: contribution shortcut keeps focus through Back and Forward`)
      }

      const linkedEvidence = `${base}/case/index.html?case-jump=contribution&case-evidence=link`
      const evidenceUrl = `${linkedEvidence}#services-detail`
      await page.goto(evidenceUrl)
      const contributionLink = page.locator('#case-contribution-link')
      await contributionLink.waitFor()
      await page.evaluate(async enlarge => {
        if (enlarge) document.documentElement.style.fontSize = '200%'
        await document.fonts.ready
      }, width === 320)
      const openingScroll = await visibleLinkPosition(contributionLink)
      if (touch) await contributionLink.tap()
      else await contributionLink.press('Enter')
      await focused(page, 'contribution')
      const evidenceLink = page.locator('#case-evidence-link')
      if (!touch) {
        await page.keyboard.press('Tab')
        await focused(page, 'case-evidence-link')
      }
      const contributionScroll = await visibleLinkPosition(evidenceLink)
      if (touch) await evidenceLink.tap()
      else await page.keyboard.press('Enter')
      await page.waitForURL(evidenceUrl)
      await focused(page, 'services-detail')
      await page.keyboard.press('Tab')
      await focused(page, 'case-source')
      assert.equal(await page.locator('#case-source').getAttribute('href'), 'https://bonyanx.com/#services')
      await page.goBack()
      await focused(page, 'case-evidence-link')
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, contributionScroll)
      await page.goBack()
      await page.waitForURL(evidenceUrl)
      await focused(page, 'case-contribution-link')
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, openingScroll)
      await page.goForward()
      await focused(page, 'contribution')
      await page.goForward()
      await focused(page, 'services-detail')
      console.log(`${width}px: BonyanX's two jumps restore the right focus and scroll through the repeated services fragment`)

      await page.evaluate(() => document.documentElement.style.removeProperty('font-size'))
      const caseSource = page.locator('#case-source')
      const sourceUrl = 'https://bonyanx.com/'
      await page.route(sourceUrl, route => route.fulfill({
        body: '<h1 id="services">Public services fixture</h1>',
        contentType: 'text/html',
      }))
      const sourceScroll = await visibleLinkPosition(caseSource)
      if (touch) await caseSource.tap()
      else await caseSource.press('Enter')
      await page.waitForURL(`${sourceUrl}#services`)
      await page.goBack()
      await page.waitForURL(evidenceUrl)
      await focused(page, 'case-source')
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, sourceScroll)

      for (const [path, target] of [
        ['/case/index.html', 'contribution'],
        ['/work/kala-chemie.html', 'project-contribution'],
      ]) {
        await page.goto(`${base}${path}?case-arrival=settle#${target}`)
        await focused(page, target)
        const marker = await page.locator(`#${target}`).evaluate(heading => {
          const cue = getComputedStyle(heading, '::before')
          return [cue.content, cue.animationName]
        })
        assert.deepEqual(marker, ['""', reducedMotion === 'reduce' ? 'none' : 'mark-home-arrival'])
      }

      const aboutTreatment = '?portrait=studio&surface=ink&signature=name'
      const treatedAbout = `${base}/about/index.html${aboutTreatment}`
      const contactLinks = [
        page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact', exact: true }),
        page.getByRole('navigation', { name: 'Case navigation' }).getByRole('link', { name: 'Get in touch', exact: true }),
      ]
      for (const contact of contactLinks) {
        await page.goto(treatedAbout)
        const projectLink = page.getByRole('link', { name: 'Read the Kala Chemie case', exact: true })
        if (touch) await projectLink.tap()
        else await projectLink.press('Enter')
        await focused(page, 'project-story')
        await page.waitForFunction(url => [...document.links].some(link => link.href === url), `${treatedAbout}#contact`)
        if (touch) await contact.tap()
        else await contact.press('Enter')
        await page.waitForURL(`${treatedAbout}#contact`)
        await focused(page, 'contact')
        assert.equal(await page.locator('.contact-signature p').textContent(), 'Mohammad Ali Keshavarz')
        await page.keyboard.press('Tab')
        assert(await page.getByRole('link', { name: 'Connect on LinkedIn' }).evaluate(link => link === document.activeElement))
      }

      await page.goto(`${base}/work/kala-chemie.html`)
      const [headerContact, footerContact] = contactLinks
      for (const contact of [headerContact, footerContact]) {
        assert.equal(new URL(await contact.getAttribute('href'), page.url()).href, `${base}/about/index.html#contact`)
      }
      assert.deepEqual(pageErrors, [])
      console.log(`${width}px: About's Kala Chemie case preserves the preview in both Contact links; direct entries use default Contact`)

      await page.goto(treatedAbout)
      await page.locator('.contact-signature').waitFor()
      await page.evaluate(async enlarge => {
        if (enlarge) document.documentElement.style.fontSize = '200%'
        await document.fonts.ready
      }, width === 320)
      await headerContact.focus()
      const aboutScroll = await page.evaluate(() => scrollY)
      if (touch) await headerContact.tap()
      else await headerContact.press('Enter')
      await focused(page, 'contact')
      assert(await page.evaluate(y => scrollY > y, aboutScroll))
      await page.goBack()
      await page.waitForURL(treatedAbout)
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, aboutScroll)
      assert(await headerContact.evaluate(link => link === document.activeElement))
      await page.goForward()
      await focused(page, 'contact')
      assert(await page.locator('#contact').evaluate(heading => {
        const { top, bottom } = heading.getBoundingClientRect()
        return top >= 0 && bottom <= innerHeight
      }))
      await page.keyboard.press('Tab')
      assert(await page.getByRole('link', { name: 'Connect on LinkedIn' }).evaluate(link => link === document.activeElement))
      console.log(`${width}px: About Contact Back restores the header; Forward restores the heading and LinkedIn tab order`)

      await page.evaluate(() => document.documentElement.style.removeProperty('font-size'))
      const linkedIn = page.locator('#contact-link')
      const linkedInUrl = 'https://www.linkedin.com/in/mohammad-ali-keshavarz-202996449/'
      assert.equal(await linkedIn.getAttribute('href'), linkedInUrl)
      await page.route(linkedInUrl, route => route.fulfill({ body: '<h1>External destination fixture</h1>', contentType: 'text/html' }))
      if (touch) await linkedIn.tap()
      else await linkedIn.press('Enter')
      await page.waitForURL(linkedInUrl)
      await page.goBack()
      await focused(page, 'contact-link')

      const aboutCase = page.getByRole('link', { name: 'Read the Kala Chemie case', exact: true })
      await aboutCase.focus()
      const caseEntryScroll = await visibleLinkPosition(aboutCase)
      await aboutCase.press('Enter')
      await focused(page, 'project-story')
      await page.goBack()
      await focused(page, 'project-link-kala-chemie')
      await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, caseEntryScroll)
      assert.equal(page.url(), `${treatedAbout}#contact`)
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

  await direct.goto(base + '/work/kala-chemie.html?labels=abilities&journey=story&story-action=only&entry=reflection#project-story')
  await direct.getByRole('link', { name: 'Back to the Home story', exact: true }).press('Enter')
  await focused(direct, 'kala-story-link')
  assert.equal(direct.url(), base + '/index.html?labels=abilities&journey=story&story-action=only#kala-story-link')
  console.log('Legacy Home story links retain their original treatment and focus.')

  const homeStudy = base + '/?labels=abilities&journey=story&arrival=static'
  for (const id of ['home-story', 'work']) {
    await direct.goto(base + '/about/index.html')
    await direct.goto(`${homeStudy}#${id}`)
    await focused(direct, id)
    const marker = await direct.locator(`#${id}`).evaluate(heading => {
      const style = getComputedStyle(heading, '::before')
      return { content: style.content, animation: style.animationName }
    })
    assert.deepEqual(marker, { content: '""', animation: 'none' })
  }
  await direct.getByRole('link', { name: 'See how I work', exact: true }).press('Enter')
  await direct.waitForFunction(() => document.querySelector('[data-arrival-target]')?.id === 'home-story')
  for (const [action, headingId, nextLinkId] of [
    ['goBack', 'work', 'case-link'],
    ['goForward', 'home-story', 'kala-story-link'],
  ]) {
    await direct[action]()
    await focused(direct, headingId)
    await direct.waitForFunction(id => {
      const heading = document.querySelector('[data-arrival-target]')
      if (heading?.id !== id) return false
      const { top } = heading.getBoundingClientRect()
      return top >= 0 && top < innerHeight
    }, headingId)
    await direct.keyboard.press('Tab')
    await focused(direct, nextLinkId)
  }
  console.log('Direct Home fragments and same-page history keep the destination visible and focused.')
} finally {
  await browser?.close()
  await server?.close()
}
