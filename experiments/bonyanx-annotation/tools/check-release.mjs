import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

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

const results = await Promise.all(files.map(async file => {
  const path = file.split(sep).map(encodeURIComponent).join('/')
  const url = new URL(file === 'index.html' ? './' : path, base)
  const local = await readFile(join(buildDir, file))
  try {
    const response = await fetch(url, {
      redirect: 'manual',
      headers: { 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(10_000),
    })
    if (response.status !== 200) {
      await response.body?.cancel()
      return { file, issue: `HTTP ${response.status}` }
    }
    if (!Buffer.from(await response.arrayBuffer()).equals(local)) {
      return { file, issue: 'different bytes' }
    }
    return { file }
  } catch (error) {
    return { file, issue: error.cause?.code ?? error.message }
  }
}))

const failures = results.filter(result => result.issue)
for (const { file, issue } of failures) console.error(`${file} — ${issue}`)
console.log(`${results.length - failures.length}/${results.length} built files match ${base.href}`)
process.exitCode = failures.length ? 1 : 0
