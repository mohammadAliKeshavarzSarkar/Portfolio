// Inventory only. Human review must establish relevance, attribution and permission.
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const base = 'http://127.0.0.1:' + server.httpServer.address().port
let browser
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN })
  for (const width of [390, 1366]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, javaScriptEnabled: false })
    await page.goto(base)
    const rows = await page.locator('.project--featured, .project-row').evaluateAll(nodes =>
      nodes.map(node => {
        const link = node.matches('a') ? node : node.querySelector('#case-link')
        const url = new URL(link.href)
        const box = link.getBoundingClientRect()
        return {
          route: url.pathname, hash: url.hash, copy: node.innerText.trim(),
          illustrations: node.querySelectorAll('svg.project-art').length,
          media: node.querySelectorAll('img,video,iframe,canvas,svg image').length,
          linkVisible: box.width > 0 && box.height > 0 && box.left >= 0 && box.right <= innerWidth + 1,
        }
      }))
    assert.equal(new Set(rows.map(r => r.route)).size, 5)
    for (const row of rows) {
      const response = await page.goto(base + row.route)
      assert(response.ok() && row.linkVisible, row.route)
      if (row.hash) assert.equal(await page.locator(row.hash).count(), 1)
      console.log(JSON.stringify({ width, ...row }))
    }
    await page.close()
  }
} finally {
  await browser?.close()
  await server.close()
}
