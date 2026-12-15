import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const url=new URL(process.argv[2]||pathToFileURL('dist/form/Exterior.html').href)
try{
 const errors=[]
 for(const touch of [false,true]){
   const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1080,height:720},hasTouch:touch,isMobile:touch})
   page.on('pageerror',e=>errors.push(e.message))
   page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
   url.search='start=S8'
   await page.goto(url.href)
   const ready=()=>page.locator('#notice').waitFor({state:'hidden',timeout:30000})
   await ready()
   const zone=txt=>page.locator('#zone',{hasText:txt}).waitFor({timeout:35000})
   await zone('A Deck promenade')
   if(touch){
     const thumb=await page.locator('#pad').boundingBox()
     assert(thumb)
     const cdp=await page.context().newCDPSession(page)
     const x=thumb.x+thumb.width/2,y=thumb.y+thumb.height/2
     const send=(type,dy=0)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+dy,id:1}]})
     await send('touchStart')
     await send('touchMove',-44)
     await zone('verandah café')
     await send('touchEnd')
   }else{
     await page.keyboard.down('w')
     await zone('verandah café')
     await page.keyboard.up('w')
     for(const [key,target] of [['z','working passage'],['x','Crew stair · D'],['c','Crew stair · A'],['m','Chart room'],['s','A Deck promenade']]){
       await page.keyboard.press('Shift+'+key)
       await zone(target)
       await ready()
     }
     url.search='view=Gym'
     await page.goto(url.href)
     await ready()
     await page.click('#views')
     await page.getByRole('button',{name:'Gym',exact:true,pressed:true}).waitFor()
   }
   await page.close()
   console.log(touch?'Touch':'Desktop','passed')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
