// Compare the two layouts using cabin identity. Coordinates do not transfer.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {shortcuts,views,zone} from './walk.js'
import {cabins350,comparison350} from './compare350.js'
for(const n of cabins350){
 const i=shortcuts.indexOf(n.replace('-',''))
 assert(i>=0,n)
 const [,x,y,,,k]=views[i]
 assert.equal(k,'C')
 assert.equal(zone(x,y,k).split(' · ')[1],n)
}
assert.equal(comparison350('C-13'),null)
const base=process.argv[2]||'http://127.0.0.1:4380/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [n,width] of [['C-95',1120],['C-55',375]]){
   const p=await browser.newPage({viewport:{width,height:790},hasTouch:width===375})
   p.setDefaultTimeout(120000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   const start=new URL('explore/?start='+n.replace('-',''),base)
   await p.goto(start.href,{waitUntil:'domcontentloaded'})
   await p.locator('#notice').waitFor({state:'hidden'})
   await p.locator('#views').click()
   const a=p.locator('#trialLink')
   await a.waitFor()
   assert.equal(await a.getAttribute('href'),comparison350(n))
   assert((await a.innerText()).includes(n))
   const comparison=await a.evaluate(o=>o.href)
   await p.goto(comparison)
   await p.waitForFunction(n=>document.getElementById('where').textContent.startsWith(n+' ·'),n)
   assert.equal(await p.locator('#ship350').evaluate(o=>o.href),start.href)
   await p.locator('#map').click()
   await p.locator('#ship350').waitFor({state:'hidden'})
   if(width===375){
     await p.goto(new URL('research/c-deck-323/?cabin=C-13',base).href)
     await p.waitForFunction(()=>document.querySelector('#hint').innerText.includes('Bow'))
     assert(await p.locator('#ship350').isHidden())
   }
   assert.deepEqual(errors,[])
   await p.close()
   console.log(n,width,'main ship and comparison round trip')
 }
}finally{await browser.close()}
