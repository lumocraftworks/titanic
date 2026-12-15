import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const [width,height] of [[390,844],[844,390],[1200,760]]){
  const touch=width<1000
  const p=await browser.newPage({hasTouch:touch,isMobile:touch,viewport:{width,height}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const get=id=>p.locator('#'+id)
  await p.goto(process.argv[2]+'?view=Orbit')
  await get('notice').waitFor({state:'hidden'})
  assert(!await get('inspection').isVisible())
  await get('views').click()
  assert(await get('inspection').isVisible())
  await get('destination').fill('propellers')
  await get('destination').press('Enter')
  await get('zone').filter({hasText:'Screws'}).waitFor()
  await get('views').click()
  await get('destination').fill('cafe parisien')
  assert(await get('list').getByText('Café Parisien',{exact:false}).first().isVisible())
  await get('destination').fill('second library')
  await p.screenshot({path:'output/search-'+width+'.png'})
  await get('destination').press('Enter')
  await get('zone').filter({hasText:'second-class library'}).waitFor()
  await p.keyboard.press('Control+k')
  await get('destination').fill('P4')
  await get('destination').press('ArrowDown')
  await p.keyboard.press('Enter')
  await get('zone').filter({hasText:'second-class dining saloon'}).waitFor()
  await get('views').click()
  await get('destination').fill('nonexistent')
  assert.match(await get('matches').textContent(),/No matches/)
  await get('destination').fill('')
  await p.screenshot({path:'output/picker-'+width+'.png'})
  assert(await get('picker').evaluate(el=>el.scrollWidth<=el.clientWidth))
  await p.keyboard.press('Escape')
  await get('picker').waitFor({state:'hidden'})
  assert.deepEqual(errors,[])
  await p.close()
  console.log(width,'passed')
 }
}finally{await browser.close()}
