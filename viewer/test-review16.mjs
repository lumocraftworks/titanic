import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch()
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 await page.goto(pathToFileURL('docs/views/review16/index.html').href)
 const pick=page.locator('#pick')
 assert.equal(await pick.locator('option').count(),12)
 for(const width of [390,1200]){
   await page.setViewportSize({width,height:850})
   for(let i=0;i<12;i++){
     await pick.selectOption({index:i})
     await page.locator('#scene').evaluate(im=>im.decode())
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),i+' overflow')
     if([0,1,9,10,11].includes(i)){
       assert(await page.locator('circle').count()>=9)
       await page.locator('#points').click()
       assert(!(await page.locator('#marks').isVisible()))
     }
   }
 }
 await page.locator('#next').click()
 assert.equal(await pick.inputValue(),'Gym')
 await page.locator('#file').setInputFiles(process.argv[2]||'docs/views/review16/Gym.png')
 await page.locator('#overlay').evaluate(im=>im.decode())
 assert.equal(await page.locator('#overlay').evaluate(im=>im.style.opacity),'0.5')
 await page.locator('#reset').click()
 assert(await page.locator('#overlay').isHidden())
 assert.deepEqual(errors,[])
 console.log('Twelve renders on desktop and phone layouts, reference marks and local overlay passed')
}finally{await browser.close()}
