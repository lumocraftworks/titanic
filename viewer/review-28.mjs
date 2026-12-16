import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const url=process.argv.slice(2).find(a=>a.startsWith('http'))||'http://127.0.0.1:4184/'
const folder='docs/views/review28'
mkdirSync(folder,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:960,height:600}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url+'?start=C74')
  const el=id=>page.locator('#'+id)
  const ready=async()=>{await el('notice').waitFor({state:'hidden'});await page.waitForTimeout(400)}
  const jump=async code=>{
   await el('views').click()
   await el('destination').fill(code)
   await el('destination').press('Enter')
   await el('zone').filter({hasText:'C-'+code.replace(/\D/g,'')}).waitFor({timeout:45000})
   await ready()
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  }
  await ready()
   for(const key of process.argv.includes('--pullman')?['C56']:['C69','C44','C148','C7','C56']){
    await jump(key==='C7'?'C-7':key)
    assert((await el('zone').textContent()).includes('C-'+key.slice(1)),key)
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
  assert.deepEqual(errors,[])
}finally{await browser.close()}
