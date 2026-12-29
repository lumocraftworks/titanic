// Keep the upper tank gate and the isolated evaporator walk independent.
// Walk real viewer frames both ways at 6× through the altered sections.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const base=process.argv[2]||'http://127.0.0.1:4195/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const width of [1200,390])for(const gate of [true,false]){
   const page=await browser.newPage({viewport:{width,height:780},hasTouch:width===390})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   const url=new URL(base)
   const [x,s,k,yaw]=gate?[-10.89,140.02,'i',-Math.PI/2]:[-12.98,134.27,'EP',Math.PI/2]
   url.searchParams.set('walk',JSON.stringify([x,-s,k,yaw,-.16,true]))
   await page.goto(url.href)
   page.setDefaultTimeout(90000)
   await page.locator('#notice').waitFor({state:'hidden'})
   if(url.protocol==='https:')assert.equal(await page.locator('meta[name=build]').getAttribute('content'),execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim())
   await page.keyboard.press('p')
   await page.waitForFunction(()=>JSON.parse(document.querySelector('#stats').dataset.stream||'{}').ready)
   const data=async()=>JSON.parse(await page.locator('#stats').getAttribute('data-stream'))
   const start=await data()
   assert.equal(start.speed,6)
   assert.equal(start.point.level,k)
   assert(Math.abs(start.point.x-x)<.01&&Math.abs(start.point.station-s)<.01)
   if(gate){
     const button=page.locator('#doorAction')
     const action=button.filter({hasText:'Open · G Deck · Brine return tank room'})
     if(width===390)await action.tap()
     else await action.click()
     await button.filter({hasText:'Close · G Deck · Brine return tank room'}).waitFor()
     await page.waitForTimeout(800)
   }
   for(const key of ['w','s']){
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(([gate,key])=>{
         const report=JSON.parse(document.querySelector('#stats').dataset.stream)
         const {x}=report.point
         return report.ready&&(gate?(key==='w'?x< -12.65:x> -10.98):(key==='w'?x> -10.7:x< -12.79))
       },[gate,key],{timeout:30000})
     }finally{await page.keyboard.up(key)}
     const state=await data()
     assert.equal(state.point.level,k)
     assert.equal(state.speed,6)
     assert.deepEqual(state.failures,[])
     assert(Math.abs(state.point.station-s)<.01)
   }
   assert.deepEqual(errors,[])
   console.log(width,gate?'G return tank gate':'Orlop pipe crossing','6× both ways')
   await page.close()
 }
}finally{await browser.close()}
