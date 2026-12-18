import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {clear,views,shortcuts,move,walk,p,zone,floor} from './walk.js'
import './check-walk-links.mjs'
import './check-travel.mjs'
import './check-38.mjs'
import './check-39.mjs'
import './check-40.mjs'
import './check-41.mjs'
import './check-42.mjs'
import './check-43.mjs'
import './check-44.mjs'
import './check-45.mjs'
import './check-46.mjs'
import './check-47.mjs'
import './check-48.mjs'
import './check-service48.mjs'
import './check-49.mjs'
import './check-50.mjs'
import './check-51.mjs'
import './check-52.mjs'
import './check-53.mjs'
import './check-54.mjs'
import './check-55.mjs'
import './check-56.mjs'
import './check-58.mjs'
import './check-59.mjs'
import './check-60.mjs'
import './check-62.mjs'
import './check-63.mjs'
import './check-64.mjs'
import './check-66.mjs'
import './check-67.mjs'
import './check-68.mjs'
import './check-70.mjs'
import './check-71.mjs'
import './check-72.mjs'
import './check-73.mjs'
import './check-74.mjs'
import './check-75.mjs'
import './check-76.mjs'
import './check-77.mjs'
import './check-78.mjs'
import './check-79.mjs'
import './check-80.mjs'
import './check-81.mjs'
import './check-82.mjs'
import './check-83.mjs'
import './check-84.mjs'
import './check-85.mjs'
import './check-86.mjs'
import './check-87.mjs'
import './check-88.mjs'
import './check-89.mjs'
import './check-90.mjs'
import './check-91.mjs'
import './check-92.mjs'
import './check-93.mjs'
import './check-94.mjs'
import './check-95.mjs'
import './check-96.mjs'
import './check-97.mjs'
import './check-98.mjs'
import './check-99.mjs'
import './check-100.mjs'
import './check-101.mjs'
import './check-102.mjs'
import './check-103.mjs'
import './check-104.mjs'
import './check-105.mjs'
import './check-106.mjs'
import './check-107.mjs'
import './check-108.mjs'
import './check-109.mjs'
import './check-110.mjs'
import './check-113.mjs'
import './check-114.mjs'
import './check-115.mjs'
import './check-116.mjs'
import './check-117.mjs'
import './check-118.mjs'
import './check-119.mjs'
import './check-120.mjs'
import './check-121.mjs'
import './check-122.mjs'
import './check-123.mjs'
import './check-124.mjs'
import './check-125.mjs'
import './check-126.mjs'
import './check-128.mjs'
import './check-129.mjs'
import './check-130.mjs'
import './check-131.mjs'
import './check-132.mjs'
import './check-133.mjs'
import './check-134.mjs'
import './check-135.mjs'
import './check-136.mjs'
import './check-137.mjs'
import './check-138.mjs'
import './check-139.mjs'
import './check-140.mjs'
import './check-141.mjs'
import './check-142.mjs'
import './check-143.mjs'
import './check-144.mjs'
import './check-145.mjs'
import './check-146.mjs'
import './check-147.mjs'
import './check-148.mjs'
import './check-149.mjs'
import './check-150.mjs'
import './check-151.mjs'
import './check-152.mjs'
import './check-153.mjs'
import './check-154.mjs'
import './check-155.mjs'
import './check-156.mjs'
import './check-157.mjs'
import './check-158.mjs'
import './check-159.mjs'
import './check-160.mjs'
import './check-161.mjs'
import './check-162.mjs'
import './check-163.mjs'
import './check-164.mjs'
import './check-165.mjs'
import './check-166.mjs'
import './check-167.mjs'
import './check-168.mjs'
import './check-169.mjs'
import './check-170.mjs'
import './check-171.mjs'
import './check-172.mjs'
import './check-173.mjs'
import './check-174.mjs'
import './check-175.mjs'
import './check-176.mjs'
import './check-177.mjs'
import './check-178.mjs'
import './check-179.mjs'
import './check-180.mjs'
import './check-181.mjs'
import './check-182.mjs'
import './check-183.mjs'
import './check-184.mjs'
import './check-185.mjs'
import './check-186.mjs'
import './check-187.mjs'
import './check-188.mjs'
import './check-189.mjs'
import './check-190.mjs'
import './check-191.mjs'
import './check-192.mjs'
import './check-193.mjs'
import './check-194.mjs'
import './check-195.mjs'
import './check-196.mjs'
import './check-197.mjs'
import './check-198.mjs'
import './check-199.mjs'
import './check-200.mjs'
import './check-201.mjs'
import './check-202.mjs'
import './check-203.mjs'
import './check-204.mjs'
import './check-205.mjs'
import './check-206.mjs'
import './check-207.mjs'
import './check-208.mjs'
import './check-209.mjs'
import './check-210.mjs'
import './check-211.mjs'
import './check-212.mjs'
import './check-213.mjs'
import './check-214.mjs'
import './check-215.mjs'
import './check-216.mjs'
import './check-217.mjs'
import './check-218.mjs'
import './check-219.mjs'
import './check-220.mjs'
import './check-221.mjs'
import './check-222.mjs'
import './check-223.mjs'
import './check-224.mjs'
import './check-225.mjs'
import './check-226.mjs'
import './check-227.mjs'
import './check-229.mjs'
import './check-231.mjs'
import './check-232.mjs'
import './register233.mjs'
import './check-233.mjs'
import './check-234.mjs'
import './check-235.mjs'
import './check-236.mjs'
import './check-237.mjs'
import './check-238.mjs'
import './check-239.mjs'
import './check-240.mjs'
import './check-241.mjs'
import './check-242.mjs'
import './check-243.mjs'
import './check-244.mjs'
import './check-245.mjs'
import './check-246.mjs'
import './check-247.mjs'
import './check-248.mjs'
import './check-249.mjs'
import './check-250.mjs'
import './check-251.mjs'
import './check-252.mjs'
import './check-253.mjs'
import './check-254.mjs'
import './check-255.mjs'
import './check-256.mjs'
import './check-257.mjs'
import './check-258.mjs'
import './check-259.mjs'
import './check-260.mjs'
import './check-261.mjs'
import './check-262.mjs'
import './check-263.mjs'
import './check-264.mjs'
import './check-265.mjs'
import './check-266.mjs'
import './check-267.mjs'
import './check-268.mjs'
import './check-269.mjs'
import './check-270.mjs'
import './check-271.mjs'
import './check-272.mjs'
import './check-273.mjs'
import './check-274.mjs'
import './check-274-roof.mjs'
import './check-274c.mjs'
import './check-275.mjs'
import './check-275-medical.mjs'
import './check-276.mjs'
import './check-277.mjs'
import './check-278.mjs'
import './check-279.mjs'
import './check-280.mjs'
import './check-281.mjs'
import './check-282.mjs'
import './check-283.mjs'
import './check-284.mjs'
import './check-285.mjs'
import './check-286.mjs'
import './check-287.mjs'
import './check-288.mjs'
import './check-289.mjs'
import './check-290.mjs'
import './check-291.mjs'
import './check-292.mjs'
import './check-293.mjs'
import './check-294.mjs'
import './check-295.mjs'
import './check-297.mjs'
import './check-298.mjs'
import './check-299.mjs'
import './check-300.mjs'
import './check-301.mjs'
import './check-302.mjs'
import './check-303.mjs'
import './check-304.mjs'
import './check-305.mjs'
import './check-306.mjs'
import './check-307.mjs'
import './check-308.mjs'
import './check-309.mjs'
import './check-310.mjs'
import './check-311.mjs'
import './check-314.mjs'
import './check-315.mjs'
import './check-316.mjs'
import './check-317.mjs'
import './check-318.mjs'
import './check-319.mjs'
import './check-320.mjs'
import './check-321.mjs'
import './check-322.mjs'
import './check-324.mjs'
import './check-325.mjs'
import './check-326.mjs'
import './check-327.mjs'
import './check-328.mjs'
import './check-329.mjs'
import './check-330.mjs'
import './check-283-register.mjs'
import './check-returns277.mjs'

import './door-check54.mjs'
import './check-forward40.mjs'
import './check-routes.mjs'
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
 const stop=13.75+6*.3048+.48+.26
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
for(const [x,y] of [[-.57,28],[-.57,26],[-.47,23.65],[-.47,19],[0,19],[.5,19],[.5,16.42],[5.25,16.42],[5.25,13],[8.9,6.45],[10.42,5],[10.42,3],[p.stair_offset,3],[p.stair_offset,-6]]){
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
   assert(files.includes('shell.glb')&&files.includes('stern.glb'))
   if(hosted){
     for(const region of ['bridge','amidships','after']){
       assert(files.includes(region+'-deck-main.glb'))
       assert(!files.includes(region+'.glb'))
     }
     assert(files.some(name=>name.endsWith('-deck-lower.glb')))
   }else assert(files.includes('amidships.glb'))
   assert(files.filter(f=>f==='bow.glb').length>=2)
   assert(!files.slice(0,2).includes('stern.glb'))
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
