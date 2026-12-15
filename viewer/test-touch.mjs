import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(process.argv[2]||pathToFileURL('dist/form/Exterior.html').href)
 const el=s=>page.locator('#'+s)
 const ready=()=>el('notice').waitFor({state:'hidden'})
 await ready()
 const session=await page.context().newCDPSession(page)
 const touch=(type,...touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints})
 const choose=async name=>{
   await el('views').tap()
   await page.getByRole('button',{name}).tap()
   await ready()
 }
 assert.equal(await el('speed').innerText(),'Speed 6×')
 for(const speed of [1,3,6]){
   await el('speed').tap()
   assert.equal(await el('speed').innerText(),'Speed '+speed+'×')
 }
 for(const [start,goal] of [[/Restaurant · café screen/,'B Deck · Café Parisien'],[/Restaurant · pantry/,'B Deck · restaurant kitchen'],[/After Grand · restaurant approach/,'B Deck · À la carte restaurant']]){
   await choose(start)
   const pad=await el('pad').boundingBox()
   const point={id:1,x:pad.x+pad.width/2,y:pad.y+pad.height/2}
   await touch('touchStart',point)
   await touch('touchMove',{...point,y:point.y+(goal.endsWith('kitchen')?44:-44)})
   await page.locator('#zone',{hasText:goal}).waitFor({timeout:40000})
   await touch('touchEnd')
   console.log('Reached',goal)
 }
 if(!process.env.B_ONLY){
 await choose(/Starboard stairs/)
 const pad=await el('pad').boundingBox()
 const point={id:1,x:pad.x+pad.width/2,y:pad.y+pad.height/2}
 await touch('touchStart',point)
 const forward={...point,y:point.y-44}
 await touch('touchMove',forward)
 await touch('touchStart',forward,{id:2,x:280,y:360})
 await touch('touchMove',forward,{id:2,x:280,y:410})
 await page.locator('#zone',{hasText:'Forward well'}).waitFor({timeout:25000})
 await touch('touchEnd')
 console.log('Walked down starboard stairs')
 await page.setViewportSize({width:844,height:390})
 await choose(/Officers’ roof ladder/)
 await el('climb').tap()
 await page.locator('#zone',{hasText:'Officers’ roof'}).waitFor({timeout:16000})
 const roofPad=await el('pad').boundingBox()
 const roofStick={id:1,x:roofPad.x+roofPad.width/2,y:roofPad.y+roofPad.height/2}
 await touch('touchStart',roofStick)
 await touch('touchMove',{...roofStick,y:roofStick.y+44})
 await page.locator('#zone',{hasText:'Boat Deck'}).waitFor({timeout:16000})
 await touch('touchEnd')
 console.log('Returned from the officers’ roof')
 await choose(/Vertical crew ladder/)
 await el('climb').tap()
 await page.locator('#zone',{hasText:'Boat Deck'}).waitFor({timeout:16000})
 console.log('Climbed to Boat Deck')
 await el('overview').tap()
 assert.equal(await el('pad').isVisible(),false)
 assert.equal(await el('speed').isVisible(),false)
 assert(!await el('inspection').isVisible())
 const menu=await el('views').boundingBox()
 assert(menu.y+menu.height<195,"Keep the pinch area clear in landscape")
 await el('views').tap()
 await page.getByRole("button",{name:"Helm",exact:true}).tap()
 await ready()
 assert.equal(await el("inspection").getByText("Helm",{exact:true}).getAttribute("aria-pressed"),"true")
 await touch('touchStart',{id:1,x:300,y:205},{id:2,x:500,y:205})
 await touch('touchMove',{id:1,x:180,y:205},{id:2,x:620,y:205})
 await touch('touchEnd')
 await el('overview').tap()
 await el('pad').waitFor()
 await el('speed').tap()
 assert.equal(await el('speed').innerText(),'Speed 1×')
 await choose(/Wheelhouse · main helm/)
 await page.locator('#zone',{hasText:'Wheelhouse'}).waitFor({timeout:12000})
 await choose(/C Deck · covered promenade/)
 await page.locator('#zone',{hasText:'C Deck · covered promenade'}).waitFor({timeout:12000})
 await choose(/Forward well · down to D/)
 const rect=await el('pad').boundingBox()
 const thumb={id:1,x:rect.x+rect.width/2,y:rect.y+rect.height/2}
 await touch('touchStart',thumb)
 await touch('touchMove',{...thumb,y:thumb.y-44})
 await page.locator('#zone',{hasText:'D Deck · forward landing'}).waitFor({timeout:30000})
 await touch('touchEnd')
 console.log('Reached D Deck from the forward well')
 for(const [view,goal] of [
   [/Forward Grand · public rooms/,'A Deck · starboard gallery'],
   [/After Grand · smoking room approach/,'A Deck · smoking room'],
   [/Port verandah · revolving door/,'A Deck · smoking room'],
   [/Port · verandah entrance/,'A Deck · verandah café'],[/Bridge · starboard cab/,'Boat Deck · wing cab'],[/Wheelhouse · chart room/,'Chart room'],[/Working passage · crew ascent/,'Crew stair · D Deck'],[/E Deck · dining descent/,'F Deck · after dining'],[/Working passage · Grand door/,'Forward Grand · E Deck'],[/Forward Grand · D Deck lamps/,'Grand Staircase · half landing'],[/Forward Grand · A Deck/,'Grand Staircase · half landing'],[/Forward · F to G/,'G Deck · forward'],[/D Deck · under poop to E/,'E Deck · after landing'],[/starboard boarding entrance/,'B Deck · private promenade']]){
   await choose(view)
   await touch('touchStart',thumb)
   await touch('touchMove',{...thumb,y:thumb.y-44})
   await page.locator('#zone',{hasText:goal}).waitFor({timeout:40000})
   await touch('touchEnd')
   console.log('Reached',goal)
 }
 await choose(/Port promenade · chairs/)
 await page.locator('#zone',{hasText:'A Deck promenade'}).waitFor({timeout:12000})
 }
 assert.deepEqual(errors,[])
 console.log('Touch controls passed')
}finally{await browser.close()}
