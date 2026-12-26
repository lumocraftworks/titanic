import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const url=process.argv[2]||pathToFileURL('dist/pages/research/reuse.html').href
const lines=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1)
const catalog=lines('reuse414')
const shipped=lines('savings414')
const browser=await chromium.launch()
try{
 for(const width of [375,1200]){
  const page=await browser.newPage({viewport:{width,height:790},hasTouch:width===375})
  page.setDefaultTimeout(8000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  const input=page.locator('#q')
  assert.equal(await page.locator('#verified tbody tr').count(),shipped.length)
  await page.locator('#whole > summary').click()
  const trials=page.locator('#whole tbody tr')
  assert.equal(await trials.count(),7)
  const furnace=trials.filter({hasText:'Furnace92'})
  await furnace.locator('summary').click()
  assert.equal(await furnace.locator('p').count(),lines('whole495').filter(r=>r.startsWith('Furnace92,')).length)
  for(const i of [3,5])assert((await furnace.innerText()).includes('bridge-deck-fit-fire'+i))
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  await page.locator('#whole > summary').click()
  const ranked=lines('compressed491').map(s=>s.split(','))
  assert.equal(ranked.length,catalog.length)
  assert((await page.locator('#summary').innerText()).startsWith('Meshopt + Brotli · '+catalog.length+' of '))
  const top=()=>page.locator('#rows summary').first().innerText()
  const best=i=>ranked.toSorted((a,b)=>b[i]-a[i]||a[0].localeCompare(b[0]))[0][0]
  assert.equal(await top(),best(2))
  await page.selectOption('#order','9')
  assert.equal(await top(),best(3))
  await page.selectOption('#method','raw')
  assert.equal(await top(),catalog.map(s=>s.split(',')).toSorted((a,b)=>b[9]-a[9]||a[0].localeCompare(b[0]))[0][0])
  await page.selectOption('#method','encoded')
  await page.selectOption('#order','8')
  assert.equal(await page.locator('#coded tbody tr').count(),lines('codec418').length)
  for(const summary of await page.locator('section summary').all())await summary.click()
  const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.equal(await page.locator('#blocks tbody tr').count(),lines('blocks426').length+lines('blocks447').length+lines('blocks455').length+lines('blocks459').length+lines('blocks463').length+lines('blocks467').length+lines('blocks471').length+lines('blocks475').length+lines('blocks479').length+lines('blocks483').length+lines('blocks487').length)
  await page.locator('#blocks summary').first().click()
  await fits()
  await input.fill('furnace')
  assert.match(await page.locator('#rows').innerText(),/Furnace92/)
  await input.fill('roomleaf')
  await page.locator('#rows summary').first().click()
  await fits()
  await input.fill('no such room 999')
  assert.equal(await page.locator('#rows tr').count(),0)
  await page.locator('button[type=reset]').click()
  await page.locator('#more').click()
  assert.equal(await page.locator('#rows tr').count(),100)
  const shared=catalog.filter(r=>r.startsWith('Reuse395.'))
  assert(shared.length>0&&shared.every(r=>r.split(',')[1].startsWith('Already shared')))
  await page.locator('#filter').selectOption('Already shared')
  await page.locator('#order').selectOption('3')
  for(const method of ['raw','encoded']){
    await page.selectOption('#method',method)
    assert.equal(await page.locator('#rows tr').count(),shared.length)
  }
  assert.deepEqual(errors,[])
  console.log(width,catalog.length,'groups,',shipped.length,'measured files passed')
  await page.close()
 }
}finally{await browser.close()}
