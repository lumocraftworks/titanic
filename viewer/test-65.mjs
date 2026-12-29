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
   assert.match(await p.innerText('#reviewCount'),/1202 records/)
   await p.selectOption('#reviewFlag','Located passed')
   await p.fill('#reviewSearch','C129')
   await click('#reviewList details:first-child summary')
   assert.equal(await p.locator('#reviewList details:first-child .stages strong').count(),6)
   assert.match(await p.innerText('#reviewList'),/14b S28/)
   assert.equal(await p.locator('#reviewList details:first-child .stages strong').nth(1).textContent(),'Pass')
   await p.selectOption('#reviewFlag','Enclosed passed')
   await p.fill('#reviewSearch','')
   assert.match(await p.innerText('#reviewCount'),/^137 records/)
   await p.selectOption('#reviewFlag','Located passed')
   await p.fill('#reviewSearch','C141')
   assert.match(await p.innerText('#reviewCount'),/^0 records/)
   await click('#reviewReset')
   await click('#reviewGroups button:nth-child(5)')
   await p.fill('#reviewSearch','X049/2')
   assert.match(await p.innerText('#reviewCount'),/^0 records/)
   for(const gate of ['X052','X055','X058'])for(const i of [1,2,3,4]){
     await p.fill('#reviewSearch',gate+'/'+i)
     assert.match(await p.innerText('#reviewCount'),/^0 records/)
   }
   await p.fill('#reviewSearch','X061/2')
   assert.match(await p.innerText('#reviewList'),/landings/)
   // The lift approach and both ends of the new F crossing are now
   // sampled directly. The A Deck passage still has an offset.
   for(const id of ['X1128','X1109','X1110']){
     await p.fill('#reviewSearch',id+'/1')
     assert.match(await p.innerText('#reviewCount'),/^0 records/)
   }
   await p.fill('#reviewSearch','X1108/1')
   assert.match(await p.innerText('#reviewList'),/Offset crossing in both directions/)
   await click('#reviewReset')
   await click('#reviewGroups button:first-child')
   await p.selectOption('#reviewDeck','Roof')
   await click('#reviewList details:first-child summary')
   assert(await p.locator('#reviewList details:first-child button').isVisible())
   await click('#reviewReset')
   await click('#reviewGroups button:nth-child(3)')
   assert.match(await p.innerText('#reviewCount'),/1641 records/)
   await click('#reviewGroups button:nth-child(4)')
   assert.match(await p.innerText('#reviewCount'),/2059 records/)
   assert.equal(await p.locator('#reviewFlag option[value="Partition conflict"]').count(),0)
   for(const [label,count] of [['Frame alignment tested',20],['Retired frame',29],['Recessed through port',530],['Lining opened',245],['Lining conflict',4],['Upper plate opened',65],['Load line',2],['Unidentified hull mark',1],['Stern port opened',6],['Screened through port',187],['Linked treatment',132]]){
     await p.selectOption('#reviewFlag',label)
     assert((await p.innerText('#reviewCount')).startsWith(count+' records'))
   }
   await click('#reviewReset')
   await click('#reviewGroups button:nth-child(2)')
   await p.selectOption('#reviewDeck','A')
   await p.selectOption('#reviewFlag','Furniture unverified')
   assert.match(await p.innerText('#reviewCount'),/^34 records/)
   await click('#reviewReset')
   await p.selectOption('#reviewFlag','Tested lower-deck return')
   assert.match(await p.innerText('#reviewCount'),/^375 records/)
   await click('#reviewReset')
   for(const room of ['R36-372','R36-373','R36-374','R36-375']){
     await p.fill('#reviewSearch',room)
     assert.equal(await p.locator('#reviewList details').count(),1)
     await click('#reviewList details:first-child summary')
     const machinery=await p.innerText('#reviewList')
     assert.match(machinery,/1 × duplex pump/)
     assert.doesNotMatch(machinery,/(Wall|Floor|Ceiling|Footprint|Threshold) review|Furniture unverified/)
     await click('#reviewReset')
   }
   await p.selectOption('#reviewDeck','F')
   await p.fill('#reviewSearch','Second-class room')
   assert.match(await p.innerText('#reviewCount'),/64 records/)
   await click('#reviewList details:first-child summary')
   assert(await p.getByText('Room group documented',{exact:false}).first().isVisible())
   assert(await p.locator('#review').evaluate(e=>e.scrollWidth===e.clientWidth))
   await p.screenshot({path:'output/dashboard65-'+width+'.jpg'})
   await click('#reviewList details:first-child button:has-text("Inspect from sample")')
   await p.locator('#notice').waitFor({state:'hidden',timeout:60000})
   await p.locator('#zone',{hasText:'F Deck'}).waitFor()
   assert.deepEqual(errors,[])
   console.log(width,await p.innerText('#zone'))
   await p.close()
 }
}finally{await browser.close()}
