import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [width,id,count,match] of [[375,'X884/1',12,'R36-009'],[1120,'R36-063',1,'Start at stair landing']]){
   const p=await browser.newPage({viewport:{width,height:800},hasTouch:width===375})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto((process.argv[2]||'http://127.0.0.1:4176/')+'?review='+id)
   await p.locator('#notice').waitFor({state:'hidden',timeout:90000})
   const row=p.locator('#reviewList details[open]')
   assert.equal(await row.locator('button').filter({hasText:'Face door'}).count(),count)
   assert(await p.locator('#review').evaluate(el=>el.scrollWidth===el.clientWidth))
   const button=row.locator('button').filter({hasText:match})
   if(width===375)await button.tap()
   else await button.click()
   await p.locator('#review').waitFor({state:'hidden'})
   await p.locator('#zone',{hasText:'F Deck'}).waitFor({timeout:60000})
   assert.deepEqual(errors,[])
   console.log(width,id,match,await p.innerText('#zone'))
   await p.close()
 }
}finally{await browser.close()}
