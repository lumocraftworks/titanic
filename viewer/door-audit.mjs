// Audit the exported assemblies by purpose. A working hinge alone proves no route.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {q,nav,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(sys.blocks)
const levels={lamp:'L',officer:'T',gym:'T',room:'C',suite:'B'}
// The four earlier suites were built with individual furniture in cabins26.py.
const pilotFurniture=new Set(['C076','C077','C078','C079','C080','C081','C083','C084'])
const lamp=atlas.spaces.find(o=>o.id==='C006')
const rows=sys.leaves.map(d=>{
 const level=d.level||levels[d.kind]
 const closed=level&&!clear(d.x,-d.s,level)
 const deck=['Pipe','ER'].includes(level)?'Hold':d.family==='LowerLeaf'?d.label[0]:level==='Racquet'?'G':level==='Bath'?'F':level==='T'?'Boat':['U','V','d','j'].includes(level)?'D':level==='L'?'C':level
 const gate=d.gate593?atlas.links.find(o=>o.id===d.gate593):d.gate586?atlas.links.find(o=>o.id===d.gate586):d.gate583?atlas.links.find(o=>o.id===d.gate583):d.gate579?atlas.links.find(o=>o.id===d.gate579):d.gate578?atlas.links.find(o=>o.id===d.gate578):d.gate569?atlas.links.find(o=>o.id===d.gate569):d.gate565?atlas.links.find(o=>o.id===d.gate565):d.gate553?atlas.links.find(o=>o.id===d.gate553):d.gate551?atlas.links.find(o=>o.id===d.gate551):d.gate544?atlas.links.find(o=>o.id===d.gate544):d.gate530?atlas.links.find(o=>o.id===d.gate530):d.gate521?atlas.links.find(o=>o.id===d.gate521):d.gate520?atlas.links.find(o=>o.id===d.gate520):d.gate519?atlas.links.find(o=>o.name===d.label):d.gate512?atlas.links.find(o=>o.id===d.gate512):d.gate508?atlas.links.find(o=>o.id===d.gate508):d.gate504?atlas.links.find(o=>o.id===d.gate504):d.gate500?atlas.links.find(o=>o.id===d.gate500):d.gate488?atlas.links.find(o=>o.id===d.gate488):d.gate333?atlas.links.find(o=>o.id===d.gate333):d.gate327?atlas.links.find(o=>o.id===d.gate327):d.gate305?atlas.links.find(o=>o.id===d.gate305):d.gate287?atlas.links.find(o=>o.id===d.gate287):d.gate55?atlas.links.find(o=>o.id===d.gate55):d.family==='BunkerLeaf'?atlas.links.find(o=>o.kind==='door'&&o.name===d.label):deck&&atlas.links.find(o=>o.points.some(([k,s,x])=>k===deck&&Math.hypot(s-d.s,x-d.x)<(["LobbyLeaf","ThirdSide","GrandEntry","GrandLobby"].includes(d.family)?.47:.055)))
 if(d.landing634){
   // The atlas clips its shell markers to the promenade's reference box.
   const matches=atlas.links.filter(t=>t.kind==='shell'&&t.points.some(([k,s,x])=>k==='C'&&s===d.s&&x*d.x>0))
   assert.equal(matches.length,1)
   return {d,level,closed,gate:matches[0]}
 }
 return {d,level,closed,gate}
})
for(const d of sys.leaves)if(['leisure','public'].includes(d.kind)||levels[d.kind])sys.set(d,true)
sys.advance(1)
// Append the casing doors after the older families to preserve published numbers.
const casingDoors=new Set(nav.casing50.map(([name])=>'E Deck · '+name))
function edition({d,gate}){
 // Retain the six earlier assembly IDs and append only the new partitions.
 if(['A2','A3','B1','B3','C2'].includes(d.bay558))return 558
 if(d.gate530)return 530
 if(d.gate521)return 521
 if(d.gate520)return 520
 if(d.gate519)return 519
 if(d.gate553)return 553
 if(d.gate551)return 551
 if(d.gate544)return 544
 if(d.study===512)return 512
 if(d.study===508)return 508
 if(d.study===504)return 504
 if(d.study===500)return 500
 if(d.study===492)return 492
 if(d.study===488)return 488
 if(['X1796','X1797'].includes(gate?.id))return 458
 if(gate?.id==='X1791')return 452
 if(['X1792','X1793'].includes(gate?.id))return 454
 if(['X1788','X1789'].includes(gate?.id))return 450
 if(Number(gate?.id.slice(1))>=1775&&Number(gate?.id.slice(1))<=1782)return 436
 if(['Starboard bath 81','Starboard WC 81'].includes(d.label))return 419
 if(['Starboard bath 85','Starboard WC 85'].includes(d.label))return 411
 if(d.family==='LowerLeaf'&&/^E Deck · E-[1-4]$/.test(d.label))return 413
 if(d.label==="Starboard bath 91"||d.label==="Starboard WC 91")return 407
 if(d.label==="E Deck · Starboard gangway compartment")return 409
 // 432 was published before 431. Preserve its six assembly numbers.
 if(d.study===431)return 433
 if(d.study===349)return 349
 if([346,353,357,360,361,363,364,365,367,368,369,370,374,378,392,401,407,408,409,410,411,412,413,415,417,419,421,423,432,434].includes(d.study))return d.study
 if(d.study===331)return 331
 if(d.study===326)return 326
 if(d.study===316)return 316
 if(d.study===325)return 325
 if(d.study===289)return 289
 if(d.family==='MessLeaf')return 282
 if(d.label.startsWith('Forward strip'))return 284
 if(d.study===305)return 305
 if(d.study===287)return 287
 if(d.study===202)return 202
 if(d.paint200)return 200
 if(d.brine196)return 196
 if(d.registered174)return 174
 if(d.service170)return 171
 if(d.gate618)return 618
 if(d.gate613)return 613
 if(d.gate608)return 608
 if(d.gate593)return 593
 if(d.gate586)return 586
 if(d.gate583)return 583
 if(d.gate579)return 579
 if(d.gate578)return 578
 if(d.gate569)return 569
 if(d.gate565)return 565
 if(d.secondary)return d.level==='f'?170:158
 if(d.gate55)return 55
 if(d.entrance54)return 54
 if(nav.services52.some(([name])=>name===d.label))return 53
 if(d.family==='BunkerLeaf')return 52
 if(['Bulkhead N','Bulkhead O'].includes(d.label))return 51
 return casingDoors.has(d.label)?50:0
}
rows.sort((a,b)=>edition(a)-edition(b))
const table=[['assembly','family','label','starboard_m','station_m','elevation_m','link','spaces','status','basis']]
const counts={}
const branch413=new Set(['X1753','X1754','X1755','X1756','X1763','X1764','X1765','X1766',...Array.from({length:13},(_,i)=>'X'+(1770+i))])
const baths=new Set(['X525','X526','X527','X528','X529','X530','X574','X575','X576','X577','X578','X579','X580','X581','X563','X564','X1759','X1760','X569','X570','X586','X587','X1745','X1746','X1750','X1751'])
for(const {d,level,closed,gate} of rows){
 let status='Unresolved',basis='Exterior front, no confirmed destination'
 if(d.study===434){
   status='Partial'
   basis='Storage only, Olympic angle wardrobe comparison, depth and swing inferred'
 }else if(d.study===432){
   status='Partial'
   basis='Storage only, Olympic lot 470 mirror wardrobe and width, placement inferred'
 }else if([392,408,412,417,421].includes(d.study)){
   status='Partial'
   basis='Storage only, mirror door and width from Olympic sale lots 297/300, placement inferred'
 }else if(d.kind==='press'||d.family==='ChartLocker'){
   status='Complete'
   basis='Storage only, shelves behind paired panels'
 }else if(d.landing634){
   basis='C landing port, 14b and Plate IV forward hinges, after hinge disputed, no gangway'
 }else if(d.kind==='shell'||['BoardingDoor','GangwayDogs','B.Gangway'].includes(d.family)){
   basis='Hull closure, not a passenger walk'
 }else if(d.gate613||gate?.id==='X573'||gate?.id==='X819'){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x+t,-d.s,level))
   status=pass?'Partial':'Incorrect'
   basis=pass?(d.gate613?'Surgery door on exhibit 14b, shelf and swing fitted':gate.id==='X573'?
     'Plate IV alley opening · folded-back stop fitted · 14b unclear':'Infectious ward beside hospital stair, return and threshold fitted'):'Check medical threshold'
 }else if(['PantryLeaf','ServiceLeaf'].includes(d.family)){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x+t,-d.s,level))
   status=pass?'Partial':'Incorrect'
   basis=pass?'Service threshold clear, fit inferred':'Check service entrance'
 }else if(['WatchLeaf','EndLeaf'].includes(d.family)){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x,-d.s+t,level))
   status=pass?'Partial':'Incorrect'
   const group=d.family==='WatchLeaf'?'Watch':'Machinery'
   basis=pass?group+' threshold clear, fit inferred':'Check '+group.toLowerCase()+' entrance'
   if(pass&&gate?.id==='X1482')basis='Comparative C starboard, exhibit 14b port. Door side disputed, clear of fitted enclosure.'
 }else if(d.family==='CrewLeaf'){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>
    clear(d.x+t*d.us,-d.s+t*d.ux,d.s===0&&t*d.ux<0?'W':'L'))
   status=pass?'Partial':'Incorrect'
   basis=pass?'Crew threshold clear, swing and fit inferred':'Check crew passage and well transition'
 }else if(d.study===401){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x,-d.s+t,level))
   status=pass?'Partial':'Incorrect'
   basis='Forward cross passage in inquiry, position and swing fitted to comparative E plan'
 }else if(d.gate325){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x+t,-d.s,level))
   status=pass?'Partial':'Incorrect'
   basis='Exhibit 14b starboard service opening, leaf and hand fitted'
 }else if(d.gate618||['X344','X345'].includes(d.gate55)){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x,-d.s+t,level))
   status=pass?'Partial':'Incorrect'
   basis='Exhibit 14b · aft swing onto open return, width and panel fitted'
 }else if(d.gate55){
   const [,s,x]=gate.points[0]
   const pass=closed&&gate.spaces.length>=1&&[-.31,0,.31].every(t=>clear(x+t*d.us,-s+t*d.ux,d.across&&x*t*d.us>0?d.across:level==='L'&&t*d.ux<0?'W':level))
   status=pass?'Partial':'Incorrect'
   basis='Study 55 · '+(d.slide?'sliding screen':'hinged opening')+' · fit estimated'
 }else if(d.gate544||d.gate551||d.gate553){
   const pass=closed&&gate?.spaces.includes(d.gate553?'E073':'E070')&&[-.31,0,.31].every(t=>clear(d.x,-d.s+t,level))
   status=pass?'Partial':'Incorrect'
   basis=d.gate553?'Inquiry and Plate IV · starboard alley at N, Payne width and offset, pocket fitted':
         d.gate551?'Inquiry and Plate IV · Payne offset and width at O, pocket fitted':'Inquiry and Plate IV · port working passage at N, Payne width, centre and gear fitted'
 }else if(d.gate530){
   const pass=closed&&gate?.spaces.includes('Orlop004')&&gate.spaces.includes('Orlop005')&&
       clear(0,-d.s,level)&&clear(-.48,-d.s,level)&&clear(.48,-d.s,d.across)
   status=pass?'Partial':'Incorrect'
   basis='Plate V · baggage and mail centreline door, dimensions and hardware fitted'
 }else if(d.gate521){
   const pass=closed&&gate?.spaces.includes('Hold004')&&gate.spaces.includes('Hold005')&&
       clear(d.x,-d.s,level)&&clear(d.x,-d.s+.55,'Cargo')&&clear(d.x,-d.s-.55,level)
   status=pass?'Partial':'Incorrect'
   basis='Plate V and Wilding, Exhibit 4-a · ordinary reserve doors, dimensions and swing fitted'
 }else if(d.gate593){
   const pass=closed&&gate?.spaces.join(' ')==='Hold010 Hold009'&&[-.31,0,.31].every(t=>clear(d.x,-d.s+t,level))
   status=pass?'Partial':'Incorrect'
   basis='Cavell 4194–4209, No. 4 after starboard bunker, slide size secondary, position fitted'
 }else if(d.gate520){
   const pass=closed&&gate?.spaces.includes('Orlop025')&&[-.31,0,.31].every(t=>clear(d.x,-d.s+t,level))
   status=pass?'Partial':'Incorrect'
   basis='Inquiry · refrigerator door at N, size and offset secondary, travel fitted'
 }else if(d.gate519){
   const pass=closed&&gate?.spaces.includes('Orlop024')&&[-.31,0,.31].every(t=>clear(d.x+t*d.us,-d.s+t*d.ux,level))
   status=pass?'Partial':'Incorrect'
   basis='Plate V · provision store passage, position and hand fitted'
 }else if(d.entrance54){
   const pass=closed&&gate?.spaces.length===2&&[-.31,0,.31].every(t=>clear(d.x+t,-d.entrance54,d.family==='GrandService'&&t>.17?'e':level))
   status=pass?'Partial':'Incorrect'
   basis=d.family==='GrandService'?'Comparative E plan, swing and fit inferred':'Exhibit 14b, fitted entrance, hardware inferred'
 }else if(d.family==='LampRoom'){
   const [a,b,l,r]=lamp.box
   const overlaps=d.s>=a-.05&&d.s<=b+.05&&d.x-d.w/2<r&&d.x+d.w/2>l
   const wall=nav.obstacles.some(([deck,u,v,X,Y])=>deck==='L'&&u<=d.s&&v>=d.s&&X<=d.x&&Y>=d.x)
   const pass=closed&&overlaps&&!wall&&gate?.spaces.includes(lamp.id)&&[-.31,-.12,.12,.31].every(h=>clear(d.x,-h,h<0?'L':'W'))
   status=pass&&nav.lampShelves?.length?'Complete':'Incorrect'
   basis=pass?'Lamp room racks and two-sided threshold':'Check aperture, deck transition and C006 bounds'
 }else if(level){
   const through=[-.31,-.155,0,.155,.31].every(h=>clear(d.x+h*d.us,-d.s+h*d.ux,level))
   const rooms=gate?.spaces.map(id=>atlas.spaces.find(o=>o.id===id))||[]
   const fitted=rooms.some(o=>{
     const [a,b,l,r]=o.box
     const inRoom=([,,x,s])=>s>a&&s<b&&x>l&&x<r
     if(d.kind==='public')return level==='C'&&nav.thirdFit.some(inRoom)
     if(d.kind==='leisure')return nav.leisureFit.some(item=>item[0]===level&&inRoom(item))
     if(level==='C')return pilotFurniture.has(o.id)||nav.fit28.some(inRoom)
     if(level==='B')return nav.bFixtures.some(([,x,s])=>inRoom([,,x,s]))
     if(d.kind==='gym')return nav.gym.fixtures.some(([,x,s])=>inRoom([,,x,s]))
     return nav.quarterFit.some(([id])=>o.id==='Boat'+String(id).padStart(3,'0'))
   })
   if(!closed||!through){
     status='Incorrect'
     basis=closed?'Opening blocked at sampled centre line':'No closed stop'
   }else if([410,411,415,419,423,431].includes(d.study)||gate?.id==='X827'||baths.has(gate?.id)||branch413.has(gate?.id)){
     status=gate?.spaces.length===2?'Partial':'Incorrect'
     if(branch413.has(gate?.id))basis='White Star plan · entrance position and swing fitted'
     else if([410,411,415,419,423,431].includes(d.study))basis='14b private link, panel and width fitted'
     else if(gate?.id==='X827')basis='Comparative E compartment, function unknown'
     else basis='14b paired baths, WC openings and hardware inferred'
   }else if([363,364,365,367,368,369,370,374,378,392].includes(d.study)){
     status=gate?.kind==='door'&&gate.name===d.label?'Partial':'Incorrect'
     basis=d.study===378?'D sheet bath · side entry and swing inferred':d.study===369?'Love 006 · recess door fitted, function unknown':d.study===363?'Love 006 · bath and staff entrances fitted, hinge hand estimated':'Comparative D plate · cabin or bath opening and hinge hand fitted'
   }else if([326,331,346,353,357,360,361].includes(d.study)){
     status=gate?.kind==='door'&&gate.name===d.label?'Partial':'Incorrect'
     basis='Love 006 · printed bedroom, hinge and cabinet details estimated'
   }else if(d.study===316){
     status=gate?.kind==='door'&&gate.spaces.includes('D084')?'Partial':'Incorrect'
     basis='Love 006 bath passage, width and swing estimated'
   }else if(d.study===508){
     status=gate?.id===(d.x<0?'X161':'X162')&&gate.spaces.join(' ')===(d.x<0?'F045 F049':'F046 F051')?'Partial':'Incorrect'
     basis='Inquiry F at J, service passage offset fitted, hand and parking inferred'
   }else if(d.study===504){
     status=gate?.id==='X170'&&gate.spaces.join(' ')==='F106 F059'?'Partial':'Incorrect'
     basis='Inquiry F at M, port offset and width secondary, parking estimated'
   }else if(d.study===500){
     status=gate?.id==='X175'&&gate.spaces.join(' ')==='F059 F064'?'Partial':'Incorrect'
     basis='Inquiry F at N, port centre and size secondary, pocket and hand inferred'
   }else if(d.study===492){
     status=gate?.kind==="door"&&gate.spaces.length===2?"Partial":"Incorrect"
     basis="Comparative F inboard cell, entry locations and swing inferred"
   }else if(d.study===488){
     status=gate?.id==='X147'&&gate.spaces.join(' ')==='F003 F007'?'Partial':'Incorrect'
     basis='C bulkhead lateral operation documented, port centre and size secondary, slide hand fitted'
   }else if(d.study===333){
     status=gate?.id==='X149'&&gate.spaces.length===2?'Partial':'Incorrect'
     basis='F Deck D bulkhead horizontal slide documented, port centre comparative, runout and face fitted'
   }else if(d.study===327){
     status=gate?.id==='X153'&&gate.spaces.length===2?'Partial':'Incorrect'
     basis='F outer starboard slide documented, sill, position and gear fit inferred'
   }else if(d.study===305){
     status=gate?.id==='X154'&&gate.spaces.length===2?'Partial':'Incorrect'
     basis='F inboard lateral door documented, position and gear fit inferred'
   }else if(d.study===287){
     status=gate?.kind==='bulkhead'&&gate.spaces.length===2?'Partial':'Incorrect'
     basis='Two F Deck horizontal doors documented, divider station and gear fit inferred'
   }else if(d.study===289){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis=d.label.includes('strip')?'Court 14b narrow space, purpose unknown':'Court 14b, position and swing fitted, no furnishings assumed'
   }else if(d.family==='MessLeaf'){
     status='Partial'
     basis='Exhibit 14b aft entrance, width and swing fitted'
   }else if(d.study===202){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis='Exhibit 14b narrow compartment, purpose unknown, swing estimated'
   }else if(d.family==='PlantGate'&&gate?.kind==='bulkhead'){
     status='Partial'
     basis='Inspection clearance raised, transverse offset from survey'
   }else if(d.family==='BunkerLeaf'){
     status='Partial'
     basis='Hinged bunker access, inspection recess and location inferred'
   }else if(d.study===349){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis='D plan side swing, thresholds and rear returns tested, washroom access uncertain'
   }else if(d.gate586){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis='Plate V swing at F and Barrett 2033–34, 2111 in No. 5, size and hand fitted'
   }else if(d.gate583){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis='Plate V single swing at H, dust-tight auxiliary pump room, size and hand fitted'
   }else if(d.gate579){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis='Plate V swing and Wilding 20468, after pump in No. 6, size and hand fitted'
   }else if(d.gate578){
     status=gate?.kind==='door'?'Partial':'Incorrect'
     basis='Plate V swing at J and Plate VI pump room under coal, fitted size and hand'
   }else if(d.gate569){
     status='Partial'
     basis='Plate IV fan store, single swing to working alley, recess and hand fitted'
   }else if(d.gate565||gate?.id==='X1213'){
     status='Partial'
     basis=d.gate565?'Plate IV casing door, station and width fitted':'Existing fit only, no clear door to working alley on Plate IV'
   }else if(d.family==='LowerLeaf'){
     status='Partial'
     basis='Walked in both directions, partition and fittings inferred'
   }else if(!gate){
     status='Partial'
     basis='Centre line clear, atlas match needs review'
   }else if(d.family==='ThirdSide'&&rooms.some(r=>r.kind==='O')&&
      [3.56,4.4,5.3,6].every(x=>clear(Math.sign(d.x)*x,-q.thirdPublic[2],'C'))){
     status='Complete'
     basis='Paired opening into covered recess, clear to well approach'
   }else if(d.family==='GrandEntry'&&gate.spaces.includes('Boat034')&&gate.spaces.includes(d.x<0?'Boat035':'Boat036')){
     status='Complete'
     basis='Paired exterior opening to forward Grand Staircase'
   }else if(['ForwardLeaf','MidLeaf','B.FrontDoor'].includes(d.family)){
     const passage=d.family==='B.FrontDoor'||/baize door/i.test(d.label)
     const fit=(d.family==='MidLeaf'?nav.midFit:nav.forwardFit).some(([name])=>name===d.label)
     status='Partial'
     basis=d.family==='MidLeaf'&&passage?'Between Grand Staircases, door swing inferred':passage?'Clear passage between foredeck and lift hall, door swing inferred':
       fit?'Fitted room with clear threshold, layout inferred':'Check room fit'
   }else if(d.family==='AfterAccess'){
     status='Partial'
     basis='Plate IV waiting room and surgery, Titanic diagram supports door, width and furniture fitted'
   }else if(fitted){
     status='Complete'
     basis='Clear centre line and fitted adjoining space'
   }else{
     status='Partial'
     basis='Clear centre line, passage or furnishing unconfirmed'
   }
 }else{
   const deck={'ThirdSide':'C','AfterAccess':'D','B.FrontDoor':'B','A.Door':'A',ParkDoor:'A'}[d.family]
   const rooms=atlas.spaces.filter(o=>{
     const [a,b,l,r]=o.box
     return o.deck===deck&&o.kind!=='V'&&d.x>=l-.05&&d.x<=r+.05&&d.s>=a-.05&&d.s<=b+.05
   })
   if(rooms.length){
     status='Reserved'
     basis='Nearby plan envelopes '+rooms.map(o=>o.id).join(' ')+' require threshold review'
   }
 }
 counts[status]=(counts[status]||0)+1
 // Study 329 retires the former port E hinge. Leave assembly 1034
 // unused so all later citations still refer to the same fittings.
 // Study 391 replaces the station with an open passage. Retire its
 // two cupboard fronts 312–313 without changing later assembly IDs.
 const retained=table.length+(table.length>=312?2:0)
 const number=retained+(retained>=1034?1:0)
 if(number===1035)assert.equal(gate?.id,'X153')
 table.push([number,d.family,d.label,...[d.x,d.s,d.z].map(n=>n.toFixed(3)),gate?.id||'',gate?.spaces.join(' ')||'',status,basis])
}
const csv=table.map(row=>row.map(x=>/[",\n]/.test(x)?'"'+x.replaceAll('"','""')+'"':x).join(',')).join('\n')+'\n'
const path='docs/spaces/doors32.csv'
if(process.argv.includes('--write'))writeFileSync(path,csv)
else assert(readFileSync(path,'utf8')===csv,'Review and regenerate doors32.csv')
console.log(rows.length,counts)
