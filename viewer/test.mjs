import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {clear,views,shortcuts,move,walk,p,zone,floor} from './walk.js'
// Reclaim each group’s GLB buffers, acceleration trees and module cache
// before collecting the full walking survey and opening Chromium.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
for(const group of ['test-geometry','test-details']){
 execFileSync(process.execPath,[fileURLToPath(new URL('./'+group+'.mjs',import.meta.url))],{stdio:'inherit'})
}
await import('./door-check54.mjs')
await import('./check-forward40.mjs')
await import('./check-routes.mjs')
import './check-09.mjs'
import './check-11.mjs'
// Offline streaming tests replace globalThis.window. Run after the other imports settle.
await import('./check-skin.mjs')
for(const id of ['C32','C33','C34','C38','MESS282','BATH277','DOORS273','AXIS269','ENDS270','BAY271','LEAD266','PROM267','VEST268','FAN258','PORT263','PORT264','PORT259','PORT260','PORT255','PORT250','PORT251','RACK252','PORT245', 'PORT246', 'PORT247', 'BERTH248','ARCH241','RETURN241','PORT244','PORT237','CHAIN225','WC221','ALLEY223','PLATE224','LIFT218','SECOND218','BAY219','BASIN214','GATES','STERN216','DRIVE217','REEL62','CABIN63','SWITCH64','FRUIT64','BASIN67','ICE68','CONTROLS72','RECEIVER75','VENT76','FIRE76','DRIVE79','STEAM80','FAN80','CABIN82','WIND83','CONTROL84','LOOK85','CABIN86','DRIVE87','FAN88','CABIN90','BITTS91','FIRE92','CABIN94','STEER95','RIMS95','GAUGE96','CABIN98','CHAIN99','BRAKE99','FEED100','CHEST100','WALL101','SUITE102','BERTH103','WELL105','CABIN106','SUITE107','PORT108','PUMP109','SUITE110','CABIN111','BERTH112','DRIVE113','FLAT114','CABIN115','JAMB116','CALL117','SEAT118','BUNK119','BATH120','CALL121','SHAFT122','DYNAMO123','BUNK124','BATH125','JAMB126','BUNK127','LINE128','BUNK129','BERTH130','COURT131','FIELD132','BYPASS133','PERM134','AFT135','METERS136','STAIR137','BERTH138','FWD139','PAIR139','FEEDER140','CROSS141','SEAT142','ENGINEER143','LATHE144','WHEEL144','DOOR145','CABIN146','MESS147','AIR148','STAFF149','LINING150','MESS151','AUX152','FRUIT153','PORT154','WAITERS155','REG156','STORES157','RANGE158','BAY159','FILTER160','SEAL161','POST162', 'WASH163', 'HEATER164', 'BRINE165','OIL166', 'LINEN167', 'DUAL168', 'CENTRE169','STEWARD170', 'SEAMEN171', 'QUIGGIN172', 'LOCKER173','POST174', 'COURT175', 'HATCH176', 'PAIR177','LINING178', 'WATCH179', 'CASING180', 'STERN181','LIGHT182', 'HEAT183', 'TIER184', 'HOT185','LIFT186', 'CENTRE187', 'BENCH188', 'TANK189','BAY190', 'PAIR191', 'STORE192', 'NECK193','BAY194', 'DESK195', 'BRINE196', 'BILGE197','REVEAL198', 'FORE199', 'PAINT200', 'WING201','STRIP202', 'TRIPLE203', 'FRAME204', 'TANK205','STEP206', 'ALLEY207', 'COLD208', 'HALL209', 'RETURN209','HINGE210', 'RAIL211', 'PIPE212', 'FILTER213']){
 const [,x,y,,,level]=views[shortcuts.indexOf(id)]
 assert(clear(x,y,level),id)
}
for(const speed of [1,3,6]){
 const deck={x:11.6,y:-36,level:'A'}
 const blocked={x:0,y:17.35,level:'W'}
 const stairs={x:p.stair_offset,y:-.2,level:'W'}
 for(let i=0;i<10;i++)walk(deck,1,0,Math.PI,.1,speed)
 for(let i=0;i<60;i++)walk(blocked,1,0,Math.PI,.1,speed)
 walk(stairs,1,0,Math.PI,.1,speed)
 assert(Math.abs(deck.y+36+1.4*speed)<.001)
 // Cover centre + six feet + deflector projection + walker radius.
 const stop=13.75+6*.3048+.69+.26
 assert(blocked.y>=stop&&blocked.y<stop+.05)
 assert(Math.abs(stairs.y+.2+.14*speed)<.001)
}
for(const sign of [-1,1]){
 const pos={x:sign*p.stair_offset,y:3}
 move(pos,0,-4);assert.equal(zone(pos.x,pos.y),'Stairs')
 move(pos,sign*2,0);assert(Math.abs(pos.x-sign*p.stair_offset)<.31)
 move(pos,0,-4);assert.equal(zone(pos.x,pos.y),'Forward well')
 move(pos,0,8);assert.equal(zone(pos.x,pos.y),'Forecastle')
 move(pos,sign*30,0);assert(Math.abs(pos.x)<12)
}
const center={x:0,y:19,level:'W'}
assert(clear(0,19,'W'))
move(center,0,-8);assert(center.y>18.5&&center.y<18.58)
assert(floor(0,-5)<-2.74)
// Follow a continuous route from the bow, around the windlass, to C Deck.
const route={x:p.bow_xy[0],y:p.bow_xy[1]}
for(const [x,y] of [[-.57,28],[-.57,26],[-.47,23.65],[-.47,19],[0,19],[.5,19],[.5,16.565],[5.25,16.565],[5.25,13],[8.9,6.45],[10.42,5],[10.42,3],[p.stair_offset,3],[p.stair_offset,-6]]){
 move(route,x-route.x,y-route.y)
 assert(Math.hypot(route.x-x,route.y-y)<.001)
}
assert.equal(zone(route.x,route.y),'Forward well')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1200,height:750}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text());errors.push(m.text())}})
 const files=[]
 page.on('response',r=>{
   const name=new URL(r.url()).pathname.split('/').pop()
   if(r.ok()&&/\.glb(?:\.br)?$/.test(name))files.push(name.replace(/\.br$/,''))
 })
 await page.goto(process.argv[2]||pathToFileURL('dist/form/Exterior.html').href)
 await page.locator('#notice').waitFor({state:'hidden',timeout:12000})
 assert.equal(await page.innerText('#speed'),'Speed 6×')
 await page.waitForTimeout(650)
 await page.screenshot({path:'output/start.png'})
 await page.keyboard.press('Space')
 assert.match(await page.locator('#pose').innerText(),/standing/i)
 await page.click('#views');await page.getByRole('button',{name:/Starboard stairs/}).click()
 await page.screenshot({path:'output/stairs.png'})
 await page.keyboard.down('w')
 await page.locator('#zone',{hasText:'Stairs'}).waitFor({timeout:18000})
 await page.locator('#zone',{hasText:'Forward well'}).waitFor({timeout:18000})
 await page.keyboard.up('w')
 await page.keyboard.press('4')
 await page.waitForTimeout(450)
 await page.screenshot({path:'output/well.png'})
 await page.click('#help')
 await page.click('#figures')
 await page.click('#resume')
 await page.mouse.move(600,350)
 await page.mouse.down()
 await page.mouse.move(720,375,{steps:4})
 await page.mouse.up()
 await page.keyboard.press('2')
 await page.waitForTimeout(350)
 await page.screenshot({path:'output/ocean.png'})
 await page.keyboard.press('r')
 assert.match(await page.locator('#pose').innerText(),/seated/i)
 for(const [key,goal] of [[';','E Deck · forward landing'],["'",'E Deck · after landing'],['[','D Deck · forward landing'],[']','D Deck · after landing'],['.','Library stair · turn'],['4','B Deck'],['b','Boat Deck'],['m','Boat Deck'],['n','Second class · turn'],['v','Aft well'],['8','Poop deck'],['g','Docking bridge']]){
   await page.keyboard.press(key)
   await page.waitForTimeout(500)
   await page.screenshot({path:'output/approach-'+key+'.png'})
   await page.keyboard.down('w')
   if(key==='['){
     // The forward third-class entrance now has a working leaf.
     await page.locator('#doorAction').filter({hasText:'Open · Third-class forward entrance'}).waitFor({timeout:20000})
     await page.keyboard.press('e')
   }
   await page.locator('#zone').filter({hasText:goal}).waitFor({timeout:35000})
   await page.keyboard.up('w')
   console.log('Reached',goal,'from',key)
 }
 await page.keyboard.press('=')
 for(const goal of ['Officers’ roof','Boat Deck']){
   await page.keyboard.press('e')
   await page.locator('#zone').filter({hasText:goal}).waitFor({timeout:16000})
 }
 await page.keyboard.press('l')
 await page.keyboard.press('e')
 await page.locator('#zone').filter({hasText:'Boat Deck'}).waitFor({timeout:16000})
 await page.keyboard.press('p')
 for(const i of [6,7,'m',8,9,0,1]){
   await page.keyboard.press(String(i))
   await page.waitForTimeout(1550)
   await page.locator('#notice').waitFor({state:'hidden',timeout:9000})
   console.log(i,await page.locator('#zone').innerText(),await page.locator('#stats').textContent())
   if(i===0){
     await page.waitForFunction(()=>document.querySelector('#stats').textContent.trim().endsWith('Active · shell'))
     await page.keyboard.press('h')
     await page.screenshot({path:'output/ship.png'})
     await page.keyboard.press('h')
   }
   await page.screenshot({path:'output/v'+i+'.png'})
 }
 if(process.argv[2]){
   const hosted=await page.locator('html').evaluate(el=>el.hasAttribute('data-static'))
   assert(files.includes('shell.glb')&&files.includes(hosted?'stern-deck-main.glb':'stern.glb'))
   if(hosted){
     for(const region of ['bridge','amidships','after','stern']){
       assert(files.includes(region+'-deck-main.glb'))
       assert(!files.includes(region+'.glb'))
     }
     assert(files.some(name=>name.endsWith('-deck-lower.glb')))
   }else assert(files.includes('amidships.glb'))
   assert(files.filter(f=>f==='bow.glb').length>=2)
   assert(!files.slice(0,2).some(n=>n.startsWith('stern-deck-')||n==='stern.glb'))
   assert(files.includes('fine-bow.glb'))
   await page.keyboard.press('q')
   await page.locator('#zone').filter({hasText:'Wheelhouse'}).waitFor({timeout:14000})
   await page.keyboard.press('0')
   await page.click('#views')
   await page.getByRole('button',{name:'Screws',exact:true}).click()
   assert.equal(await page.locator('#dry').getAttribute('aria-pressed'),'true')
   await page.click('#views')
   await page.getByRole('button',{name:'Bands',exact:true}).click()
   assert.equal(await page.locator('#dry').getAttribute('aria-pressed'),'false')
   await page.waitForFunction(()=>document.querySelector('#stats').textContent.includes('caps-bridge'),null,{timeout:15000})
   await page.waitForFunction(()=>document.querySelector('#stats').textContent.split('Loading')[0].includes('caps-bridge'))
   assert(files.includes('caps-bridge.glb'))
   await page.click('#views')
   await page.getByRole('button',{name:'Rudder',exact:true}).click()
   assert.equal(await page.locator('#dry').getAttribute('aria-pressed'),'true')
   await page.click('#views')
   await page.getByRole('button',{name:'PortBow',exact:true}).click()
   assert.equal(await page.locator('#dry').getAttribute('aria-pressed'),'false')
   await page.waitForFunction(()=>document.querySelector('#stats').textContent.trim().endsWith('Active · shell'))
   await page.click('#views')
   await page.getByRole('button',{name:'Departure',exact:true}).click()
   await page.waitForFunction(()=>document.querySelector('#stats').textContent.trim().endsWith('Active · shell'))
 }
 console.log(files)
 assert.deepEqual(errors,[])
 console.log('Passed',browser.version())
}finally{await browser.close()}
