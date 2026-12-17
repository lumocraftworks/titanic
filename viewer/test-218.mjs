import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
for(const second of [false,true]){
 const p=await b.newPage({viewport:second?{width:389,height:740}:{width:740,height:510},hasTouch:second})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
 p.setDefaultTimeout(110000)
 const start=second?'SECOND218':'LIFT218'
 const panel=p.locator('#lift218')
 async function show(t,code,shot){
   const el=panel.locator('button').filter({hasText:t})
   await el.waitFor()
   console.log(start,await panel.innerText(),await p.locator('#zone').innerText())
   if(shot)await p.screenshot({path:'output/'+start+'-'+shot+'.jpg',quality:92})
   if(second)await el.tap()
   else await p.keyboard.press(code)
 }
 await p.goto((process.argv[2]||'http://127.0.0.1:4176/')+'?start='+start)
 await show('Call lift','e')
 await show('Board lift','e','board')
 if(!second){
   await panel.locator('button').filter({hasText:'3 · C'}).waitFor()
   await p.keyboard.press('2')
 }
 await show('3 · C','3','inside')
 await show('Exit · C','e','arrive')
 await panel.locator('button').filter({hasText:'Call lift'}).waitFor()
 assert.match(await p.locator('#zone').innerText(),second?/Second class · library entrance/:/Forward Grand · C Deck/)
 assert.equal(errors.length,0)
 await p.close()
}
}finally{await b.close()}
