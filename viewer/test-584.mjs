// Verify the narrow passages using the actual browser controls on cold starts.
// Test the turn separately so input latency cannot aim the walker into a bed.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const base=process.argv[2]||'http://127.0.0.1:4195/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const width of [1200,390])for(const across of [false,true]){
   const page=await browser.newPage({viewport:{width,height:780},hasTouch:width===390})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   const url=new URL(base)
   url.searchParams.set('walk',JSON.stringify([-8.99,across?-140.29:-129.78,'ER',across?-Math.PI/2:Math.PI,-.12,!across]))
   await page.goto(url.href)
   await page.locator('#notice').waitFor({state:'hidden',timeout:90000})
   if(url.protocol==='https:')assert.equal(await page.locator('meta[name=build]').getAttribute('content'),execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim())
   await page.keyboard.press('p')
   await page.waitForFunction(()=>document.querySelector('#stats').dataset.stream)
   const data=async()=>JSON.parse(await page.locator('#stats').getAttribute('data-stream'))
   const start=await data()
   assert.equal(start.speed,6)
   assert.equal(start.point.level,'ER')
   assert(Math.abs(start.point.x+8.99)<.01)
   assert(Math.abs(start.point.station-(across?140.29:129.78))<.01)
   for(const key of ['w','s']){
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(([across,key])=>{
         const report=JSON.parse(document.querySelector('#stats').dataset.stream)
         const {x,station}=report.point
         return report.ready&&(across?(key==='w'?x< -11.55:x> -9.25):(key==='w'?station>139.95:station<130.15))
       },[across,key],{timeout:45000})
     }finally{await page.keyboard.up(key)}
     const state=await data()
     assert.equal(state.point.level,'ER')
     assert.equal(state.speed,6)
     assert.deepEqual(state.failures,[])
     assert(Math.abs(across?state.point.station-140.29:state.point.x+8.99)<.01)
   }
   assert.deepEqual(errors,[])
   console.log(width,across?'aft turn':'inner walk','6× both ways')
   await page.close()
 }
}finally{await browser.close()}
