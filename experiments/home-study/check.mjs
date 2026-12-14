import {chromium} from '../bonyanx-annotation/node_modules/playwright-core/index.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN})
try{
for(const variant of (process.argv.includes('--clean')?['Paper','Ink']:['Portrait','Index'])){
  const html=readFileSync((process.argv[2]||'/tmp')+'/MAK-'+variant+'.html','utf8')
  for(const width of [1440,390,320,1024,844,1366]){
    const touch=width<1000
    const page=await browser.newPage({viewport:{width,height:width===844?390:width===390?844:width===320?640:width===1366?768:900},hasTouch:touch,reducedMotion:touch?'reduce':'no-preference',javaScriptEnabled:false})
    await page.setContent(html)
    await page.evaluate(()=>document.fonts.ready)
    const rows=page.locator('summary')
    assert.equal(await rows.count(),5)
    console.log(variant,width,await page.evaluate(()=>[document.documentElement.scrollWidth,Math.round(document.querySelector('summary').getBoundingClientRect().top),[...document.querySelectorAll('summary')].filter(s=>s.getBoundingClientRect().bottom<=innerHeight).length]))
    await page.screenshot({path:'/tmp/'+variant+width+'.png'})
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    for(const a of await rows.all()){
      if(touch)await a.tap()
      else{await a.focus();await page.keyboard.press('Enter')}
      assert(await a.evaluate(el=>el.parentElement.open))
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
      await a.click()
    }
    for(const id of ['work','about','contact']){
      await page.locator('nav a[href="#'+id+'"]').click()
      assert.equal(await page.evaluate(()=>location.hash),'#'+id)
    }
    await page.close()
  }
}
}finally{await browser.close()}
