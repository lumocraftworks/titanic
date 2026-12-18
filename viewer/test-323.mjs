import {stepsViews359} from './lining359.mjs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'

const url=process.argv[2]||'http://127.0.0.1:4323/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const out='output/review323'
mkdirSync(out,{recursive:true})
try{
 const errors=[]
 const p=await browser.newPage({viewport:{width:1100,height:660}})
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await p.goto(url)
 await p.waitForFunction(()=>document.querySelector('#hint')?.innerText.includes('Bow'),null,{timeout:90000})
 const snap=async name=>{
   await p.waitForTimeout(950)
   await p.screenshot({path:out+'/'+name+'.jpg',quality:85})
   console.log(name,await p.innerText('#where'))
 }
 assert.equal(await p.locator('#jump option').filter({hasText:/^X\d+/}).count(),136)
 assert.equal(await p.locator('#jump option').filter({hasText:/^L ·/}).count(),9)
 assert.equal(await p.locator('#jump option').filter({hasText:/^T[PS]?\d+ ·/}).count(),21)
 assert.equal(await p.locator('#jump option').filter({hasText:/^C-\d+$/}).count(),79)
 await snap('plan')
 await p.click('#map')
 await snap('entrance')
 await p.keyboard.down('w')
 await p.waitForTimeout(1300)
 await p.keyboard.up('w')
 await snap('grand')
 for(const [i,{label,name}] of stepsViews359.entries()){
   await p.selectOption('#jump',{label})
   for(const height of ['1.65','1.15']){
     await p.waitForFunction(([n,h])=>document.querySelector('#where').innerText.startsWith(n+' · '+h),[name,height])
     await snap('step359-'+i+'-'+height)
     await p.click('#pose')
   }
 }
 for(const [label,name] of [['Forward Grand · stair foot','stair'],['Three lift gates','lifts'],['Service cross passage','service'],['Enquiry counter','enquiry'],
   ['Cross passage · aft of casing','passage356'],['Ladies’ lavatory · five stalls','lav356'],
   ['Stewardess station','stewardess356'],['Bath by the cross passage','bath356'],
   ['Central bath · passage side','centre356'],
   ['Three baths · crossing','washCrossing'],['Gentlemen’s lavatory','washBasins'],
   ['Forward bath 1','washBath'],['Starboard return · C-39','branch39'],
   ['C-55 · table and mantel','c55'],['C-62 · sitting room','c62'],['C-57 · bedroom','c57'],['C-64 · bedroom','c64'],
   ['C-57/59 · bath','bath57'],['C-64/66 · bath','bath64']]){
   await p.selectOption('#jump',{label})
   await snap(name)
 }
 for(const label of ['C-95','C-103','C-104','C-112','C-61','C-105','C-70','C-107','C-114']){
   await p.selectOption('#jump',{label})
   await p.waitForFunction(name=>document.querySelector('#where').innerText.startsWith(name+' ·'),label)
   await snap(label)
 }
 await p.selectOption('#jump',{label:'X484 · C-35'})
 await p.getByRole('button',{name:'Open X484'}).waitFor()
 await p.keyboard.press('e')
 await p.getByRole('button',{name:'Close X484'}).waitFor()
 await p.waitForTimeout(2300)
 await p.keyboard.down('w')
 await p.waitForFunction(()=>document.querySelector('#where').innerText.includes('C-35'),null,{timeout:20000})
 await p.waitForTimeout(1100)
 await p.keyboard.up('w')
 await snap('c35')
 await p.keyboard.press('Space')
 await p.waitForFunction(()=>document.querySelector('#where').innerText.includes('1.15'))
 await snap('c35seat')
 await p.selectOption('#jump',{label:'L · Port 61.9 m'})
 await snap('solid')
 await p.click('#locker')
 assert.equal(await p.textContent('#locker'),'Try solid fronts')
 await snap('low')
 await p.setViewportSize({width:390,height:844})
 await p.keyboard.press('Space')
 await snap('mobile')
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
