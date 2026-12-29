// Cross the hospital stair in the live viewer at default walking speed.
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
   const [x,s,k,yaw]=[9.015,150.84,'d',Math.PI]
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
   for(const [key,goal] of [['w',157.1],['w',158.95],['s',151.4]]){
     if(goal===158.95){
       const button=page.locator('#doorAction')
       const open=button.filter({hasText:'Open · Hospital stair to promenade'})
       if(width===390)await open.tap()
       else await open.click()
       await button.filter({hasText:'Close · Hospital stair to promenade'}).waitFor()
       await page.waitForTimeout(800)
     }
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(([key,goal])=>{
         const report=JSON.parse(document.querySelector('#stats').dataset.stream)
         const {station,level}=report.point
         return report.ready&&(key==='w'?level==='C'&&station>goal:level==='d'&&station<goal)
       },[key,goal],{timeout:30000})
     }finally{await page.keyboard.up(key)}
     const state=await data()
     assert.equal(state.point.level,key==='w'?'C':'d')
     assert.equal(state.speed,6)
     assert.deepEqual(state.failures,[])
     assert(Math.abs(state.point.x-x)<.01)
   }
   assert.deepEqual(errors,[])
   console.log(width,'Hospital stair and promenade door','6× both ways')
   await page.close()
 }
}finally{await browser.close()}
