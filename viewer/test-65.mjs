import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {lookAhead} from './stream.js'
assert.equal(lookAhead(8.4,false),21)
assert.equal(lookAhead(-100,false),-21)
assert.equal(lookAhead(0,false),0)
assert(lookAhead(8.4,true)<lookAhead(8.4,false))
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const width of [375,1120]){
   const mobile=width===375
   const p=await browser.newPage({viewport:{width,height:790},hasTouch:mobile})
   const errors=[]
   p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
   await p.goto(process.argv[2]||'http://127.0.0.1:4185/')
   await p.locator('#notice').waitFor({state:'hidden',timeout:90000})
   async function click(sel){
     const el=p.locator(sel)
     if(mobile)await el.tap()
     else await el.click()
   }
   await click('#views')
   await click('#reviewOpen')
   assert.match(await p.innerText('#reviewCount'),/959 records/)
   await p.selectOption('#reviewDeck','Roof')
   await click('#reviewList details:first-child summary')
   assert(await p.locator('#reviewList details:first-child button').isVisible())
   await click('#reviewReset')
   await click('#reviewGroups button:nth-child(3)')
   assert.match(await p.innerText('#reviewCount'),/1357 records/)
   await click('#reviewGroups button:nth-child(4)')
   assert.match(await p.innerText('#reviewCount'),/2133 records/)
   await click('#reviewGroups button:nth-child(2)')
   await p.selectOption('#reviewDeck','F')
   await p.fill('#reviewSearch','Second-class room')
   assert.match(await p.innerText('#reviewCount'),/64 records/)
   await click('#reviewList details:first-child summary')
   assert(await p.getByText('Room group documented',{exact:false}).first().isVisible())
   assert(await p.locator('#review').evaluate(e=>e.scrollWidth===e.clientWidth))
   await p.screenshot({path:'output/dashboard65-'+width+'.jpg'})
   await click('#reviewList details:first-child button')
   await p.locator('#notice').waitFor({state:'hidden',timeout:60000})
   await p.locator('#zone',{hasText:'F Deck'}).waitFor()
   assert.deepEqual(errors,[])
   console.log(width,await p.innerText('#zone'))
   await p.close()
 }
}finally{await browser.close()}
