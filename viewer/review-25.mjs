import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const url=process.argv.slice(2).find(a=>a.startsWith('http'))||'http://127.0.0.1:4184/'
const folder='docs/views/review25'
mkdirSync(folder,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const touch of [false,true]){
  const page=await browser.newPage({viewport:touch?{width:844,height:390}:{width:960,height:600},hasTouch:touch,isMobile:touch})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url+'?start=D2')
  const el=id=>page.locator('#'+id)
  const ready=async()=>{await el('notice').waitFor({state:'hidden'});await page.waitForTimeout(400)}
  const jump=async code=>{
   await el('views').click()
   await el('destination').fill(code)
   await el('destination').press('Enter')
   await page.waitForTimeout(300)
   await ready()
  }
  await ready()
  if(!touch&&!process.argv.includes('--controls')){
   for(const key of process.argv.includes('--saloon')?['R3']:['D1','D2','D3','D4','R3','G4','R10']){
    await jump(key)
    for(const pose of ['standing','seated']){
     if(pose==='seated'){
      await el('stand').click()
      await page.evaluate(()=>new Promise(done=>{
       let n=14
       const tick=()=>--n?requestAnimationFrame(tick):done()
       requestAnimationFrame(tick)
      }))
     }
     assert.match(await el('pose').textContent(),new RegExp(pose,'i'))
     await page.screenshot({path:folder+'/'+key+'-'+pose+'.png',style:'body > :not(canvas){visibility:hidden!important}'})
    }
    console.log('Captured',key)
   }
  }
  if(process.argv.includes('--captures'))break
  await page.setViewportSize({width:740,height:390})
  const session=await page.context().newCDPSession(page)
  for(const pace of [6,1,3]){
   await jump('D2')
   if(pace!==6)await el('speed').click()
   assert.match(await el('speed').textContent(),new RegExp(pace+'×'))
   for(const forward of [true,false]){
    const key=forward?'w':'s'
    if(touch){
     const {x,y,width,height}=await el('pad').boundingBox()
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x+width/2,y:y+height*(forward?.14:.86)}]})
    }else await page.keyboard.down(key)
    await el('zone').filter({hasText:forward?'first-class dining saloon':'first-class reception'}).waitFor({timeout:15000})
    if(touch)await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    else await page.keyboard.up(key)
   }
   console.log(touch?'Touch':'Keyboard',pace,'passed')
  }
  assert.deepEqual(errors,[])
  await page.close()
 }
}finally{await browser.close()}
