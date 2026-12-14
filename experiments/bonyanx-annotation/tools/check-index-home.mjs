import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({preview:{host:'127.0.0.1',port:0}})
const base = 'http://127.0.0.1:' + server.httpServer.address().port
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_BIN })
try {
  for (const [width,height] of [[1440,900],[390,844],[320,640],[1366,768]]) {
    const touch = width < 800
    const page = await browser.newPage({viewport:{width,height},hasTouch:touch,reducedMotion:touch?'reduce':'no-preference'})
    page.setDefaultTimeout(4500)
    await page.goto(base)
    await page.evaluate(()=>document.fonts.ready)
    const links = page.locator('.index-rows a')
    assert.equal(await links.count(),5)
    const boxes = await links.evaluateAll(nodes=>nodes.map(a=>a.getBoundingClientRect().bottom))
    console.log(width,boxes.map(Math.round),await page.evaluate(()=>Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)))
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    await page.screenshot({path:'/tmp/index-'+width+'.png'})
    for(const i of width===1440 || width===390 ? [2,0,1,3,4] : [2]){
      const link = links.nth(i)
      const id = await link.getAttribute('id')
      const url = await link.evaluate(a=>a.href)
      await link.evaluate(a=>a.scrollIntoView({block:'center',behavior:'instant'}))
      const start = await page.evaluate(()=>scrollY)
      if(touch) await link.tap()
      else {await link.focus();await page.keyboard.press('Enter')}
      await page.waitForURL(url)
      await page.locator('#case-return').waitFor()
      await page.goBack()
      await page.waitForFunction(id=>document.activeElement.id===id,id)
      await page.waitForTimeout(120)
      assert.equal(await page.evaluate(()=>scrollY),start,id)
      await page.goForward()
      await page.locator('#case-return').click()
      await page.waitForFunction(id=>document.activeElement.id===id,id)
      await page.waitForTimeout(150)
      const rect = await link.boundingBox()
      assert(rect.y>=0 && rect.y+rect.height<=height,id)
      console.log(id,'ok')
    }
    await page.goto(base)
    const activate = async selector => {
      const target = page.locator(selector)
      if (touch) await target.tap()
      else {
        await target.focus()
        await page.keyboard.press('Enter')
      }
    }
    await activate('#project-link-kala-chemie')
    await page.waitForURL('**/work/kala-chemie.html*')
    for (const id of ['ghahveh-khavarmiane','toolgostar']) {
      await activate('#case-next')
      await page.waitForURL('**/work/'+id+'.html*')
      assert.equal(await page.locator('#case-return').getAttribute('href'),
        '../index.html#project-link-'+id)
    }
    await page.goBack()
    await page.waitForFunction(()=>document.activeElement.id==='case-next')
    await activate('#case-return')
    await page.waitForFunction(()=>document.activeElement.id==='project-link-ghahveh-khavarmiane')
    console.log('Home chain and Back passed',width)

    await page.goto(base)
    const profile = page.locator('.index-profile')
    await page.evaluate(()=>document.fonts.ready)
    if (height>=820 && width>=1000) {
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('.index-profile')).position==='sticky')
    }
    await page.evaluate(()=>document.documentElement.style.fontSize='200%')
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('.index-profile')).position==='static')
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    const startY = (await profile.boundingBox()).y
    await page.evaluate(()=>scrollTo({top:500,behavior:'instant'}))
    assert.equal((await profile.boundingBox()).y,startY-500)
    await page.evaluate(()=>document.documentElement.style.fontSize='')
    if (height>=820 && width>=1000) {
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('.index-profile')).position==='sticky')
    }
    console.log('Enlarged profile passed',width)

    // Entering from All projects must retain that list through Next.
    await page.goto(base+'/work/index.html?layout=grid')
    await activate('#project-link-kala-chemie')
    await page.waitForURL('**/work/kala-chemie.html*')
    await activate('#case-next')
    await page.waitForURL('**/work/ghahveh-khavarmiane.html*')
    assert.equal(await page.locator('#case-return').getAttribute('href'),
      '../work/index.html?layout=grid#project-link-ghahveh-khavarmiane')
    console.log('Compact Work chain passed',width)
    await page.close()
  }
} finally {
  await browser.close()
  await server.close()
}
