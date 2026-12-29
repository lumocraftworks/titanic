// Cross the waiting-room door in the live viewer at default walking speed.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const base=process.argv[2]||'http://127.0.0.1:4195/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const width of [1200,390]){
   const page=await browser.newPage({viewport:{width,height:780},hasTouch:width===390})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   const url=new URL(base)
   const [x,s,k,yaw]=[-1.35,200.52,'V',Math.PI/2]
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
   {
     const button=page.locator('#doorAction')
     const action=button.filter({hasText:'Open · Waiting room to surgery'})
     if(width===390)await action.tap()
     else await action.click()
     await button.filter({hasText:'Close · Waiting room to surgery'}).waitFor()
     await page.waitForTimeout(800)
   }
   for(const key of ['w','s']){
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(key=>{
         const report=JSON.parse(document.querySelector('#stats').dataset.stream)
         const {x}=report.point
         return report.ready&&(key==='w'?x> .9:x< -.9)
       },key,{timeout:30000})
     }finally{await page.keyboard.up(key)}
     const state=await data()
     assert.equal(state.point.level,k)
     await page.locator('#zone').filter({hasText:key==='w'?/Third-class surgery/:/Third-class waiting room/}).waitFor()
     assert.equal(state.speed,6)
     assert.deepEqual(state.failures,[])
     assert(Math.abs(state.point.station-s)<.01)
   }
   assert.deepEqual(errors,[])
   console.log(width,'Third-class surgery','6× both ways')
   await page.close()
 }
}finally{await browser.close()}
