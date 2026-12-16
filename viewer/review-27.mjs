import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const url=process.argv.slice(2).find(a=>a.startsWith('http'))||'http://127.0.0.1:4184/'
const folder='docs/views/review27'
mkdirSync(folder,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const touch of [false]){
  const page=await browser.newPage({viewport:touch?{width:844,height:390}:{width:960,height:600},hasTouch:touch,isMobile:touch})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url+'?start=C74')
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
   for(const key of ['W27','C76','CBATH']){
    await jump(key)
    const expected={W27:"C-76",ENG:'Reciprocating',CYL:'Engine gallery',TUR:'Turbine room',EST:'Reciprocating',C74:'cabin alley',CBATH:'Bath passage'}
    assert((await el('zone').textContent()).includes(expected[key]||'C-'+key.slice(1)),key)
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
  assert.deepEqual(errors,[])
 }
}finally{await browser.close()}
