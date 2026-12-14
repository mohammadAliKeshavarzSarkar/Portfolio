import {chromium} from '../bonyanx-annotation/node_modules/playwright-core/index.mjs'
import {readFileSync as read} from 'node:fs'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.CHROMIUM_BIN})
const html=read(process.argv[2] || '/tmp/MAK-card.html','utf8')
try{
for(const width of [320,390,844,1440]){
  const desktop=width===1440
  const p=await b.newPage({viewport:{width,height:width===844?390:900},hasTouch:!desktop,reducedMotion:desktop?'no-preference':'reduce'})
  await p.setContent(html)
  await p.evaluate(()=>document.fonts.ready)
  const detail=p.locator('#detail')
  const link=p.locator('a').first()
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
  const start=await link.boundingBox()
  if(desktop) {
    await p.keyboard.press('Tab')
    assert(await link.evaluate(a=>a===document.activeElement))
    await p.keyboard.press('Tab')
    for(const key of ['ArrowRight','ArrowLeft','ArrowRight'])await p.keyboard.press(key)
    await p.waitForTimeout(600)
  } else {
    await detail.tap()
    assert.equal(await p.locator('.window img').evaluate(a=>getComputedStyle(a).transitionDuration),'0s')
  }
  assert(await detail.isChecked())
  assert.equal((await link.boundingBox()).y+await p.evaluate(()=>scrollY),start.y)
  await p.evaluate(()=>scrollTo(0,0))
  await p.screenshot({path:'/tmp/detail'+width+'.png'})
  await link.click()
  assert.equal(await p.evaluate(()=>location.hash),'#case')
  await p.locator('article a').click()
  assert.equal(await p.evaluate(()=>location.hash),'#preview')
  await p.locator('#overview').click()
  await p.waitForTimeout(520)
  await p.evaluate(()=>scrollTo(0,0))
  await p.screenshot({path:'/tmp/overview'+width+'.png'})
  console.log(width,'passed')
  await p.close()
}
for (const width of [320,1440]) {
  const page=await b.newPage({viewport:{width,height:900}})
  let resume
  const pause=new Promise(resolve=>{resume=resolve})
  await page.route('https://study.invalid/**',async route=>{
    if(route.request().url().endsWith('case.png')){
      await pause
      await route.fulfill({path:new URL('case.png',import.meta.url).pathname, contentType:'image/png'})
    } else await route.fulfill({contentType:'text/html',body:html.replace(/data:image\/png;base64,[^"]+/, 'case.png')})
  })
  await page.goto('https://study.invalid/',{waitUntil:'domcontentloaded'})
  await page.evaluate(()=>document.fonts.ready)
  const pos=()=>page.locator('.window').evaluate(el=>[el.offsetTop,el.offsetHeight])
  const before=await pos()
  assert(await page.locator('.window img').evaluate(img=>!img.complete))
  await page.locator('a').first().click()
  assert.equal(await page.evaluate(()=>location.hash),'#case')
  resume()
  await page.locator('.window img').evaluate(img=>img.decode())
  assert.deepEqual(await pos(),before)
  console.log(width,'delayed image passed')
  await page.close()
}
}finally{await b.close()}
