import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [width,id,room,count,deck] of [[375,'X830/1','R36-090',2,'E'],[1120,'X893/1','R36-220',2,'G']]){
   const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===375})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.goto((process.argv[2]||'http://127.0.0.1:4176/')+'?review='+id)
   await page.locator('#notice').waitFor({state:'hidden',timeout:90000})
   const entries=page.locator('#reviewList details[open] button')
   assert.equal(await entries.count(),count+1)
   await page.selectOption('#reviewFlag','Tested fitted entrances')
   await page.fill('#reviewSearch','')
   assert.match(await page.innerText('#reviewCount'),/^25 records/)
   await page.fill('#reviewSearch',room)
   assert.match(await page.innerText('#reviewCount'),/^1 records/)
   await page.locator('#reviewList summary').click()
   assert(await page.locator('#review').evaluate(e=>e.scrollWidth===e.clientWidth))
   const jump=entries.filter({hasText:room})
   if(width===375)await jump.tap()
   else await jump.click()
   await page.locator('#review').waitFor({state:'hidden'})
   await page.locator('#zone',{hasText:deck+' Deck'}).waitFor({timeout:60000})
   assert.deepEqual(errors,[])
   console.log(width,id,room,await page.innerText('#zone'))
   await page.close()
 }
}finally{await browser.close()}
