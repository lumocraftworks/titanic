// Cold-cache walks in the actual WebGL explorer. No screenshot or feedback upload.
import assert from 'node:assert/strict'
import {brotliDecompressSync} from 'node:zlib'
import {chromium} from 'playwright'

const args=process.argv.slice(2)
const url=new URL(args.find(a=>!a.startsWith('--'))||'http://127.0.0.1:4176/')
const aft=args.includes('--aft'),compact=args.includes('--compact')
const bridge=args.includes('--bridge')
const mid=args.includes('--amidships')
const saloon=args.includes('--saloon'),cabin=args.includes('--cabins')
const branch=args.includes('--branch')
const lower=args.includes('--lower'),fire=args.includes('--fire')
const port521=args.includes('--port521')
const reserve521=port521||args.includes('--reserve521')
const grateP=args.includes('--grate528p'),grateS=args.includes('--grate528s')
const controls532=args.includes('--controls532'),pocket535=args.includes('--pocket535')
const en543=args.includes('--en543')||args.includes('--en544')
const vent546=args.includes('--vent546')
const ens550=args.includes('--ens550')
const eo545=args.includes('--eo545')
const machineryRoute=ens550||eo545||vent546||en543||grateP||grateS||controls532||pocket535
const parcel530=args.includes('--parcel530')
const bag529=args.includes('--bag529'),mail530=parcel530||args.includes('--mail530')
const low520=args.includes('--low520')
const cold519=args.includes('--cold519'),cross519=!cold519&&args.includes('--cross519'),store519=cross519||cold519
const mail518=args.includes('--mail518')
const provision=args.includes('--provision516')
const portL=args.includes('--port512'),gateL=portL||args.includes('--stbd512')
const boardFore=args.includes('--board514'),board=boardFore||args.includes('--board510'),portJ=args.includes('--port508'),gateJ=portJ||args.includes('--gate508')
const gateM=args.includes('--gate504'),turnM=args.includes('--turn504'),engine=args.includes('--engine507')
const gateN=args.includes('--gate500'),windowE=args.includes('--light501'),grille=args.includes('--grille502')
const forwardFire=args.includes('--fires499'),portCell=args.includes('--door496'),c45=args.includes('--door498')
const machinery=engine||forwardFire||args.includes('--machinery')
const watches=args.includes('--watches')
const third=args.includes('--third-watch')
const fore=args.includes('--foredeck'),hands=args.includes('--hands')
const stern=args.includes('--stern'),seamen=args.includes('--seamen')
const gate=args.includes('--gate488'),grip=args.includes('--grip490'),sideLight=args.includes('--light489')
const linen=args.includes('--linen'),stairCabin=args.includes('--stair-cabin')
const court=args.includes('--court'),spur=args.includes('--spur')
const core=args.includes('--core'),gCross=core||args.includes('--g-crossing'),crossing=gCross||args.includes('--crossing')
const inner=args.includes('--inner492'),press=args.includes('--press494')
const level=ens550||eo545?'E':vent546?'W':en543?'E':grateP||grateS?'L':controls532?'EP':pocket535?'Pipe':parcel530?'Mail':bag529?'g':mail530?'Baggage':reserve521?'Pipe':low520||store519?'AftStore':gateL?'E':mail518?'g':provision?'i':board?'B':gateJ?'m':gateM||turnM?'l':gateN?'l':windowE?'E':grille?'C':portCell?'f':c45?'C':inner?'f':press?'C':grip?'d':gate||sideLight?'f':linen?'C':stairCabin||court||spur||gCross?'g':crossing?'f':stern?'h':fore?'W':hands?'g':third?'f':fire||machinery?'ER':saloon?'d':cabin?'C':bridge||mid?'B':aft?'l':'E'
url.searchParams.set('start',ens550?'ENS550':eo545?'EO551':vent546?'GRATE546':en543?'EN544':grateP?'GRATE528P':grateS?'GRATE528S':controls532?'CONTROLS72':pocket535?'COAL':parcel530?'PARCEL530':bag529?'BAG529':mail530?'MAIL530':port521?'PORT521':reserve521?'COAL521':low520?'NSTORE520':cold519?'COLD519':cross519?'CROSS519':portL?'EPORT512':gateL?'ESTBD512':mail518?'MAIL518':provision?'PROVISION516':boardFore?'BOARD514':board?'BOARD510':portJ?'FPORT508':gateJ?'FGALLEY':gateM?'FM504':turnM?'FTURN504':gateN?'NPORT500':windowE?'EPORT501':grille?'GRILLE502':portCell?'FD496':c45?'DOOR498':inner?'FINNER492':press?'PRESS494':gate?'CPORT488':grip?'DGRIP490':sideLight?'FSPUR489':linen?'LINEN486':stairCabin?'GCAB484':spur?'GHATCH480':court?'GCLEAR478':core?'GCORE472':gCross?'GCROSS468':crossing?'FCROSS464':stern?'FSTERN':seamen?'ESEAMEN460':fore?'3':hands?'GWATCH456':third?'FWATCH452':watches?'EWATCH448':branch?'EBRANCH413':lower?'LANE426':fire?'BOILER3':saloon?'SALOON418':cabin?'CPORT':mid?'BMID':bridge?'BGRAND':aft?'FROOMS':'GRANDE')
const fault=args.includes('--fault'),fineFault=args.includes('--fine-fault')
if(fineFault)assert(stern&&!fault,'Use --stern with --fine-fault')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 if(args.includes('--coal593')){
   const {bunker593}=await import('./browser-593.mjs')
   await bunker593(browser,url,args)
 }else for(const [start,owner,threshold] of engine?[['TUR','after',143.2],['DYNAMO','after',161.21]]:machinery?[
   ['BOILER6','bridge',29.1],['BOILER5','bridge',43.5],...forwardFire?[]:[['BOILER3','amidships',78.4],['TUR','after',143.2]]
 ]:[[null]])for(const speed of args.includes('--quick')?[6]:[6,1]){
   if(start)url.searchParams.set('start',start)
   const page=await browser.newPage({viewport:compact?{width:390,height:760}:{width:900,height:600},hasTouch:compact,permissions:['clipboard-read','clipboard-write']})
   page.setDefaultTimeout(180000)
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   page.on('response',r=>{if(/\.glb(\.br)?$/.test(r.url())&&r.status()>=400&&r.status()!==503)errors.push([r.status(),r.url()])})
   let injected=false,restored=false
   if(fineFault){
     // Exercise real .br responses even on Chromium versions without a
     // native Brotli stream. Only this fault-injection profile gets a shim.
     await page.exposeFunction('testDecodeBr',b64=>brotliDecompressSync(Buffer.from(b64,'base64')).toString('base64'))
     await page.addInitScript(()=>{
       const Native=DecompressionStream
       try{new Native('brotli');return}catch{}
       window.DecompressionStream=class {
         constructor(format){
           if(format!=='brotli')return new Native(format)
           const chunks=[]
           return new TransformStream({
             transform(bytes){chunks.push(bytes)},
             async flush(controller){
               const bytes=new Uint8Array(await new Blob(chunks).arrayBuffer())
               controller.enqueue(Uint8Array.fromBase64(await window.testDecodeBr(bytes.toBase64())))
             }
           })
         }
       }
     })
     await page.route('**/fine-stern.glb.br',r=>{
       injected=true
       return r.fulfill({status:503,body:'Simulated missing optional sidecar'})
     })
     page.on('response',r=>{if(r.url().endsWith('/fine-stern.glb')&&r.ok())restored=true})
   }
   if(fault)await page.route(/\/bridge(-deck-main)?\.glb(\.br)?$/,r=>{
     if(injected)return r.continue()
     if(!r.request().url().endsWith('.br'))injected=true
     return r.fulfill({status:503,body:'Simulated unavailable section'})
   })
   await page.goto(url.href)
   await page.locator('#notice').waitFor({state:'hidden'})
   await page.keyboard.press('p')
   if((bridge||mid||watches||third||fore||hands||stern||seamen||crossing||court||spur||linen||stairCabin||inner||press||gate||grip||sideLight||forwardFire||portCell||c45||gateN||windowE||grille||gateM||turnM||engine||gateL||gateJ||board||provision||mail518||store519||low520||reserve521||bag529||mail530||machineryRoute)&&compact)await page.keyboard.press('Space')
   if(speed===1)await page.click('#speed')
   const stats=page.locator('#stats')
   await page.waitForFunction(v=>JSON.parse(document.getElementById('stats').dataset.stream||'{}').speed===v,speed)
   // Observe every status update, including single-frame loading guards.
   await stats.evaluate(el=>{
     const frames=[]
     function sample(){
       const s=JSON.parse(el.dataset.stream)
       frames.push({bays:s.required.filter(n=>n.includes('-fit-')),x:s.point.x,station:s.point.station,eye:s.point.eye,level:s.point.level,ready:s.ready,
         blocked:!document.getElementById('notice').hidden,missing:s.missing,
         uncovered:s.required.filter(n=>!s.loaded.includes(n)),pending:s.pending.length,
         geometries:s.geometryCount,textures:s.textureCount,lost:s.contextLost,wait:s.waitMs})
     }
     sample()
     new MutationObserver(sample).observe(el,{attributes:true,attributeFilter:['data-stream']})
     el.walkFrames=frames
   })
   // GRANDE looks starboard. Strafe along Scotland Road through the
   // bridge/amidships boundary at 65 m, then return in the opposite direction.
   // The F Deck aisle traverses three furniture boundaries in both directions.
   // Open the two real port baize doors on approach. Holding forward at
   // either closed leaf correctly stops the walker short of the boundary.
   if(ens550||eo545||en543||pocket535||mail530||reserve521||low520||store519||third||hands||seamen||court||linen||stairCabin||inner||press||gate||grip||portCell||c45||gateN||grille||gateM||gateL||gateJ||board){
     const label=eo545?'O bulkhead':(en543||ens550)?'N bulkhead':pocket535?'Bunker 6 starboard':mail530?'No 3 baggage to mail room':reserve521?'No 3 reserve coal · '+(port521?'port':'starboard'):low520?'Orlop · N bulkhead':cold519?'Orlop · Refrigerated store':cross519?'Orlop · Starboard provision vestibule':boardFore?'Forward Grand · boarding lobby':board?'Boarding lobby':gateL?'L bulkhead':gateJ?'J bulkhead':gateM?'M bulkhead':gateN?'N bulkhead':grille?'C-80':portCell?'F Deck · Forward compartment beside D':c45?'C-45':inner?'F Deck · Third-class cabin beside casing':press?'Starboard wardrobe 57 fore':gate?'C bulkhead':grip?'D-42':linen?'Starboard linen press':stairCabin?'G Deck · Third-class cabin beside stair':court?'G Deck · Third-class room by court':seamen?'E Deck · Seamen’s quarters':hands?'G Deck · Leading firemen':'F Deck · Firemen’s third watch'
     const button=page.locator('#doorAction')
     await button.filter({hasText:'Open · '+label}).click({timeout:20000})
     await button.filter({hasText:'Close · '+label}).waitFor({timeout:15000})
   }
   const route=ens550?[['w',179.2],['s',174.96]]:eo545?[['w',196.45],['s',191.94]]:vent546?[['d',4.96],['a',1.25]]:en543?[['w',177.84],['s',174.96]]:grateP?[['d',-12.60],['a',-14.85]]:
     grateS?[['a',-12.60],['d',-14.85]]:
     controls532?[['w',-1.62],['s',-.56]]:
     pocket535?[['w',4.42],['s',.70]]:
     parcel530?[['w',-1.58],['s',1.58]]:bag529?[['w',-4.16],['s',-6.91]]:mail530?[['w',1.58],['s',-1.58]]:reserve521?[['w',20.91],['s',23.48]]:low520?[['w',179.12],['s',176.82]]:cold519?[['w',175.8],['s',173.36]]:cross519?[['w',5.26],['s',2.43]]:gateL?[['w',142.4],['s',139.3]]:mail518?[['w',15.02],['s',18.78]]:provision?[['w',162.25],['s',159.23]]:board?[['w',-7.12],['s',-9.00]]:gateJ?[['w',110.03],['s',109.15]]:gateM?[['w',157.49],['s',159.08]]:turnM?[['w',5.86],['s',-3.45]]:gateN?[['w',178.51],['s',176.72]]:windowE?[['w',11.90],['s',10.70]]:grille?[['w',-9.30],['s',-7.94]]:portCell?[['w',-7.03],['s',-5.68]]:c45?[['w',4.05],['s',5.54]]:inner?[['w',29.23],['s',28.21]]:press?[['w',73.57],['s',72.85]]:gate?[['w',7.55],['s',5.95]]:grip?[['w',-4.48],['s',-5.99]]:sideLight?[['w',-10.53],['s',-7.35]]:linen?[['w',6.42],['s',7.52]]:stairCabin?[['w',-2.24],['s',-.51]]:spur?[['w',8.05],['s',5.75]]:court?[['w',15.8],['s',14.30]]:core?[['w',-4.20],['s',3.78]]:crossing?[['w',-4.15],['s',4.10]]:stern?[['w',196],['s',202]]:seamen?[['w',-3.8],['s',-4.9]]:fore?[['w',4.75],['s',-2.7]]:third||hands?[['w',-16.85],['s',-11.35]]:watches?[['w',-15],['s',-11.7]]:machinery?[['w',threshold]]:branch?[['d',46],['a',19.95]]:lower?[['w',175],['s',151]]:fire?[['w',79.38],['s',77.75]]:saloon?[['w',98],['s',77]]:cabin?[['w',73],['s',60]]:mid?[['a',76],['d',117],['a',89]]:bridge?[['s',26],['w',48.6,'Baize door · port'],['w',62.6,'Forward baize door · port'],['w',67],['s',46]]:aft?[['w',175],['s',160]]:[['d',68],['a',61]]
   for(const [key,end,door] of route){
     if(bridge||mid)console.log('B Deck',key,end,door||'')
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(([sign,s,axis])=>{
         const frame=document.getElementById('stats').walkFrames.at(-1)
         return frame.ready&&sign*(frame[axis]-s)>=0
       },[(['w','d'].includes(key)?1:-1)*(watches||third||hands||stern||crossing||linen||stairCabin||sideLight||portCell||c45||grille||gateM||mail518||reserve521||parcel530||grateS||controls532?-1:1),end,crossing||spur||linen||grip||sideLight||portCell||c45||windowE||grille||turnM||board||cross519||bag529||mail530||controls532||pocket535?'x':'station'])
     }finally{await page.keyboard.up(key)}
     if(door){
       const button=page.locator('#doorAction')
       await button.filter({hasText:'Open · '+door}).click()
       await button.filter({hasText:'Close · '+door}).waitFor()
     }
   }
   await page.waitForFunction(()=>{
     const s=JSON.parse(document.getElementById('stats').dataset.stream)
     return s.ready&&!s.pending.length&&s.requested.every(n=>s.loaded.includes(n))
   })
   const frames=await stats.evaluate(el=>el.walkFrames)
   const state=JSON.parse(await stats.getAttribute('data-stream'))
   if(gate){
     const low=frames.filter(f=>f.ready&&Math.abs(f.station-6.6316)<.4)
     assert(low.length&&low.every(f=>f.eye<=1.51),JSON.stringify(low))
     assert(frames.some(f=>f.ready&&f.station>=7.55&&f.eye>1.60))
     assert(state.point.station<=5.95&&state.point.eye>1.60)
     console.log('C bulkhead',compact?'compact':'desktop',frames.length,'samples, lowest eye',Math.min(...low.map(f=>f.eye)))
   }
   if(gateM||turnM||gateN){
     const file='after-deck-engine'
     assert(!state.loaded.includes(file),state.loaded)
     assert(!await page.evaluate(n=>performance.getEntriesByType('resource').some(e=>e.name.includes('/'+n+'.glb')),file))
     if(gateM)assert(frames.some(f=>f.ready&&f.station<=route[0][1])&&state.point.station>=route[1][1])
     if(turnM)assert(frames.some(f=>f.ready&&f.x>=route[0][1])&&state.point.x<=route[1][1])
     console.log(gateM?'M door':turnM?'M passage':'N door',compact?'compact':'desktop','no engine request')
   }
   if(ens550){
     assert(frames.some(f=>f.ready&&f.station>=179.2))
     assert(state.point.station<=174.96)
     assert(frames.filter(f=>f.ready).every(f=>Math.abs(f.x-3.74)<.025))
   }
   if(eo545){
     assert(frames.some(f=>f.ready&&f.station>=196.45))
     assert(state.point.station<=191.94)
     assert(frames.filter(f=>f.ready).every(f=>Math.abs(f.x+3.429)<.025))
   }
   if(vent546){
     assert(frames.some(f=>f.ready&&f.station>=4.96))
     assert(state.point.station<=1.25)
     assert(frames.filter(f=>f.ready).every(f=>Math.abs(f.x+3.44)<.025))
   }
   if(en543){
     assert(frames.some(f=>f.ready&&f.station>=177.84))
     assert(state.point.station<=174.96)
     assert(frames.filter(f=>f.ready).every(f=>Math.abs(f.x+3.70)<.025))
     console.log('E port through N and back',compact?'compact':'desktop')
   }
   if(grateP||grateS){
     assert(frames.some(f=>f.ready&&f.station>=-12.60))
     assert(state.point.station<=-14.85)
     assert(frames.every(f=>f.x*(grateP?-1:1)>2))
   }
   if(controls532){
     assert(frames.some(f=>f.ready&&f.x<=-1.62))
     assert(state.point.x>=-.56)
   }
   if(pocket535){
     assert(frames.some(f=>f.ready&&f.x>=4.42))
     assert(state.point.x<=.70)
   }
   if(bag529){
     assert(frames.some(f=>f.ready&&f.level==='Baggage'&&f.x>=-4.16))
     assert(frames.some(f=>f.ready&&typeof f.level==='number'&&f.x> -6.69&&f.x< -4.72))
     assert(state.point.level==='g'&&state.point.x<=-6.91)
   }
   if(parcel530){
     assert(frames.some(f=>f.ready&&f.level==='Baggage'&&f.x<=-1.58))
     assert(state.point.level==='Mail'&&state.point.x>=1.58)
   }else if(mail530){
     assert(frames.some(f=>f.ready&&f.level==='Mail'&&f.x>=1.58))
     assert(state.point.level==='Baggage'&&state.point.x<=-1.58)
   }
   if(reserve521){
     assert(frames.some(f=>f.ready&&f.level==='Cargo'&&f.station<=20.91))
     assert(state.point.station>=23.48&&state.point.level==='Pipe')
     console.log('Reserve coal',port521?'port':'starboard',compact?'compact':'desktop',frames.length,'samples')
   }
   if(low520){
     const low=frames.filter(f=>f.ready&&f.station>177.44&&f.station<178.26)
     assert(low.length&&low.every(f=>f.eye<=1.34)&&frames.some(f=>f.ready&&f.station>=179.12)&&state.point.station<=176.82)
     console.log('N refrigerator slide',compact?'compact':'desktop',low.length,'under lintel')
   }
   if(store519){
     const axis=cross519?'x':'station'
     assert(frames.some(f=>f.ready&&f[axis]>=route[0][1])&&state.point[axis]<=route[1][1])
     console.log(cross519?'Provision vestibule':'Cold store',compact?'compact':'desktop',frames.length,'samples')
   }
   if(mail518){
     assert(frames.some(f=>f.ready&&f.level==='Mail'&&f.station<=15.02))
     assert(frames.some(f=>f.ready&&typeof f.level==='number'&&f.station>15.90&&f.station<18.34))
     assert(state.point.level==='g'&&state.point.station>=18.78)
     console.log('Mail hold stair',compact?'compact':'desktop',frames.length,'samples')
   }
   if(provision){
     assert(frames.some(f=>f.ready&&f.level==='AftStore'&&f.station>=162.25))
     assert(frames.some(f=>f.ready&&typeof f.level==='number'&&f.station>159.51&&f.station<161.81))
     assert(state.point.level==='i'&&state.point.station<=159.23)
     assert.deepEqual(state.failures,[])
     console.log('Port provisions stair',compact?'compact':'desktop',frames.length,'samples')
   }
   if(inner||press||gateN||gateL||gateJ){
     assert(frames.some(f=>f.ready&&f.station>=route[0][1])&&state.point.station<=route[1][1])
     console.log(gateL?'L bulkhead':gateJ?'J bulkhead':gateN?'N bulkhead':inner?'F inboard':'C wardrobe',compact?'compact':'desktop',frames.length,'samples')
   }
   if(grip||sideLight||portCell||c45||windowE||grille||board){
     const sign=grip||windowE||board?1:-1
     assert(frames.some(f=>f.ready&&sign*(f.x-route[0][1])>=0)&&sign*(state.point.x-route[1][1])<=0)
     console.log(board?'Boarding lobby':windowE?'E starboard':grille?'C-80':portCell?'F compartment':c45?'C-45':grip?'D-42':'F branch',compact?'compact':'desktop',frames.length,'samples')
   }
   if(linen||stairCabin){
     const axis=linen?'x':'station'
     assert(frames.some(f=>f.ready&&f[axis]<=route[0][1])&&state.point[axis]>=route[1][1])
     console.log(linen?'C Deck linen press':'G Deck cabin beside stair',compact?'compact':'desktop',frames.length,'samples')
   }
   if(args.includes('--split-detail')){
     const parent=bridge?'bridge':'after'
     assert(bridge||aft)
     for(const side of ['low','high'])assert(state.loaded.includes('fine-'+parent+'-'+side),state.loaded)
     assert(!state.loaded.includes('fine-'+parent))
   }
   if(spur){
     assert(frames.some(f=>f.ready&&f.x>=8.05)&&state.point.x<=5.75)
     assert(frames.every(f=>Math.abs(f.station-3.335)<.02))
     console.log('Starboard hatch branch',compact?'compact':'desktop',frames.length,'samples')
   }
   if(court){
     assert(frames.some(f=>f.ready&&f.station>=15.8)&&state.point.station<=14.30)
     console.log('Port court door',compact?'compact':'desktop',frames.length,'samples')
   }
   if(crossing){
     assert(frames.some(f=>f.ready&&f.x<=(core?-4.20:-4.15))&&state.point.x>=(core?3.78:4.10))
     assert(frames.every(f=>Math.abs(f.station+(core?5.53:gCross?.33:.30))<.02))
     console.log(level,core?'Central passage':'No. 2 hatch crossing',compact?'compact':'desktop',frames.length,'samples')
   }
   if(stern){
     assert(frames.some(f=>f.ready&&f.station<=196)&&state.point.station>=202)
     for(const pack of ['stern-deck-main','stern-deck-lower'])assert(state.loaded.includes(pack),state.loaded)
     console.log('Stern alley',compact?'compact':'desktop',frames.length,'samples')
   }
   if(seamen){
     assert(frames.some(f=>f.ready&&f.station>=-3.8)&&state.point.station<=-4.9)
     console.log('Seamen’s entrance',compact?'compact':'desktop',frames.length,'samples')
   }
   if(fore){
     assert(frames.some(f=>f.ready&&f.station>=4.75)&&state.point.station<=-2.7)
     for(const file of ['bow','well'])assert(state.loaded.includes(file),state.loaded)
     console.log('Forecastle to well and back',compact?'compact':'desktop',frames.length,'samples')
   }
   if(third||hands){
     assert(frames.some(f=>f.ready&&f.station<=-16.85))
     assert(state.point.station>=-11.35)
     console.log(hands?'Leading firemen':'Third watch',compact?'compact':'desktop',frames.length,'samples')
   }
   if(watches){
     assert(frames.some(f=>f.ready&&f.station<=-15))
     assert(state.point.station>=-11.7)
     console.log('Trimmers’ port approach',compact?'compact':'desktop',frames.length,'samples')
   }
   if(branch){
     // The new E-5 to E-8 branch replaces the last generic fit in bay 2.
     assert(frames.some(f=>f.ready&&f.station>=44.55))
     const requested=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname.split('/').pop().split('.glb')[0]))
     assert(requested.includes('bridge-deck-lower')&&!requested.includes('bridge-deck-fit-e2'))
     console.log('E branches',compact?'compact':'desktop',frames.length,'samples')
   }
   if(machinery){
     const pack=owner+'-deck-hold'
     if(owner==='after')assert(state.loaded.includes('after-deck-engine'),start)
     if(owner==='bridge'){
       const firing=owner+'-deck-fit-fire'+(start==='BOILER6'?3:5)
       assert(frames.every(f=>f.bays.includes(firing)),start)
       assert(state.loaded.includes(firing),firing)
     }
     assert(state.loaded.includes(pack),[start,state.loaded])
     assert(await page.evaluate(n=>performance.getEntriesByType('resource').some(e=>e.name.includes('/'+n+'.glb')),pack),pack)
     console.log(start,compact?'compact':'desktop',pack,state.point.station)
   }
   if(lower||fire){
     const names=lower?['after-deck-lower',...[15,16,17,18,19].map(i=>'after-deck-fit-e'+i)]:
       ['amidships-deck-fit-fire8','amidships-deck-fit-fire9']
     const requested=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname.split('/').pop().split('.glb')[0]))
     for(const name of names)assert(requested.includes(name),name)
     console.log(level,compact?'compact':'desktop',names.length,'lower files checked')
   }
   if(saloon||cabin){
     for(const name of saloon?['amidships-deck-service']:['bridge-deck-cabins','amidships-deck-cabins'])
       assert(await page.evaluate(n=>performance.getEntriesByType('resource').some(e=>e.name.includes('/'+n+'.glb')),name),name)
   }
   const peak=k=>Math.max(...frames.map(f=>f[k]))
   console.log(JSON.stringify({build:await page.locator('meta[name=build]').getAttribute('content'),speed,
     frames:frames.length,peakGeometries:peak('geometries'),peakTextures:peak('textures'),
     peakPending:peak('pending'),longestWaitMs:peak('wait'),processedBytes:state.processedBytes,
     totalWaitMs:state.totalWaitMs,evictions:state.unloaded,failures:state.failures}))
   for(const f of frames){
     const onStair=mail530&&f.level===(parcel530?'Baggage':'Mail')||bag529&&(f.level==='Baggage'||(typeof f.level==='number'&&f.x>=-6.69&&f.x<=-4.72))||reserve521&&f.level==='Cargo'||mail518&&(f.level==='Mail'||(typeof f.level==='number'&&f.station>=15.90&&f.station<=18.34))||provision&&(f.level==='AftStore'||(typeof f.level==='number'&&f.station>=159.51&&f.station<=161.81))
     assert(!f.lost&&(f.level===level||onStair)&&f.pending<=2,JSON.stringify(f))
     assert.deepEqual(f.missing,f.uncovered)
     assert.equal(f.ready,!f.blocked)
     if(f.ready)assert.equal(f.uncovered.length,0)
   }
   if(aft||bridge||mid){
     const groups=new Set(frames.flatMap(f=>f.bays))
     // Beyond the last fitting's 9 m reach the passage into amidships
     // deliberately has no required bridge furniture.
     assert(groups.size>=3&&frames.every(f=>(f.bays.length>0||bridge&&f.station>=64.5)&&f.bays.length<15),[...groups])
     assert(new Set(frames.map(f=>f.bays.join())).size>=2)
     if(bridge){
       // The four independently loaded wardrobe files span the B passage.
       const files=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname.split('/').pop().split('.glb')[0]))
       for(const bay of [4,5,6,8])assert(files.includes('room-bridge-392-'+bay),'wardrobe bay '+bay)
       assert.equal([...groups].filter(n=>n.startsWith('bridge-deck-fit-b')).length,9)
       assert(groups.has('amidships-deck-fit-b13'))
     }
     if(mid)assert(groups.size===12&&[...groups].every(n=>/^amidships-deck-fit-b[0-9]+$/.test(n)),[...groups])
     console.log(level,'bay transitions',compact?'compact':'desktop',groups.size)
   }
   assert(peak('geometries')>0&&peak('textures')>0)
   assert.deepEqual(errors,[])
   if(fault)assert(injected&&state.failures.some(f=>f.name.startsWith('bridge')))
   else if(fineFault){
     assert(injected&&restored&&state.loaded.includes('fine-stern'),JSON.stringify({injected,restored,loaded:state.loaded}))
     assert.deepEqual(state.failures.map(f=>[f.name,f.stage,f.status]),[['fine-stern','brotli',503]])
   }else assert.deepEqual(state.failures,[])
   await page.click('#views')
   await page.click('#copyStream')
   await page.getByText('Report copied',{exact:true}).waitFor()
   const report=JSON.parse(await page.evaluate(()=>navigator.clipboard.readText()))
   assert(report.build&&report.streaming.loaded.includes('shell')&&report.streaming.point.level===level)
   assert.equal(report.streaming.speed,speed)
   await page.close()
 }
}finally{await browser.close()}
