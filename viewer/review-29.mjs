import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const url=process.argv.slice(2).find(a=>a.startsWith('http'))||'http://127.0.0.1:4184/'
const folder='docs/views/review29'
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
  }
  async function shot(name,hide=false){
    await page.screenshot({path:folder+'/'+name+'.png',style:hide?'body > :not(canvas){visibility:hidden!important}':''})
    console.log(name,await el('zone').textContent(),await el('doorAction').textContent())
  }
  await visit('DOOR')
  await shot('closed')
  const action=el('doorAction')
  assert.match(await action.textContent(),/Open · C-69/)
  await page.keyboard.down('w')
  await frames(6)
  await page.keyboard.up('w')
  assert.doesNotMatch(await el('zone').textContent(),/C-69/)
  await page.keyboard.press('e')
  await frames(9)
  assert.match(await action.textContent(),/Close · C-69/)
  await visit('DOOR')
  await action.click()
  await frames(9)
  await shot('open')
  await page.keyboard.down('w')
  await frames(4)
  await page.keyboard.up('w')
  assert.match(await el('zone').textContent(),/C-69/)
  await el('overview').click()
  await action.click()
  await frames(6)
  assert.match(await action.textContent(),/Close all/)
  await action.click()
  await frames(6)
  assert.match(await action.textContent(),/Open all/)
  await visit('C76')
  await shot('C76',true)
  await visit('C9')
  await shot('C9',true)
  assert.deepEqual(errors,[])
}finally{await browser.close()}
