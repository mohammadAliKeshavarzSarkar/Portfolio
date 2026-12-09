import assert from 'node:assert/strict'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const shell = '<div id="root"></div>'
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser

try {
  const address = server.httpServer.address()
  assert(address && typeof address !== 'string')
  const origin = `http://127.0.0.1:${address.port}`
  const buildDir = resolve(server.config.root, server.config.build.outDir)
  const entries = (await readdir(buildDir, { recursive: true }))
    .filter(file => file.endsWith('.html')).sort()
  assert(entries.length, 'No built HTML pages found')

  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })
  const page = await browser.newPage()
  await page.route('**/*', route => {
    return new URL(route.request().url()).origin === origin ? route.continue() : route.abort()
  })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const rendered = []

  for (const entry of entries) {
    const file = resolve(buildDir, entry)
    const html = await readFile(file, 'utf8')
    assert(html.includes(shell), `Expected an empty React root in ${entry}`)
    const url = entry.split(sep).map(encodeURIComponent).join('/')
    const response = await page.goto(`${origin}/${url}`)
    assert(response?.ok(), `Could not load ${entry}`)
    await page.locator('#root main h1').waitFor()
    const markup = await page.locator('#root').innerHTML()
    assert.deepEqual(errors, [], `Rendering failed for ${entry}`)
    // Asset imports can resolve to the temporary preview server during rendering.
    const relativeRoot = '../'.repeat(entry.split(sep).length - 1) || './'
    const portableMarkup = markup.replaceAll(`${origin}/`, relativeRoot)
    rendered.push({ file, html: html.replace(shell, () => `<div id="root">${portableMarkup}</div>`) })
  }

  for (const entry of rendered) await writeFile(entry.file, entry.html)
  console.log(`Rendered ${rendered.length} portfolio pages into ${buildDir}`)
} finally {
  await browser?.close()
  await server.close()
}
