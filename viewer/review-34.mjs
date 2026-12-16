import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const url=process.argv.slice(2).find(a=>a.startsWith('http'))||'http://127.0.0.1:4184/'
const folder='docs/views/review34'
mkdirSync(folder,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:960,height:600}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='warning')console.log(m.text().slice(-180))})
  const el=id=>page.locator('#'+id)
  const frames=n=>page.evaluate(count=>new Promise(done=>{
   const next=()=>--count?requestAnimationFrame(next):done()
   requestAnimationFrame(next)
  }),n)
  async function visit(code){
    await page.goto(url+'?start='+code)
    await el('notice').waitFor({state:'hidden',timeout:60000})
    await frames(8)
    // Wait for non-blocking close meshes, including streamed C Deck furniture.
    await page.waitForLoadState('networkidle')
    await frames(4)
  }
  async function shot(name,hide=false){
    // Headless WebGL sometimes returns only the background during a jump.
    for(let attempt=0;attempt<3;attempt++){
      const png=await page.screenshot({path:folder+'/'+name+'.png',style:hide?'body > :not(canvas){visibility:hidden!important}':''})
      if(png.length>8000)break
      assert(attempt<2,'Blank capture for '+name)
      await frames(6)
    }
    console.log(name,await el('zone').textContent(),await el('doorAction').textContent())
  }
  const codes=process.argv.slice(2).filter(s=>!s.startsWith('http'))
  for(const code of codes.length?codes:['CLOCK','G1','DOME','GATES','GENERAL','PIANO','SMOKE3','WELL3','CHAIR34','C39','C76']){
    await visit(code)
    await shot(code,true)
    if(code==='G1'){
      await el('stand').click()
      await frames(8)
    // Wait for non-blocking close meshes, including streamed C Deck furniture.
    await page.waitForLoadState('networkidle')
    await frames(4)
      await shot(code+'-seated',true)
    }
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
