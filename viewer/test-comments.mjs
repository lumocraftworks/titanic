import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const dir=fs.mkdtempSync('output/test-notes-'),url='http://127.0.0.1:4179/'
const server=spawn(process.execPath,['viewer/serve.mjs','127.0.0.1','4179'],{env:{...process.env,TITANIC_INBOX:dir}})
let browser
try{
 await once(server.stdout,'data')
 browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 for(const touch of [false,true]){
   const page=await browser.newPage({hasTouch:touch,isMobile:touch,viewport:touch?{width:375,height:812}:{width:1280,height:720}})
   page.on('pageerror',console.error)
   await page.goto(url+(touch?'?view=Gym':'?start=S4'))
   await page.waitForSelector('#notice',{state:'hidden'})
   const button=await page.locator('#comment').boundingBox()
   assert(button.x>=0&&button.x+button.width<=page.viewportSize().width)
   if(touch)await page.tap('#comment')
   else await page.keyboard.press('Enter')
   await page.waitForSelector('#observationText')
   if(touch)await page.screenshot({path:'output/comment-touch17.png'})
   await page.keyboard.type('Check W and D.')
   await page.click('#saveComment')
   await page.waitForSelector('#saved',{timeout:10000})
   const id=(await page.innerText('#saved')).split(' ').pop()
   const stem=dir+'/'+fs.readdirSync(dir).find(n=>n.endsWith(id+'.json')).slice(0,-5)
   const note=JSON.parse(fs.readFileSync(stem+'.json'))
   assert(note.position[2]>20&&note.zone!=='Forecastle')
   assert.equal(note.text,'Check W and D.')
   assert.equal(note.mode,touch?'orbit':'walk')
   assert(fs.statSync(stem+'.jpg').size>4000)
   assert.equal((await fetch(url+'comments',{method:'POST'})).status,403)
   assert.equal((await fetch(url+stem+'.json')).status,404)
   await page.route('**/comments',r=>r.abort())
   await page.click('#comment')
   await page.fill('#observationText','retain')
   await page.click('#saveComment')
   await page.waitForSelector('#downloadComment')
   assert.equal(await page.inputValue('#observationText'),'retain')
   console.log(note.mode,note.zone,stem)
   await page.close()
 }
 const offline=await browser.newPage()
 await offline.goto(pathToFileURL('dist/form/Exterior.html').href,{timeout:60000})
 await offline.click('#comment')
 await offline.fill('#observationText','Offline observation')
 await offline.click('#saveComment')
 const downloading=offline.waitForEvent('download')
 await offline.click('#downloadComment')
 const saved=await downloading
 const exported=JSON.parse(fs.readFileSync(await saved.path(),'utf8'))
 assert.equal(exported.text,'Offline observation')
 assert(exported.image.startsWith('data:image/jpeg;base64,'))
 console.log('Standalone export passed')
}finally{await browser?.close();server.kill()}
