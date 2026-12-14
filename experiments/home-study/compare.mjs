import {chromium} from '../bonyanx-annotation/node_modules/playwright-core/index.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN})
const html=readFileSync((process.argv[2]||'/tmp')+'/MAK-Compare.html','utf8')
try{
  for(const [width,height] of [[1440,900],[390,844],[320,640],[1024,820],[844,390],[1366,768]]){
    const touch=width<1000
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,reducedMotion:touch?'reduce':'no-preference',javaScriptEnabled:false})
    await page.setContent(html)
    await page.evaluate(()=>document.fonts.ready)
    const activate=async selector=>{
      const target=page.locator(selector)
      if(touch)await target.tap()
      else {await target.focus();await page.keyboard.press('Space')}
    }
    for(const size of ['large','small']){
      if(size==='small')await activate('#large')
      assert.equal(await page.isChecked('#large'),size==='large')
      let previous
      for(const surface of ['paper','ink']){
        if(!await page.isChecked('#'+surface))await activate('#'+surface)
        assert(await page.isChecked('#'+surface))
        await page.evaluate(()=>scrollTo(0,0))
        const measures=await page.evaluate(()=>{
          const rows=[...document.querySelectorAll('summary')].map(e=>e.getBoundingClientRect())
          const rect=s=>document.querySelector(s).getBoundingClientRect()
          return [document.documentElement.scrollWidth,Math.round(rect('.portrait').width),Math.round(rows[0].top),rows.filter(r=>r.bottom<=innerHeight).length,Math.round(rect('.hero').bottom)]
        })
        assert.equal(measures[0],width)
        if(previous)assert.deepEqual(measures,previous)
        else console.log(width,size,measures)
        previous=measures
        assert.equal(await page.locator('header img:visible').count(),1)
        if(width===1440||width===390)await page.screenshot({path:'/tmp/'+surface+size+width+'.png'})
      }
    }
    for(const row of await page.locator('summary').all()){
      if(touch)await row.tap()
      else {await row.focus();await page.keyboard.press('Enter')}
      assert(await row.evaluate(el=>el.parentElement.open))
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
      await row.click()
    }
    await page.close()
  }
}finally{await browser.close()}
