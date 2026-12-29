// Exercise a real operating station and an isolated cargo survey at both viewer widths.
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
   const [x,s,k,yaw]=gate?[1.5087,192.88,'ER',Math.PI]:[0,-19.5,'Tween',Math.PI]
   url.searchParams.set('walk',JSON.stringify([x,-s,k,yaw,gate?-.26:-.24,true]))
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
     const action=button.filter({hasText:'Open · Bulkhead O'})
     if(width===390)await action.tap()
     else await action.click()
     await button.filter({hasText:'Close · Bulkhead O'}).waitFor()
     await page.waitForTimeout(1800)
     if(width===390)await button.tap()
     else await button.click()
     await action.waitFor()
     assert.deepEqual((await data()).failures,[])
   }else for(const key of ['w','s']){
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(key=>{
         const report=JSON.parse(document.querySelector('#stats').dataset.stream)
         const {station}=report.point
         return report.ready&&(key==='w'?station> -14.2:station< -19.2)
       },key,{timeout:30000})
     }finally{await page.keyboard.up(key)}
     const state=await data()
     assert.equal(state.point.level,k)
     assert.equal(state.speed,6)
     assert.deepEqual(state.failures,[])
     assert(Math.abs(state.point.x-x)<.01)
   }
   assert.deepEqual(errors,[])
   console.log(width,gate?'Bulkhead O opened and closed':'No. 1 Orlop cover at 6× both ways')
   await page.close()
 }
}finally{await browser.close()}
