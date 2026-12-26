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
  assert((await page.locator('#summary').innerText()).startsWith(catalog.length+' of '))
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
  // Encoding optional rooms can move every shared family into the
  // pre-codec group. Exercise each populated policy and its full count.
  const shared=catalog.filter(r=>r.startsWith('Reuse395.'))
  assert(shared.length>0)
  for(const policy of new Set(shared.map(r=>r.split(',')[1]))){
    assert(['Already shared','Already shared · pre-codec'].includes(policy))
    await page.locator('#filter').selectOption(policy)
    await page.locator('#order').selectOption('3')
    assert.equal(await page.locator('#rows tr').count(),shared.filter(r=>r.split(',')[1]===policy).length)
  }
  assert.deepEqual(errors,[])
  console.log(width,catalog.length,'groups,',shipped.length,'measured files passed')
  await page.close()
 }
}finally{await browser.close()}
