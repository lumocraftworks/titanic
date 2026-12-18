import {chromium} from 'playwright'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
mkdirSync('output',{recursive:true})
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 const commits=execFileSync('git',['rev-list','HEAD'],{encoding:'utf8'}).trim().split('\n')
 for(const width of [1200,375]){
  await page.setViewportSize({width,height:830})
  await page.goto(process.argv[2]||pathToFileURL(resolve('dist/pages/index.html')).href)
  const link=page.getByText('What’s New')
  if(!process.argv[2])await link.evaluate(el=>el.href+='index.html')
  await link.click()
  await page.locator('form').waitFor()
  assert.deepEqual((await page.locator('.hash').evaluateAll(links=>links.map(a=>a.href.split('/').pop()))).sort(),commits.slice().sort())
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
  await page.screenshot({path:'output/news'+width+'.png'})
  const input=page.locator('input[type=search]'), visible=page.locator('li:visible')
  const views=page.getByLabel('With views')
  await views.check()
  assert(await visible.count()>0)
  assert.equal(await page.locator('li:visible:not(:has(.aboard a))').count(),0)
  const steering=page.locator('[id^="change-b2a7417"] .aboard a')
  assert.equal(await steering.count(),2)
  assert((await steering.first().getAttribute('href')).startsWith('../explore/?walk='))
  await views.uncheck()
  await input.fill('C-39')
  assert(await visible.count()>0)
  await page.locator('select').selectOption('Exterior')
  assert.equal(await visible.count(),0)
  assert(await page.locator('#empty').isVisible())
  await page.locator('button').click()
  await page.locator('#empty').waitFor({state:'hidden'})
  assert.equal(await visible.count(),commits.length)
  await input.fill('348fa33')
  assert.equal(await visible.count(),1)
  assert.equal(await page.locator('li:visible .refs a').count(),2)
 }
 assert.deepEqual(errors,[])
 console.log(commits.length,'commit links, desktop and mobile search, topics, reset and sources passed')
}finally{await browser.close()}
