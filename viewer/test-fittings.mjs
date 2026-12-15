import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
mkdirSync('output/fixtures',{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1100,height:690}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const url=new URL(process.argv[2]||pathToFileURL('dist/form/Exterior.html').href)
 url.search='start=z'
 await page.goto(url.href)
 const key=k=>page.keyboard.press(k)
 async function save(name){
   await page.locator('#notice').waitFor({state:'hidden'})
   await page.waitForTimeout(900)
   await key('h')
   await page.screenshot({path:'output/fixtures/'+name+'.png'})
   await key('h')
   console.log(name,await page.locator('#zone').innerText())
 }
 await save('forward')
 await key('Space')
 await save('seated')
 await key('o')
 await save('aft')
 await key('0')
 for(const name of ['Cranes','Pipes','Cover','Well']){
   await page.click('#views')
   await page.locator('#inspection').getByText(name,{exact:true}).click()
   await save(name)
 }
 await key('t')
 await save('walk')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
