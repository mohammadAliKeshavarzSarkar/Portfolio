import {chromium} from '../bonyanx-annotation/node_modules/playwright-core/index.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html = readFileSync(process.argv[2] || '/tmp/MAK-scroll.html', 'utf8')
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_BIN})
try {
  for (const [width,height,reduce] of [[1440,900,false],[1024,768,false],[1440,900,true],[844,390,false],[390,844,false],[320,640,true]]) {
    const mobile = width < 851
    const animated = !mobile && !reduce
    const page = await browser.newPage({viewport:{width,height},hasTouch:mobile,reducedMotion:reduce?'reduce':'no-preference'})
    await page.route('https://study.invalid/',route=>route.fulfill({contentType:'text/html',body:html}))
    await page.goto('https://study.invalid/')
    await page.evaluate(()=>document.fonts.ready)
    const snapshot = () => page.evaluate(()=>({
      y:scrollY, width:document.documentElement.scrollWidth,
      inline:getComputedStyle(document.querySelector('#addition + p'),'::after').display,
      crop:getComputedStyle(document.querySelector('.window'),'::after').clipPath,
      position:getComputedStyle(document.querySelector('figure')).position,
    }))
    const start = await snapshot()
    assert.equal(start.width,width)
    assert.equal(start.inline,animated?'none':'block')
    assert.equal(start.position,animated?'sticky':'static')
    if (animated) {
      assert.match(start.crop,/100%/)
      await page.mouse.wheel(0,600)
      await page.mouse.wheel(0,-600)
      await page.waitForTimeout(200)
      assert.deepEqual(await snapshot(),start)
    }
    const open=page.locator('a').first()
    if (mobile) await open.tap()
    else {
      await page.keyboard.press('Tab')
      assert(await open.evaluate(el=>el===document.activeElement))
      await page.keyboard.press('Enter')
    }
    await page.waitForURL('**/#case')
    await page.waitForTimeout(180)
    const read = await snapshot()
    assert(read.y>0)
    if(animated)assert.match(read.crop,/ 0%/)
    assert.equal(await page.evaluate(()=>document.activeElement.id),'case')
    await page.goBack()
    await page.waitForTimeout(200)
    const back=await snapshot()
    assert.deepEqual(back,start)
    assert(await open.evaluate(el=>el===document.activeElement))
    console.log(width,height,reduce?'reduced':'normal',read.y,back.y,await page.evaluate(()=>document.activeElement.tagName))
    await page.close()
  }
} finally { await browser.close() }
