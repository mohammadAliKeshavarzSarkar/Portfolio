import assert from 'node:assert/strict'
import { availableParallelism, platform } from 'node:os'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const executablePath = process.env.CHROMIUM_BIN
assert(executablePath, 'Set CHROMIUM_BIN to an installed Chromium or Chrome executable')

const profiles = [
  { name: 'phone', width: 390, height: 620, cpuRate: 4 },
  { name: 'desktop', width: 1440, height: 800, cpuRate: 1 },
]
const pairOrders = [
  ['static', 'reveal'],
  ['reveal', 'static'],
  ['static', 'reveal'],
]
const frames = 90
const thresholdMs = 25
const annotation = '.annotation-copy'

async function openVariant(page, base, variant) {
  await page.goto(variant === 'static' ? base : base + '?annotation=reveal')
  await page.locator(annotation).waitFor()
  await page.evaluate(() => document.fonts.ready)
}

async function readState(page) {
  return page.locator(annotation).evaluate(element => ({
    text: element.textContent,
    captionHeight: element.closest('figcaption').offsetHeight,
    pageHeight: document.documentElement.scrollHeight,
    noOverflow: document.documentElement.scrollWidth === document.documentElement.clientWidth,
    animation: getComputedStyle(element).animationName,
    opacity: getComputedStyle(element).opacity,
  }))
}

async function recordSweep(page) {
  return page.evaluate(async ({ frames, thresholdMs }) => {
    const maxScroll = document.documentElement.scrollHeight - innerHeight
    const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve))
    scrollTo(0, 0)
    await nextFrame()
    let previous = await nextFrame()
    const deltas = []

    for (let frame = 1; frame <= frames; frame++) {
      const progress = frame / (frames / 2)
      scrollTo(0, maxScroll * Math.min(progress, 2 - progress))
      const now = await nextFrame()
      deltas.push(now - previous)
      previous = now
    }

    const sorted = deltas.toSorted((a, b) => a - b)
    return {
      scrollRangeCssPx: maxScroll,
      samples: deltas.length,
      p50Ms: Number(sorted[Math.ceil(sorted.length / 2) - 1].toFixed(2)),
      p95Ms: Number(sorted[Math.ceil(sorted.length * 0.95) - 1].toFixed(2)),
      maxMs: Number(sorted.at(-1).toFixed(2)),
      over25Ms: deltas.filter(delta => delta > thresholdMs).length,
    }
  }, { frames, thresholdMs })
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const address = server.httpServer.address()
  assert(address && typeof address !== 'string')
  const base = `http://127.0.0.1:${address.port}/`
  browser = await chromium.launch({ executablePath })
  const results = {
    browser: browser.version(),
    platform: platform(),
    availableThreads: availableParallelism(),
    framesPerSweep: frames,
    longIntervalThresholdMs: thresholdMs,
    profiles: [],
  }

  for (const { name, width, height, cpuRate } of profiles) {
    const context = await browser.newContext({ viewport: { width, height } })
    try {
      const page = await context.newPage()
      const session = await context.newCDPSession(page)
      await session.send('Emulation.setCPUThrottlingRate', { rate: cpuRate })
      const trials = []

      // Warm rendering and font caches with one unrecorded sweep of each treatment.
      await openVariant(page, base, 'static')
      const staticState = await readState(page)
      await recordSweep(page)
      await openVariant(page, base, 'reveal')
      const revealState = await readState(page)
      await recordSweep(page)

      assert.equal(staticState.text, revealState.text)
      assert.equal(staticState.captionHeight, revealState.captionHeight)
      assert.equal(staticState.pageHeight, revealState.pageHeight)
      assert.equal(staticState.animation, 'none')
      assert.equal(revealState.animation, 'settle-annotation')
      assert.equal(revealState.opacity, '1')
      assert(staticState.noOverflow && revealState.noOverflow)

      for (const [index, order] of pairOrders.entries()) {
        for (const variant of order) {
          await openVariant(page, base, variant)
          const sample = await recordSweep(page)
          assert(sample.scrollRangeCssPx > 0)
          trials.push({ pair: index + 1, variant, ...sample })
        }
      }

      await page.emulateMedia({ reducedMotion: 'reduce' })
      await openVariant(page, base, 'reveal')
      assert.deepEqual(await readState(page), staticState)
      results.profiles.push({ name, width, height, cpuRate, reducedMotionMatchesStatic: true, trials })
    } finally {
      await context.close()
    }
  }

  console.log(JSON.stringify(results, null, 2))
} finally {
  await browser?.close()
  await server.close()
}
