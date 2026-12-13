import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'vite'

const engine = { chromium, firefox, webkit }[process.env.BROWSER_ENGINE ?? 'chromium']
assert(engine, 'Use chromium, firefox or webkit')

// Inspect the SVG group rather than its scaled, scroll-dependent screen position.
function waitForBlock(page, selector, offset) {
  return page.waitForFunction(({ selector, offset }) => {
    const block = document.querySelector(selector)
    const transform = getComputedStyle(block).transform
    const y = transform === 'none' ? 0 : new DOMMatrix(transform).f
    return Math.abs(y - offset) < .001
  }, { selector, offset })
}

async function checkReadingNavigation(page, touch) {
  const activate = id => touch ? page.locator(id).tap() : page.locator(id).press('Enter')
  const atOrigin = id => page.waitForFunction(id =>
    location.hash === '' && scrollY === 240 && document.activeElement.id === id, id)
  const atWork = () => page.waitForFunction(() => {
    const gap = document.querySelector('#work').getBoundingClientRect().top - document.querySelector('header').offsetHeight
    return document.activeElement.id === 'work' && document.querySelector('#selected-work-nav').ariaCurrent === 'location'
      && gap >= 0 && gap <= 30
  })

  await page.evaluate(() => scrollTo(0, 240))
  await activate('#selected-work-nav')
  await atWork()
  await page.goBack()
  await atOrigin('selected-work-nav')
  await page.goForward()
  await atWork()
  await page.goBack()
  await atOrigin('selected-work-nav')

  // Back can interrupt a smooth jump before its hashchange is delivered.
  await page.evaluate(() => {
    document.querySelector('#home-intro-primary').click()
    history.back()
  })
  await atOrigin('home-intro-primary')
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  assert.equal(await page.evaluate(() => scrollY), 240, 'An interrupted jump moved the restored page')

  await activate('#about-nav')
  await page.waitForSelector('#about-nav[aria-current="page"]')
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForSelector('#contact-nav[aria-current="location"]')
  if (!touch) await page.locator('#about-nav').hover()
  assert.equal(await page.locator('.site-nav [aria-current]').count(), 1)
  await page.waitForFunction(() => {
    const mark = getComputedStyle(document.querySelector('#contact-nav'), '::after')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    return mark.height === '2px' && mark.transitionDuration === (reduced ? '0s' : '0.16s')
      && new DOMMatrix(mark.transform).a === 1
  })
  if (!touch) {
    await page.waitForFunction(() => {
      const rule = getComputedStyle(document.querySelector('#about-nav'), '::after')
      return rule.height === '2px' && rule.backgroundColor === 'rgb(230, 75, 60)' && new DOMMatrix(rule.transform).a === 1
    })
    await page.mouse.move(0, 0)
  }
  await page.evaluate(() => scrollTo(0, 0))
  await page.waitForSelector('#about-nav[aria-current="page"]')
  await page.goBack()
  await atOrigin('about-nav')
  await page.evaluate(() => scrollTo(0, 0))
  console.log('Selected work Back and Forward, Contact marker, reverse scroll and About return passed.', touch ? 'Touch' : 'Keyboard')
}

const homeBlock = '.project-row .art-block'
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const base = 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_BIN : undefined })
  console.log(engine.name(), browser.version())
  const page = await browser.newPage({ viewport: { width: 1366, height: 850 }, reducedMotion: 'no-preference' })
  page.setDefaultTimeout(8000)
  const font = '**/*.woff2'
  await page.route(font, route => route.abort())
  await page.goto(base)
  await page.waitForSelector('html[data-docked]')
  const nameLines = () => page.locator('.name-line').evaluateAll(lines => lines.map(line =>
    Math.round(line.offsetHeight / parseFloat(getComputedStyle(line).lineHeight))))
  assert.deepEqual(await nameLines(), [1, 1], 'Name wrapped before the web font loaded')
  await page.unroute(font)
  await page.goto(base)
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => document.fonts.ready)
  assert.deepEqual(await nameLines(), [1, 1])
  const portrait = page.locator('#portrait-link')
  assert(await portrait.locator('img').evaluate(img => img.naturalWidth > 0 && img.currentSrc.includes('editorial-portrait')))
  const photo = portrait.locator('img')
  const bounds = await photo.boundingBox()
  const waitForCorner = scale => page.waitForFunction(scale => {
    const cue = getComputedStyle(document.querySelector('.portrait-caption'), '::before')
    return new DOMMatrix(cue.transform).a === scale
  }, scale)
  assert(await portrait.evaluate(link => {
    const cut = getComputedStyle(link, '::before')
    const caption = getComputedStyle(link.querySelector('.portrait-caption'))
    return cut.pointerEvents === 'none' && Number(caption.zIndex) > Number(cut.zIndex)
      && cut.animationDuration === getComputedStyle(document.querySelector('.name-line > span')).animationDuration
  }), 'The opening should keep the caption above the cut and finish with the first name line')
  await portrait.hover()
  await waitForCorner(1)
  assert.deepEqual(await photo.boundingBox(), bounds)
  await page.mouse.move(0, 0)
  await waitForCorner(0)
  await page.locator('#home-intro-primary').focus()
  await page.keyboard.press('Tab')
  await waitForCorner(1)
  assert(await portrait.evaluate(link => link.matches(':focus-visible')))
  assert.deepEqual(await photo.boundingBox(), bounds)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-intro-start'))
  await waitForCorner(1)
  assert(await portrait.evaluate(link => ['::before', '::after'].every(pseudo =>
    getComputedStyle(link.querySelector('.portrait-caption'), pseudo).transitionDuration === '0s')))
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  assert(await portrait.evaluate(link => getComputedStyle(link, '::before').animationName === 'none'
    && getComputedStyle(document.querySelector('.name-line > span')).animationName === 'none'))
  await page.keyboard.press('Enter')
  await page.waitForURL(/about\/index.html$/)
  await page.goBack()
  await page.waitForFunction(() => document.activeElement.id === 'portrait-link')
  assert.equal(await portrait.evaluate(link => getComputedStyle(link, '::before').animationName), 'none')
  console.log('The caption reacts to hover and Tab. Portrait bounds held and the entrance did not replay on motion changes or Back.')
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

  await checkReadingNavigation(page, false)
  const primary = page.locator('#home-intro-primary')
  await primary.press('Enter')
  await page.waitForFunction(() => {
    const work = document.querySelector('#work')
    const clearance = work.getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom
    return document.activeElement === work && clearance >= 0 && clearance < 40
      && document.querySelector('#selected-work-nav').ariaCurrent === 'location'
  })
  await page.goBack()
  await page.waitForFunction(() => document.activeElement.id === 'home-intro-primary' && scrollY === 0)
  await page.goForward()
  await page.waitForFunction(() => document.activeElement.id === 'work')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'case-link')
  const row = page.locator('.project-row').first()
  await row.hover()
  await page.waitForFunction(() => {
    const row = document.querySelector('.project-row')
    const rule = getComputedStyle(row, '::before')
    return rule.opacity === '1' && rule.transform === 'none'
      && Math.abs(parseFloat(rule.width) - row.querySelector('svg').getBoundingClientRect().width) < 1
  })
  await row.locator('p').click()
  await page.waitForFunction(() => document.activeElement.id === 'project-story')
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => document.fonts.ready)
  // A late fragment scroll in WebKit could hide the role after focus arrived.
  await page.waitForFunction(() => scrollY === 0)
  assert(await page.evaluate(() => document.querySelector('.case-byline').getBoundingClientRect().top
    >= document.querySelector('header').getBoundingClientRect().bottom))
  await page.goBack()
  await page.waitForFunction(() => document.activeElement === document.querySelector('.project-row'))
  console.log('Home jump, next tab stop, row hover, description click, visible case role and Back focus passed.')

  const kala = page.locator('#project-link-kala-chemie')
  await page.mouse.move(0, 0)
  await kala.evaluate(el => el.scrollIntoView({ block: 'center' }))
  await waitForBlock(page, homeBlock, -44)
  const kalaBox = await kala.boundingBox()
  await kala.hover()
  await waitForBlock(page, homeBlock, 0)
  assert.deepEqual(await kala.boundingBox(), kalaBox, 'The illustration moved its link')
  // Cancelling a press can leave DOM focus on the link without a visible focus ring.
  await page.mouse.down()
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await waitForBlock(page, homeBlock, -44)
  assert(await kala.evaluate(el => getComputedStyle(el, '::before').opacity === '0'
    && getComputedStyle(el, '::after').transform === 'none'), 'Cancelled row still looks pressed')
  await row.focus()
  await page.keyboard.press('Tab')
  assert(await kala.evaluate(el => document.activeElement === el && el.matches(':focus-visible')))
  await waitForBlock(page, homeBlock, 0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await waitForBlock(page, homeBlock, -44)
  assert(await kala.evaluate(el => getComputedStyle(el, '::before').opacity === '1'
    && getComputedStyle(el.querySelector('.art-block')).transitionDuration === '0s'))
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  console.log('Kala Chemie fits on hover and Tab. Reduced motion keeps the initial art and the focused accent.')

  await page.setViewportSize({ width: 844, height: 320 })
  await page.waitForFunction(() => getComputedStyle(document.querySelector('header')).position !== 'sticky')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await page.waitForFunction(() => !document.documentElement.hasAttribute('data-docked'))
  console.log('Landscape and enlarged header release the reading area.')

  await page.setViewportSize({ width: 1366, height: 850 })
  await page.goto(base + '/work/index.html')
  await page.waitForSelector('html[data-docked]')
  await page.evaluate(() => document.fonts.ready)
  const items = page.locator('.work-gallery .work-item')
  assert.equal(await items.count(), 5)
  const selected = index => page.waitForFunction(i => {
    const row = document.querySelectorAll('.work-item')[i]
    const print = row.querySelector('.work-print')
    return row.hasAttribute('data-current') && getComputedStyle(print).position === 'sticky'
      && getComputedStyle(print).visibility === 'visible'
      && print.querySelector('.print-caption').innerText.includes(row.querySelector('h2').textContent)
  }, index)
  await selected(0)
  const freezeCaption = await page.addStyleTag({ content: '.work-gallery .print-caption { animation-play-state: paused; }' })
  for (const index of [1, 2, 3, 4, 2, 0]) {
    await items.nth(index).evaluate(row => row.scrollIntoView({ block: 'center' }))
    await selected(index)
    assert.equal(await items.nth(index).locator('.print-caption').evaluate(el => getComputedStyle(el).opacity), '1',
      'The caption lost contrast at the start of its animation')
  }
  await freezeCaption.evaluate(style => style.remove())
  const second = await items.nth(1).locator('article').boundingBox()
  await page.mouse.move(second.x + 40, second.y + 30)
  await selected(1)
  await items.first().locator('a').focus()
  await selected(0)
  for (const index of [1, 2, 3, 4]) {
    await page.keyboard.press('Tab')
    await selected(index)
    assert(await items.nth(index).locator('a').evaluate(link => document.activeElement === link))
    if (index === 2) await waitForBlock(page, '.work-item .art-block', -68)
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const staticPrints = () => document.querySelectorAll('.work-print').length === 5
    && [...document.querySelectorAll('.work-print')].every(print =>
      getComputedStyle(print).position === 'static' && getComputedStyle(print).visibility === 'visible'
        && getComputedStyle(print.querySelector('svg')).animationName === 'none')
  await page.waitForFunction(staticPrints)
  console.log('Gallery followed forward and reverse scrolling, hover, keyboard selection and a live switch to reduced motion.')

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' })
  phone.setDefaultTimeout(8000)
  await phone.goto(base)
  await phone.waitForSelector('html[data-docked]')
  assert(await phone.evaluate(() => getComputedStyle(document.querySelector('.name-line > span')).animationName === 'none'
    && getComputedStyle(document.querySelector('.portrait-photo')).transitionDuration === '0s'))
  await checkReadingNavigation(phone, true)
  await phone.locator('#portrait-link').tap()
  await phone.waitForURL(/about\/index.html$/)
  await phone.goBack()
  await phone.waitForFunction(() => document.activeElement.id === 'portrait-link')
  await phone.goto(base + '/work/index.html')
  await phone.waitForFunction(staticPrints)
  const toggle = phone.getByRole('switch', { name: 'Compact view' })
  const galleryHeight = await phone.evaluate(() => document.documentElement.scrollHeight)
  await toggle.tap()
  await phone.waitForSelector('.work-list--grid')
  assert.equal(await toggle.getAttribute('aria-checked'), 'true')
  assert(await phone.evaluate(() => document.documentElement.scrollHeight) < galleryHeight)
  assert.equal(await phone.locator('#projects-nav').getAttribute('href'), '../work/index.html?layout=grid')
  await phone.locator('#project-link-toolgostar').tap()
  await phone.waitForURL(/toolgostar\.html\?from=work&layout=grid/)
  await phone.waitForSelector('html[data-docked]')
  assert.match(await phone.locator('#case-return').getAttribute('href'), /layout=grid#project-link-toolgostar$/)
  await phone.locator('#case-return').tap()
  await phone.waitForSelector('html[data-work-ready]')
  await phone.waitForFunction(() => document.activeElement.id === 'project-link-toolgostar')
  assert.equal(await toggle.getAttribute('aria-checked'), 'true')
  await toggle.press('Space')
  await phone.waitForFunction(staticPrints)
  assert.equal(await toggle.getAttribute('aria-checked'), 'false')
  assert.equal(new URL(phone.url()).searchParams.has('layout'), false)
  console.log('Compact view shortened the phone directory, survived a case return and switched back with Space.')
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

  const story = base + '/work/kala-chemie.html?case-jump=contribution#project-story'
  for (let pass = 0; pass < 2; pass++) {
    await page.goto(story)
    await page.locator('#case-contribution-link').press('Enter')
    await page.waitForFunction(() => document.activeElement.id === 'project-contribution')
    await page.goBack()
    await page.waitForFunction(() => document.activeElement.id === 'case-contribution-link')
  }
  console.log('Back restored the shortcut after entering the same case fragment twice.')
  await page.goto(base + '/case/index.html?case-jump=contribution')
  await page.waitForSelector('#case-contribution-link')
  await page.evaluate(() => {
    document.querySelector('#case-contribution-link').click()
    history.back()
  })
  await page.waitForFunction(() => location.hash === '' && document.activeElement.id === 'case-contribution-link')
  console.log('An immediate Back from contribution restored the initiating link.')

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(base + '/case/index.html#case-next')
  await page.waitForFunction(() => document.activeElement.id === 'case-next')
  await page.evaluate(() => document.fonts.ready)
  const nextProject = page.getByRole('link', { name: 'Next project Bonyan Poushesh Caspian', exact: true })
  await page.locator('#case-contact').focus()
  await page.mouse.move(0, 0)
  const scrollCover = await page.evaluate(() => CSS.supports('animation-timeline: view()')
    && CSS.supports('animation-range: entry 0% entry 85%'))
  for (const fraction of [.1, 1, .1, 1]) {
    await nextProject.locator('.preview-print').evaluate((frame, fraction) => {
      const rect = frame.getBoundingClientRect()
      scrollBy(0, rect.top - innerHeight + rect.height * fraction)
    }, fraction)
    await page.waitForFunction(({ fraction, scrollCover }) => {
      const art = getComputedStyle(document.querySelector('#case-next .project-art'))
      if (!scrollCover) return art.animationName === 'none'
      const scale = art.transform === 'none' ? 1 : new DOMMatrix(art.transform).a
      return fraction < 1 ? scale > 1.1 : Math.abs(scale - 1) < .01
    }, { fraction, scrollCover })
  }
  await nextProject.evaluate(link => link.scrollIntoView({ block: 'center' }))
  console.log('Project illustration on forward and reverse scroll', scrollCover ? 'animated' : 'static')
  await page.waitForFunction(() => new DOMMatrix(getComputedStyle(document.querySelector('#case-next'), '::after').transform).a < .01)
  const restingBox = await nextProject.boundingBox()
  await nextProject.hover()
  await page.waitForFunction(() => {
    const link = document.querySelector('#case-next')
    return new DOMMatrix(getComputedStyle(link, '::after').transform).a > .99
      && new DOMMatrix(getComputedStyle(link.querySelector('.preview-arrow')).transform).e > 4
  })
  assert.deepEqual(await nextProject.boundingBox(), restingBox, 'The link moved under the pointer')
  await nextProject.locator('.project-art').click()
  await page.waitForFunction(() => document.activeElement.id === 'project-story')
  await page.goBack()
  await page.waitForFunction(() => document.activeElement.id === 'case-next')
  console.log('The project preview held its position on hover. Back restored the link after clicking its artwork.')

  await phone.goto(base + '/work/toolgostar.html')
  await phone.waitForSelector('html[data-docked]')
  const about = phone.getByRole('link', { name: 'About me Mohammad Ali Keshavarz', exact: true })
  await about.scrollIntoViewIfNeeded()
  await about.locator('.preview-portrait').evaluate(img => img.decode())
  assert(await about.evaluate(link => getComputedStyle(link.querySelector('.preview-portrait')).animationName === 'none'
    && getComputedStyle(link.querySelector('.preview-arrow')).transitionDuration === '0s'
    && getComputedStyle(link, '::after').transitionDuration === '0s'))
  await about.locator('.preview-portrait').tap()
  await phone.waitForURL(/about\/index.html$/)
  await phone.goBack()
  await phone.waitForFunction(() => document.activeElement.id === 'case-about')
  console.log('The last project led to About by touch with reduced motion. Back restored the portrait link.')
} finally {
  await browser?.close()
  await server.close()
}
