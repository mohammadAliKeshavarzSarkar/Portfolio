import assert from 'node:assert/strict'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const configuredBase = process.env.PORTFOLIO_PUBLIC_BASE_URL
const publicBase = configuredBase ? new URL(configuredBase) : null
if (publicBase) {
  assert(
    publicBase.protocol === 'https:' && !publicBase.username && !publicBase.password
      && !publicBase.search && !publicBase.hash,
    'PORTFOLIO_PUBLIC_BASE_URL must be an HTTPS site URL without credentials, a query, or a fragment',
  )
  if (!publicBase.pathname.endsWith('/')) publicBase.pathname += '/'
}

const escapeMarkup = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const markupUrl = url => escapeMarkup(url.href)
const shell = '<div id="root"></div>'
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser

try {
  const address = server.httpServer.address()
  assert(address && typeof address !== 'string')
  const origin = `http://127.0.0.1:${address.port}`
  const buildDir = resolve(server.config.root, server.config.build.outDir)
  const builtFiles = await readdir(buildDir, { recursive: true })
  const entries = builtFiles.filter(file => file.endsWith('.html')).sort()
  assert(entries.length, 'No built HTML pages found')
  const previewPortraits = builtFiles.filter(file => /^editorial-portrait-960-[\w-]+\.webp$/.test(file.split(sep).at(-1)))
  assert.equal(previewPortraits.length, 1, 'Expected one compiled editorial portrait for link previews')
  const previewImagePath = previewPortraits[0].split(sep).map(encodeURIComponent).join('/')

  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })
  const page = await browser.newPage()
  await page.route('**/*', route => {
    return new URL(route.request().url()).origin === origin ? route.continue() : route.abort()
  })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const rendered = []
  const canonicalUrls = []
  const sourceOrigins = new Set()

  for (const entry of entries) {
    const file = resolve(buildDir, entry)
    const html = await readFile(file, 'utf8')
    assert(html.includes(shell), `Expected an empty React root in ${entry}`)
    const url = entry.split(sep).map(encodeURIComponent).join('/')
    const response = await page.goto(`${origin}/${url}`)
    assert(response?.ok(), `Could not load ${entry}`)
    await page.locator('#root main h1').waitFor()
    const canonicalHref = await page.locator('link[rel="canonical"]').getAttribute('href')
    assert(canonicalHref, `Missing canonical URL in ${entry}`)
    const canonical = new URL(canonicalHref)
    const expectedPath = entry === 'index.html' ? '/' : `/${url}`
    assert(canonical.protocol === 'https:' && canonical.pathname === expectedPath && !canonical.search && !canonical.hash,
      `Canonical URL does not match the public route for ${entry}`)
    sourceOrigins.add(canonical.origin)
    const publicUrl = publicBase ? new URL(expectedPath.slice(1), publicBase) : canonical
    canonicalUrls.push(publicUrl)
    const title = await page.title()
    const description = await page.locator('meta[name="description"]').getAttribute('content')
    assert(title && description, `Missing title or description in ${entry}`)
    const previewImageUrl = new URL(previewImagePath, publicBase ?? canonical.origin)
    const previewTags = Object.entries({
      'og:type': 'website',
      'og:title': title,
      'og:description': description,
      'og:url': publicUrl.href,
      'og:image': previewImageUrl.href,
      'og:image:alt': 'Portrait of Mohammad Ali Keshavarz',
    }).map(([property, value]) => `    <meta property="${property}" content="${escapeMarkup(value)}" />`)
    const markup = await page.locator('#root').innerHTML()
    assert.deepEqual(errors, [], `Rendering failed for ${entry}`)
    // Asset imports can resolve to the temporary preview server during rendering.
    const relativeRoot = '../'.repeat(entry.split(sep).length - 1) || './'
    const portableMarkup = markup.replaceAll(`${origin}/`, relativeRoot)
    const sourceLink = `rel="canonical" href="${markupUrl(canonical)}"`
    assert(html.includes(sourceLink), `Canonical link could not be serialized for ${entry}`)
    const publishedHtml = html.replace(sourceLink, () => `rel="canonical" href="${markupUrl(publicUrl)}"`)
      .replace(/^[ \t]*<\/head>/m, () => `${previewTags.join('\n')}\n  </head>`)
    rendered.push({ file, html: publishedHtml.replace(shell, () => `<div id="root">${portableMarkup}</div>`) })
  }

  assert.equal(sourceOrigins.size, 1, 'Canonical URLs must share a public host')
  for (const entry of rendered) await writeFile(entry.file, entry.html)
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...canonicalUrls.map(url => `  <url><loc>${markupUrl(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(resolve(buildDir, 'sitemap.xml'), sitemap)
  const sitemapUrl = new URL('sitemap.xml', publicBase ?? canonicalUrls[0].origin)
  if (sitemapUrl.pathname === '/sitemap.xml') {
    await writeFile(resolve(buildDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl.href}\n`)
  }
  console.log(`Rendered ${rendered.length} portfolio pages into ${buildDir}`)
} finally {
  await browser?.close()
  await server.close()
}
