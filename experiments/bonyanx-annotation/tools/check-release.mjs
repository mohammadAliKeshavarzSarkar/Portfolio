import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { extname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const mediaTypes = new Map([
  ['.html', ['text/html']],
  ['.css', ['text/css']],
  ['.js', [
    'text/javascript', 'application/javascript', 'application/ecmascript',
    'application/x-ecmascript', 'application/x-javascript', 'text/ecmascript',
    'text/javascript1.0', 'text/javascript1.1', 'text/javascript1.2',
    'text/javascript1.3', 'text/javascript1.4', 'text/javascript1.5',
    'text/jscript', 'text/livescript', 'text/x-ecmascript', 'text/x-javascript',
  ]],
  ['.svg', ['image/svg+xml']],
  ['.webp', ['image/webp']],
  ['.xml', ['application/xml', 'text/xml']],
])

const [address] = process.argv.slice(2)
assert(address && URL.canParse(address), 'Pass the site URL after npm run test:release --')
const base = new URL(address)
assert(
  ['https:', 'http:'].includes(base.protocol) && !base.username && !base.password
    && !base.search && !base.hash,
  'Use a site URL without credentials, a query, or a fragment',
)
if (!base.pathname.endsWith('/')) base.pathname += '/'

const buildDir = fileURLToPath(new URL('../dist/', import.meta.url))
const files = (await readdir(buildDir, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile())
  .map(entry => relative(buildDir, join(entry.parentPath, entry.name)))
  .sort()
assert(files.includes('index.html') && files.includes('sitemap.xml'), 'Run npm run build:static first')

const targets = files.flatMap(file => {
  const path = file.split(sep).map(encodeURIComponent).join('/')
  const target = { file, path }
  if (path === 'index.html' || path.endsWith('/index.html')) {
    const directory = path.slice(0, -'index.html'.length) || './'
    return [{ file, path: directory }, target]
  }
  return [target]
})

const results = await Promise.all(targets.map(async ({ file, path }) => {
  const url = new URL(path, base)
  const local = await readFile(join(buildDir, file))
  try {
    const response = await fetch(url, {
      redirect: 'manual',
      headers: { 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(10_000),
    })
    if (response.status !== 200) {
      await response.body?.cancel()
      return { path, issue: `HTTP ${response.status}` }
    }
    const expectedTypes = mediaTypes.get(extname(file))
    const contentType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
    if (expectedTypes && !expectedTypes.includes(contentType)) {
      await response.body?.cancel()
      return { path, issue: `unexpected Content-Type ${contentType || '(missing)'}` }
    }
    if (!Buffer.from(await response.arrayBuffer()).equals(local)) {
      return { path, issue: 'different bytes' }
    }
    return { path }
  } catch (error) {
    return { path, issue: error.cause?.code ?? error.message }
  }
}))

const failures = results.filter(result => result.issue)
for (const { path, issue } of failures) console.error(`${path} — ${issue}`)
console.log(`${results.length - failures.length}/${results.length} release URLs match ${base.href}`)
process.exitCode = failures.length ? 1 : 0
