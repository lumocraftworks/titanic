// Run against the local explorer after export. No comments or uploads.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const url=new URL(process.argv[2]||'http://127.0.0.1:4176/')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [start,h,s] of [['GATE634P',-1,166.7],['GATE634S',1,169.4]]){
  const touch=h>0
  const page=await browser.newPage({viewport:touch?{width:390,height:760}:{width:980,height:680},hasTouch:touch})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(120000)
  url.searchParams.set('start',start)
  await page.goto(url.href)
  await page.locator('#notice').waitFor({state:'hidden'})
  await page.keyboard.press('p')
  const report=()=>page.locator('#stats').evaluate(e=>JSON.parse(e.dataset.stream))
  await page.waitForFunction(()=>document.getElementById('stats').dataset.stream)
  const state=await report()
  assert.equal(state.point.level,'C')
  assert(Math.abs(state.point.x*h-11.95)<.001&&Math.abs(state.point.station-s)<.001)
  const action=page.locator('#doorAction')
  const expected=v=>action.filter({hasText:v+' · Landing port'}).waitFor()
  await expected('Open')
  for(const verb of ['Open','Close']){
   if(touch)await action.tap()
   else await action.click()
   await expected(verb==='Open'?'Close':'Open')
   if(verb==='Open'){
    await page.keyboard.press('Space')
    await page.locator('#stand').filter({hasText:'Stand up'}).waitFor({state:'attached'})
    await expected('Close')
    await page.keyboard.down('w')
    try{
     await page.waitForFunction(()=>Math.abs(JSON.parse(document.getElementById('stats').dataset.stream).point.x)>12.4)
     await page.waitForTimeout(500)
    }finally{await page.keyboard.up('w')}
    const {point,contextLost,missing}=await report()
    assert.equal(point.level,'C')
    assert(Math.abs(point.station-s)<.001&&h*point.x<13.42&&!contextLost)
    assert.equal(missing.length,0)
    await expected('Close')
   }
  }
  assert.deepEqual(errors,[])
  console.log(start,touch?'compact':'desktop','open, sit, stop at ship side and close')
  await page.close()
 }
}finally{await browser.close()}
