import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:680}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const url=new URL(process.argv[2]||pathToFileURL('dist/form/Exterior.html').href)
 url.search='start=c'
 await page.goto(url.href)
 const ready=async()=>{
   await page.locator('#notice').waitFor({state:'hidden'})
   await page.waitForTimeout(600)
 }
 await ready()
 for(const [key,goal] of [['c','Compass platform'],['k','Aft entrance · turn'],['i','Aft entrance · turn'],['j','Boat Deck'],['x','Lounge roof'],['y','Smoking room roof'],['u','Lounge roof']]){
   if(key!=='c')await page.keyboard.press(key)
   await ready()
   await page.keyboard.press('h')
   await page.screenshot({path:'output/raised-'+key+'.png'})
   await page.keyboard.press('h')
   await page.keyboard.down('w')
   await page.locator('#zone').filter({hasText:goal}).waitFor({timeout:30000})
   await page.keyboard.up('w')
   console.log(key,goal)
 }
 await page.keyboard.press('0')
 for(const name of ['Amidships','Aft','Well']){
   await page.click('#views')
   await page.locator('#inspection').getByText(name,{exact:true}).click()
   await ready()
   await page.keyboard.press('h')
   await page.screenshot({path:'output/raised-'+name+'.png'})
   await page.keyboard.press('h')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
