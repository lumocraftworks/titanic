// Keep evidence scope separate from automated model observations.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const keys=['Located','Enclosed','Accessible','Furnished','Detailed','Verified']
const url='https://catalog.archives.gov/id/5722336'
const actions={
 'Main route group':'Review entrances, return routes and historical restrictions',
 'Separate route sample':'Trace a continuous connection to a main route',
 'No walking area':'Compare boundaries to the plan before adding walkable floor',
 'No clear sample':'Check obstructions and door sweep against the plan',
 'Standing point only':'Connect the standing point to a tested threshold',
 'Flight sampled':'Check both landings and return travel',
 'Pool basin':'Check pool edge access separately from the basin',
 Void:'Inspect casing boundaries and maintenance access'
}
function publish(file,records){
 const data=records.map(row=>row.map(v=>/[",\n]/.test(v)?'"'+String(v).replaceAll('"','""')+'"':v).join(',')+'\n').join('')
 if(process.argv.includes('--register'))fs.writeFileSync('docs/spaces/'+file+'.csv',data)
}
function task({id,kind,grade},opening){
 const duplicate={X1199:'X1204',X1175:'X858',X1176:'X859',X1090:'X1530',X1093:'X1529',X1111:'X1531'}[id]
 if(duplicate)return 'Duplicate approach · compare '+duplicate+' before assigning a passage'
 if(id==='X208'||id==='X209')return 'Superseded forepeak approach · use '+(id==='X208'?'X1536':'X1537')
 if(id==='X1094')return 'Solid wall at former service estimate · enter E-12 via X1779'
 if(['X792','X793'].includes(id))return 'Closed wall between paired doors · exclude from route suggestions'
 if(opening==='Moving assembly')return 'Test leaf travel from both sides'
 if(opening==='Estimated access reservation')return 'Locate threshold on plan before adding a leaf'
 if(kind==='shell')return grade==='model · closed'?'Closed hull fitting · inspect from inside':'Check hull opening against profile'
 if(kind==='hatch')return 'Trace hatch trunk and protected edges'
 if(kind==='lift')return 'Check lift stop and fixed gate'
 if(kind==='chute')return 'Trace chute and closure'
 if(kind==='closed boundary')return 'Closed division confirmed · exclude from route suggestions'
 if(kind==='bulkhead')return 'Check watertight door schedule'
 if(kind==='shaft')return 'Compare shaft landing to section'
 if(kind==='escape')return 'Compare escape endpoints with casing section'
 if(kind==='review'&&grade.includes('casing'))return 'Casing overlap · establish whether a passage exists'
 if(['proposed','review','proposed door'].includes(kind))return 'Confirm opening on plan'
 if(['flight','spiral','ladder'].includes(kind))return 'Test upper and lower landings'
 if(kind==='inspection')return 'Inspect basin edge without entering water'
 if(['X905','X906','X907','X908'].includes(id))return 'Check dining aisle offset against seating'
 if(id==='X914')return 'Check pantry boundary beside spiral'
 if(id==='X919')return 'Check blocked approach beside hearth'
 if(kind==='open edge')return grade.startsWith('model')?'Check crossing along shared edge':'Confirm shared edge on plan'
 return 'Trace threshold and check clearance'
}
export function progress(rows,atlas,csv,add){
 const index=name=>new Map(csv(name).map(r=>[r[0],r]))
 const audits=index('accuracy'),survey=index('access35'),openings=index('openings53')
 const access239=index('access239')
 const cabins=new Map(csv('cabins28').map(r=>[r[1],r]))
 const schedule=index('cabins67')
 const ice=['G046','R36-218']
 const approaches=new Map(csv('approaches78').map(r=>[r[1],r]))
 const journeys=new Set(csv('journeys101').filter(r=>r[0]==='Boat'&&r[1].startsWith('R36-')).map(r=>r[1]))
 const returns=new Map()
 for(const study of [82,86,90,94,98,106])for(const [room,kind,x,...fields] of csv('returns'+study)){
   if(study===94&&['C-74','C-76','C-78','C-80'].includes(room))continue // Refitted in 98.
   if(study===86&&room==='C-41')continue // Retested with revised furniture in 90.
   const test=returns.get(room)||{study,total:0,unconfirmed:[]}
   assert.equal(test.study,study)
   if(x) test.total++
   else test.unconfirmed.push(kind==='Press'?'Wardrobe':kind)
   if(study===98||study===106){
     if(fields[9])(test.heads??=[]).push(fields[9])
     if(fields[10])test.basin=fields[10]
   }
   returns.set(room,test)
 }
 const equipment=new Map()
 for(const id of ['C001','C002'])equipment.set(id,['S91 · fitted twin bitts'])
 equipment.get('C002').push('S83 · windlass drives and provisional reel takeoff','S87 · comparative engine controls and thrust blocks')
 for(const id of ['F039','F040'])equipment.set(id,['S84 · provisional No. 3 controller and shaft','S88 · fan guards, bearings and oil cups'])
 for(const [id,spaces,subject,status] of csv('components'))
   for(const k of spaces.split(' '))equipment.set(k,[...equipment.get(k)||[],id+' '+status])
 for(const id of ice)equipment.set(id,['S68 · twelve-can ice bath and dip tank · comparative fit'])
 for(const [id,part] of [['Hold017','platform hand screws'],['Hold018','changeover branches']])
   equipment.set(id,[...(equipment.get(id)||[]),'S68 · '+part+' · fitted'])
 equipment.set('C075',[...(equipment.get('C075')||[]),'S71 · paired steering drives and spring tiller','S75 · docking lead, receivers and spare tiller','S79 · local steering lines and isolation valves','S95 · steering engine slides, cranks and bevel rims'])
 equipment.get('Hold017').push('S72 · fitted engine telegraphs and reversing controls','S80 · main steam stops and separators','S100 · pump controls and feed chests')
 equipment.get('Hold018').push('S100 · rectangular exhausts and inlet collars','S109 · dual air pump glands and couplings','S113 · compound circulating drives · 15 in stroke and inferred crank phase','S114 · pump foundations and shaft clearance · seat layout inferred','S118 · frame and pump clearances · outer flats resized')
 equipment.get('C002').push('S99 · compressors, brake controls and anchor clamps')
 for(const {id,name} of atlas.spaces){
   if(/^Boiler room [1-6] and stokehold$/.test(name))
     equipment.set(id,[...(equipment.get(id)||[]),'S76 · paired ventilation outlets and steam branches','S80 · fitted air drops and steam mains','S92 · furnace fronts, ashpit doors and smokeboxes','S96 · fitted gauges and order receivers'])
 }
 const entrances=new Map()
 for(const [key,room,level,x,s,u,offset,use] of csv('entrances89')){
   if(!entrances.has(key))entrances.set(key,[])
   entrances.get(key).push([room,level,+x,+s,+u,+offset,use])
 }
 const offsets=new Map(csv('offsets81').map(r=>[r[0]+'/'+r[1],r]))
 const markers=new Map(csv('markers35').map(r=>[r[0]+'/'+r[1],r]))
 const issues=new Map(),pending=[['link','point','deck','station_m','starboard_m','type','name','spaces','basis','opening','next_check']]
 for(const link of atlas.links)for(const [i,[deck,s,x]] of link.points.entries()){
   const key=link.id+'/'+(i+1),m=markers.get(key)
   assert(m&&m[2]===deck&&+m[3]===s&&+m[4]===x,key)
   markers.delete(key)
   if(m[5]==='yes')continue
   assert.equal(m[5],'no')
   const opening=openings.get(link.id)?.[1]||''
   const next=deck==='Orlop'&&link.grade.includes('sealed through Orlop')?'Sealed trunk · no landing':
     /^X33[1-7]$/.test(link.id)?'Proposed hold access only · locate a deck aperture and stanchion or ladder':
     link.id==='X061'?'Review offset landings around central fittings':task(link,opening)
   if(link.kind!=='closed boundary')for(const id of link.spaces)issues.set(id,[...issues.get(id)||[],key])
   pending.push([link.id,i+1,deck,s,x,link.kind,link.name,link.spaces.join(' '),link.grade,opening,next])
   const record=offsets.get(key)
   assert(record&&record[2]===deck,'Refresh plan/access35.py for '+key)
   offsets.delete(key)
   const [,,,finding,k,u,v,gap]=record
   const description=gap?(finding==='Paired stair lanes'?'Both sides at ±0.79 m from centre':
     'Survey crosses the same boundary '+gap+' m away at x '+u+', station '+v+' m'):''
   const entries=entrances.get(key)
   const flags=entries?['Tested fitted entrances','Historical location unresolved']:[next,finding]
   const row=add(key,deck,link.name,'Marker',[link.kind,link.grade,opening,link.spaces.join(' '),description].filter(Boolean).join(' · '),
     flags,[s,s,x,x],k||null,null,gap?[+u,+v]:null)
   if(entries){
     assert(link.kind==='door'&&entries.every(([,level,X,S,,offset])=>X===x&&Math.abs(S-s-offset)<.001),key)
     row[11]=entries
     entrances.delete(key)
   }
 }
 assert.equal(markers.size,0)
 assert.equal(offsets.size,0)
 assert.equal(entrances.size,0)
 publish('exceptions69',pending)
 const table=[['register','id','deck','name',...keys,'route','unmatched_points','evidence','scope','observations','remaining','next_check','source']]
 const reviews=index('reviews69')
 const walks97=index('returns97')
 const walks93=new Map(csv('branches93').map(r=>[r[2],r]))
 const unique=new Set()
 for(const row of rows){
   const [id,d,name,type,source,flags,,,point,fixtures]=row
   if(!['Atlas','Room'].includes(type))continue
   const key=type+'/'+id
   assert(!unique.has(key),key)
   unique.add(key)
   const a=type==='Atlas'?audits.get(id):null,c=a&&cabins.get(id)
   if(type==='Atlas')assert(a&&a[1]===d&&a[2]===name&&survey.get(id)?.[1]===d,id)
   const route=a?survey.get(id)[2]:flags.includes('No interior sample')?'No interior sample':'Inspection sample'
   const points=a?issues.get(id)||[]:[]
   const candidate=c&&c[11]!=='number uncertain'
   if(c)assert.equal(c[0],name)
   const number=/^B-5[1-6] (bedroom|sitting room)$/.test(name)?name.split(' ')[0]:name
   const study=schedule.get(d==='A'?id:number)
   if(study)schedule.delete(study[0])
   const approach=c&&approaches.get(id)
   const components=[...(equipment.get(id)||[])]
   const medical608=id==='D067'||id==='D069'
   if(medical608)components.push(id==='D067'?'S608 · adjoining slatted benches fitted · connecting door tested':'S608 · couch and cabinet fitted · basin uncertain · connecting door tested')
   if(id==='Hold020')components.push('S609 · centre shaft diameters from the published specification · penetration seals fitted')
   if(id==='C077')components.push('S102 · coffered ceiling, wall panels and bracket · Olympic comparison')
   if(id==='C079')components.push('S107 · ceiling roundels and scalloped window heads · figure 103 comparison')
   if(['R36-197','R36-207'].includes(id))components.push('S108 · paired hardware and berth returns · room assignment inferred')
   if(id==='C079')components.push('S110 · longitudinal beds from comparative view · basin position inferred')
   if(['C272','C274'].includes(id))components.push('S111 · revised partition and thresholds from exhibit 14b · furniture fit inferred')
   if(/^R36-(189|19[0-9]|20[0-8])$/.test(id)){
     components.push('S116 · perimeter and hull probes on fitted envelope · historical subdivision uncertain')
     const basin=['R36-197','R36-198','R36-207','R36-208'].includes(id)
     components.push('S112 · enclosure samples and berth returns · '+(basin?'washstand inferred':'basin unresolved'))
   }
   if(id==='C307')components.push('S115 · X646 moved aft 300 mm from exhibit 14b')
   if(id==='C309')components.push('S115 · bath reserve behind linen · X647 inferred · bath entrance unknown')
   if(['C167','C169','C306','C271','C286'].includes(id))components.push('S117 · lamp, rack and steward call above pillow · comparative fit')
   if(/^R36-(17[7-9]|21[5-7])$/.test(id))components.push('S119 · forward enclosure checks and paired tiers · berth direction inferred · basin unresolved')
   if(['C273','C308'].includes(id))components.push('S120 · bath from exhibit 14b · tub and door swing inferred · inner strip unresolved')
   if(['C271','C306'].includes(id))components.push('S120 · bath door return tested · historical opening and hinge uncertain')
   if(['C168','C170'].includes(id))components.push('S121 · bedside fittings on after partition · comparative fit clear of glass')
   if(['Hold020','Hold021'].includes(id))components.push('S122 · centre shaft bearing feeds · '+(id==='Hold020'?'isolated port walk · access unknown':'N and O on starboard'))
   if(id==='Hold019')components.push('S123 · four direct coupled Allen engines · cylinder order inferred')
   if(/^R36-(00[5-8]|04[7-9]|050)$/.test(id)){
     components.push('S124 · paired tiers and berth edges · direction inferred · basin unknown')
     if(['R36-007','R36-008','R36-049','R36-050'].includes(id))components.push('S127 · shifted inboard 100 mm · framing uncertain')
   }
   if(['C269','C304'].includes(id))components.push('S125 · partitioned bath · inner bay access unknown')
   if(id==='C117')components.push('S103 · lamp, basket and steward call · positions inferred')
   if(id==='R36-207')components.push('S104 · washstand mounts and berth collars · construction inferred')
   const tested=c&&returns.get(name)
   if(tested)components.push('S'+tested.study+' · '+tested.total+(tested.total===1?' fixture approach and return':' fixture approaches and returns')+' with entrance closed')
   if(tested?.study===98||tested?.study===106){
     assert(tested.heads?.length&&tested.basin,name)
     components.push('S'+tested.study+' · modeled pillow ends '+tested.heads.join(' / ')+' · '+
       (tested.basin==='suite basin'?'basin in vanity':'washstand')+' · positions inferred')
   }
   if(approach){
     assert.equal(approach[0],name)
     components.push('S78 · '+approach[5]+' m from Grand on grid · '+approach[6]+'/5 front centres reached with entrance open')
   }
   if(study?.[8])components.push('S67 · washstand '+study[8])
   if(study?.[7]&&!c&&!fixtures?.length)components.push(study[7])
   const walk93=walks93.get(id)
   const local=walks97.get(id)
   if(local){
     assert(type==='Room'&&!walk93,id)
     row[13]=local
     walks97.delete(id)
   }
   if(local||walk93){
     assert(journeys.delete(id),id)
     flags.push('Tested lower-deck return','S101 · Boat Deck network with doors open · historical access unverified')
   }
   if(['C267','C268','C269','C270','C302','C303','C304','C305'].includes(id))components.push('S126 · bath and thresholds registered to 14b · door swing inferred')
   if(['Hold017','Hold018','Hold019','Hold020','Hold021'].includes(id))components.push('S128 · wing line shaft 26¼ in · joint spacing inferred')
   if(/^R36-0(0[1-4]|4[3-6])$/.test(id))components.push('S129 · tier direction inferred · '+(['R36-001','R36-002','R36-043','R36-044'].includes(id)?'washstand by comparison':'basin unknown'))
   if(type==='Room'&&d==='F'&&name==='Second-class room')components.push('S130 · '+(Number(id.slice(4))%42>=21&&Number(id.slice(4))%42<=28?'transverse heads outboard':'longitudinal heads away from door')+' · washstand comparative · arrangement inferred')
   if(type==='Room'&&name==='Third-class room by court')components.push('S131 · tier direction inferred · '+(Number(id.slice(4))>=250?'washstand comparative':'basin unknown'))
   if(id==='Hold019')components.push('S132 · ten main poles per dynamo · interpole count inferred')
   const passage133=['E011','E017','E013','E019','E015','E021','E070','E073'].includes(id)
   if(passage133)flags.push('S133 · bulkhead count documented · transverse position inferred')
   if(type==='Room'&&name==='After starboard cabin bay')flags.push('S558 · eleven compartments fitted · class and berth allocation unconfirmed')
   if(type==='Room'&&['Third-class after cabin','After starboard cabin bay'].includes(name)){
     components.push('S135 · '+(['R36-125','R36-126','R36-127'].includes(id)?'heads aft inferred · basin unknown':'heads outboard inferred · washstand comparative'))
     if(id==='R36-127')flags.push('153 mm outer margin · framing unresolved')
   }
   if(id==='Hold019')components.push('S136 · twelve main instruments · positions inferred')
   const landing137=['F059','F060','F063','F064','F065','F068','G058','G059','G062'].includes(id)
   if(landing137)flags.push('S137 · landing approach tested · position inferred')
   if(['R36-157','R36-158','R36-159'].includes(id))components.push('S138 · trial bay · heads outboard inferred · basin comparative · actual room count unknown')
   const forward427=d==='E'&&/^E-[1-8]$/.test(name)
   const branch427=id==='E042'||id==='E090'
   const outer438=d==='E'&&/^E-(9|10|1[6-9]|2[01])$/.test(name)
   const inner438=d==='E'&&/^E-(11|12|14|15)$/.test(name)
   const crew438=id==='E112'||id==='R36-331'
   const branch438=id==='E043'||id==='E099'
   const allocation438=['E016','E044','E045'].includes(id)||/^R36-1(3[7-9]|40)$/.test(id)
   const study438=outer438||inner438||crew438||branch438||allocation438||id==='E053'
   if(outer438||inner438){
     components.push(outer438?'S436 · tandem rooms · berth positions fitted':'S437 · inboard room · optional berth capacity · fittings comparative')
     flags.push('S438 · partition offsets and door hand inferred · alternate eligibility unknown')
     if(name==='E-12'||name==='E-17')flags.push('S438 · Cave list assignment · '+(name==='E-12'?'Harry Anderson':'P. D. Daly')+' · occupancy unconfirmed')
   }
   if(outer438||forward427){
     const n=Number(name.slice(2)),outer=[4,6,8,10,17,19,21].includes(n)
     components.push(outer?'S441 · three wardrobes and '+([10,19].includes(n)?'dressing table':'washstand'):n===1?'S442 · wardrobe and washstand':n===2?'S442 · two wardrobes':'S442 · wardrobe and dressing table')
     flags.push('S443 · widths, cabinet depth and joinery estimated')
     if(!outer)components.push(n<3?'S446 · '+(n===1?'dressing table':'washstand'):'S444 · washstand beside return')
     if(n===20)flags.push('S444 · sill blocks seated view at revised approach')
   }
   const watch452=['F002','R36-295'].includes(id)
   const annex452=['F086','R36-334'].includes(id)
   const landing452=['F084','F085'].includes(id)
   const wash454=['F087','F088','R36-335','R36-336'].includes(id)
   if(watch452)components.push('S452 · 28 trial places of 53 · port approach')
   if(annex452)components.push('S452 · starboard annex · occupants unresolved')
   if(landing452)components.push('S452 · hatch and paired spiral landing')
   if(wash454)components.push('S454 · provisional closet in return')
   if(watch452||annex452||wash454)components.push('S453 · lining apertures')
   const watch448=/^(E00[234]|R36-29[234])$/.test(id)
   const route448=/^E11[3-7]$/.test(id)
   const wash450=/^(E11[89]|R36-33[23])$/.test(id)
   const after485=/^(E0(69|74)|R36-(12[1-7]|16[0135]))$/.test(id)
   const fit486=['C115','C167','C168','C309'].includes(id)
   if(after485)components.push('S485 · after cabin lining and light axes')
   if(fit486)components.push('S486 · furniture clearance through door swing')
   const inner492=/^(F09[4-9]|F10[0-5]|R36-35[6-9]|R36-36[0-5])$/.test(id)
   const outer493=/^(F01[34]|R36-25[89]|R36-26[0-9]|R36-27[0-9]|R36-28[01])$/.test(id)
   const press494=/^C(17[78]|18[45]|19[12]|21[56]|22[23]|23[0189])$/.test(id)
   if(inner492)components.push(['F104','F105'].includes(id)?'S492 · closed beside fans, no entrance resolved':'S492 · fitted double tiers and transverse access')
   const press498=/^C(12[1-6]|15[89]|16[0-2]|327)$/.test(id)
   if(press498)components.push('S498 · cupboard swing checked against furniture')
   if(outer493)components.push(['R36-258','R36-270','R36-269'].includes(id)?'S496 · purpose unresolved, kept clear':'S496–497 · registered walls and lights, berth fit estimated')
   if(press494)components.push('S494 · entrance and cupboard swept together')
   const mail518=['G014','Orlop007'].includes(id)
   const refrigerator520=['Orlop022','Orlop025'].includes(id)
   const coal521=['Hold004','Hold005'].includes(id)
   const store526=['G001','Orlop001'].includes(id)
   const baggage529=['G007','Orlop004'].includes(id)
   const refit543=['E068','E069','E070','E071','E076','R36-117','R36-118','R36-119','R36-120','R36-310'].includes(id)
   const refit545=['E069','E070','E071','E076','E077','E078','E080','E081','E084','Hold020'].includes(id)||/^R36-12[1-7]$/.test(id)
   const cover546=['C011','Hold003','Orlop003'].includes(id)
   if(refit545)flags.push('S545 · port passage fitted through O · return aft of No. 6 estimated')
   if(id==='E070')flags.push('S544 · port slide at N · door count documented · centre and gear fitted')
   if(['Hold020','F068','G062','E070'].includes(id))flags.push('S552 · possible enclosed shaft near O · route unproved')
   if(id==='E073')flags.push('S553 · starboard slide at N · count documented · gear fitted')
   if(id==='Orlop006')flags.push('S556 · single swing at No. 3 · landing unresolved','S612 · isolated specie room · shelving comparative')
   if(id==='E070')flags.push('S551 · port slide at O · secondary dimensions and fitted gear')
   if(id==='Hold020')flags.push('S549 · brine bank adjusted · shaft escape remains isolated')
   if(id==='Orlop002')flags.push('S622 · isolated walk over the raised boards · crew enclosure closed')
   if(id==='Orlop003')flags.push('S601 · cargo or motor cars · sealed tween deck · isolated inspection')
   if(['Orlop003','Hold003'].includes(id))flags.push('S626 · No. 2 side framing fitted · three isolated walks · ladder location unresolved')
   if(cover546)flags.push('S546 · No. 2 weather cover · ventilated sides · lower access unresolved')
   const shaft540=['Hold020','Hold019','E070'].includes(id)
   const cargo541=['Lower002','Hold003'].includes(id)
   if(refit543)flags.push('S543 · N passage fitted · partitions inferred')
   if(id==='Hold020')flags.push('S575 · neither E Deck exit verified')
   if(['Hold023','R36-372'].includes(id))flags.push('S578 · pump under bunker · swing and fittings estimated')
   if(id==='Orlop007')flags.push('S577 · forward mail route beside the sealed No. 3 hatch')
   if(['Orlop005','Orlop007'].includes(id))flags.push('S617 · second return aft of the postal flight · sack stowage fitted')
   if(shaft540)flags.push('S540 · escape documented · no clear shaft to the port passage')
   if(cargo541)flags.push('S541 · loading access distinct from passage at sea')
   const turbine565=['Orlop021','Hold018','E064','E065','R36-304'].includes(id)
   if(turbine565)flags.push('S565 · climb fitted through casing · exit via electrical store conjectural')
   const grate528=['C360','Orlop002','Lower002','Hold002'].includes(id)
   const orlopNo=id.startsWith('Orlop')?Number(id.slice(5)):0
   const upperStudy=orlopNo>=8&&orlopNo<=19?(orlopNo%2?531:535):[20,21].includes(orlopNo)?532:0
   const upperReview=upperStudy===531?'Trace the air trunk and any intermediate gratings independently of the through ladder':
     upperStudy===535?'Locate coal chutes and upper trimming access separately from the lower inspection pockets':
     id==='Orlop020'?'Locate separate entrances for the brine pumps and evaporator room, then test access from the lower gallery':
     id==='Orlop021'?'Locate the exit to the working passage independently of the fitted store route and check for intermediate landings':null
   if(grate528)flags.push('S528 · C grating over covered G hatch · no crew access established')
   if(upperStudy===531)flags.push('S531 · paired ladder transit · no separate Orlop landing verified')
   if(upperStudy===535)flags.push('S535 · coal storage above lower inspection pockets · no upper landing verified')
   if(upperStudy===532)flags.push(id==='Orlop020'?'S532 · gallery reached below · S573 · two wing rooms for inspection only':'S532 · original cutaway obstructed · no Orlop stop established')
   const return530=['Orlop004','Orlop005','Orlop007'].includes(id)
   if(store526)components.push('S526 · dry store above the tank · fitted scuttle and ladder')
   if(baggage529)components.push('S529 · port baggage stair · position and slope fitted')
   if(return530)components.push('S530 · centreline door and undivided mail room · Plate V comparison')
   const peak523=['F001','G001','Orlop001','Lower001','Hold001'].includes(id)
   const peakReview523={
     Orlop001:'Check the fitted G scuttle and tank-top landing against a builder’s section',
     Lower001:'Locate the tank inspection cover without adding a floor inside the tank',
     Hold001:'Identify the trimming tank inspection arrangement independently of cargo access'
   }[id]
   if(refrigerator520)components.push('S520 · refrigerator slide through N · placement and hand fitted')
   if(coal521)components.push('S521 · reserve coal doors beside the passage · swing and width fitted')
   if(peak523)components.push(peakReview523?'S523 · chain locker above the trimming tank · inspection access unconfirmed':'S523 · fitted ladder in the store forward of the chain locker')
   const stores519=['Orlop022','Orlop024'].includes(id)
   const gate512=['E013','E019'].includes(id)
   const lights513=['E075','E083'].includes(id)||/^R36-2(88|89|90|91)$/.test(id)
   const lobby514=['B011','B014','B015'].includes(id)
   if(mail518)components.push('S518 · mail hold descent · stair alignment fitted')
   if(stores519)components.push('S519 · passage forward of N · fitted store partitions and swings')
   if(gate512)components.push('S512 · lateral doors at L · widths from secondary analysis · centres fitted')
   if(lights513)components.push('S513 · aft starboard lights · liner and washstand positions fitted')
   if(lobby514)components.push('S514 · forward boarding pairs · fitted rebates and stops')
   const provision516=['G046','Orlop022'].includes(id)
   if(provision516)components.push('S516 · port provisions stair · Plate V · position and slope fitted')
   const gate508=['F045','F046','F048','F049','F051','F052'].includes(id)
   const light509=['E022','E023'].includes(id)||/^R36-08[5-9]$/.test(id)
   if(gate508)components.push('S508 · paired service approaches at J · fitted centres')
   if(light509)components.push('S509 · port lining openings · compartment assignments provisional')
   if(id==='B016')components.push('S510 · aft boarding pairs swing outboard · fitted stops')
   const gate504=['F056','F058','F059','F106'].includes(id)
   const linen505=['F020','R36-253','R36-254'].includes(id)
   if(gate504)components.push('S504 · port sliding door at M and transverse passage · fitted offset')
   if(linen505)components.push('S505 · straight lining openings · aft room assignment provisional')
   if(id==='Boat016')components.push('S506 · hinge and grip clearance · outer stop fitted')
   const gate500=['F059','F064'].includes(id)
   const tanks501=/^R36-16[0124]$/.test(id)
   if(gate500)components.push('S500 · port sliding door at N · lateral offset estimated')
   if(tanks501)components.push('S501 · transverse washstand position estimated · direct light')
   if(id==='C079')components.push('S502 · door clearance at bed foot · relief estimated')
   const gate488=['F003','F007','F093'].includes(id)
   const lights489=/^(F01[34]|R36-(259|263|265|267|271|275|277|279|281))$/.test(id)
   const grip490=['D121','D125'].includes(id)
   if(gate488)components.push('S488 · single port passage and sliding door')
   if(lights489)components.push('S489 · earlier light positions before study 497')
   if(grip490)components.push('S490 · door grip clearance')
   const stair484=['G100','R36-355'].includes(id)
   if(stair484)components.push('S484 · four trial places beside the stair','S485 · fitted lining')
   const fore476=/^(G0(8[89]|9[0-3])|R36-(34[789]|35[012]))$/.test(id)
   const stern477=/^(R36-(00[1-8]|04[3-9]|050)|F07[12]|G06[56])$/.test(id)
   const door478=['R36-248','R36-249'].includes(id)
   if(fore476)components.push('S476 · forward row · trial capacity','S478 · paired berth frames')
   if(stern477)components.push('S477 · stern lining and standing sightlines')
   if(['G088','G093','R36-347','R36-352'].includes(id))components.push('S477 · forward lining apertures')
   if(door478)components.push('S478 · revised hinge and pull clearance')
   const central472=/^(G08[0-7]|R36-(339|34[0-6]))$/.test(id)
   const path472=['G079','G075','G078'].includes(id)
   const lights473=/^(G011|G015|R36-(180|247|249|251|252|316))$/.test(id)
   if(central472)components.push('S472 · central cabin trial','S474 · tiered berths and door clearance')
   if(path472)components.push('S472 · central cabin passage')
   if(lights473)components.push('S473 · lining views at recorded eye heights')
   const route468=/^G(005|07[5-8])$/.test(id)
   const bank468=/^(G00[46]|G09[4-9]|R36-(17[789]|21[567]|35[34]))$/.test(id)
   const baggage469=/^(G00[79]|R36-(232|245))$/.test(id)
   const lights481=/^(G00[46]|G09[58]|G07[56]|R36-(177|179|215|217))$/.test(id)
   if(route468)components.push('S468 · forward crossing and hatch clearance')
   if(bank468)components.push('S480 · eight trial rooms for 38 places')
   if(baggage469)components.push('S469 · lining apertures')
   if(bank468)components.push('S482 · paired berth frames and door swings')
   if(lights481)components.push('S481 · fitted lining and light axes')
   const passage464=/^F(003|004|015|089|09[012])$/.test(id)
   const cabins464=/^(F00[56]|R36-1(7[234]|8[234]))$/.test(id)
   const lining465=cabins464||/^(F009|F010|R36-1(7[56]|8[58]))$/.test(id)
   const fit466=/^(F005|F006|F009|F010|R36-1(7[456]|8[4578]))$/.test(id)
   if(passage464)components.push('S464 · crossing and hatch boundaries')
   if(cabins464)components.push('S464 · six cabin doors beside No. 2 hatch')
   if(lining465)components.push('S465 · lining apertures')
   if(fit466)components.push('S466 · berth and washstand clearances')
   const sea460=['E005','R36-209'].includes(id), route460=/^(E006|E12[012])$/.test(id)
   const sanitary462=/^(E00[789]|E12[3456]|R36-21[0-4])$/.test(id)
   if(sea460)components.push('S460 · 22 trial pairs for 44 seamen','S461 · seamen’s lining apertures')
   if(route460)components.push('S460 · approach and hatch clearance')
   if(sanitary462)components.push('S462 · provisional sanitary layout')
   const crew451=/^(G00[23]|R36-29[67])$/.test(id)
   if(watch448)components.push('S448 · 24 trial places across three compartments · S449 lining cuts')
   if(route448)components.push('S448 · hatch clearance and port approach · fitted widths')
   if(wash450)components.push('S450 · one provisional basin · S449 paired lights')
   const wash458=['G073','G074','R36-337','R36-338'].includes(id)
   const approach456=['G071','G072'].includes(id)
   if(approach456)components.push('S456 · hatch and spiral landing')
   if(wash458)components.push('S458 · one provisional basin')
   if(crew451||wash458)components.push('S457 · lining apertures')
   if(crew451)components.push(/(2|6)$/.test(id)?'S451 · leading firemen port by opposition · S456 · 12 of 15 places':'S451 · greasers starboard stated · S456 · 20 of 30 places')
   const peak445=['E001','E002','F001'].includes(id)
   if(peak445){
     components.push('S445 · 12-foot step fitted at E · deck interpretation uncertain')
     flags.push('S445 · Olympic correspondence and Titanic profile · landing fitted')
   }
   if(crew438)flags.push('S437 · stewardess · bed and fittings unknown')
   if(branch438)flags.push('S438 · open branch · 726 mm clear in model')
   if(id==='E053')flags.push('S438 · stepped service reserve · stair proposal retained')
   if(allocation438)flags.push('S438 · eight alternate allocations unlocated · inquiry gives passage totals')
   if(forward427){
     components.push('S428 · numbered cabin on '+(Number(name.slice(2))<5?'forward':'second')+' branch · berth positions fitted')
     flags.push('S427 · door hand, exact partitions and sailing allocation uncertain')
     if(name==='E-2')flags.push('S430 · extra forward sidelight unassigned')
   }
   if(branch427)flags.push('S427 · open branch · 726 mm clear in model')
   if(type==='Room'&&d==='F'&&['Forward third-class cabin','Third-class forward berths'].includes(name)){
     components.push('S139 · '+(name==='Forward third-class cabin'?'single stack · head direction inferred · basin unknown':'opposed stacks · heads outboard inferred · washstand comparative'))
   }
   if(id==='Hold019')components.push('S140 · two bus-bars · feeder protection layout inferred')
   const stairs141=['E070','E071','E072','E073','E080','E081','E011','E017','E055'].includes(id)
   if(stairs141)flags.push('S141 · '+(['E011','E017','E055'].includes(id)?'duplicate approach under review':'return to stair tested · historical access uncertain'))
   if(/^R36-15[1-9]$/.test(id))components.push('S142 · transverse heads outboard · stand and settee comparative · room fit inferred')
   if(/^R36-2(2[7-9]|3[01]|4[0-4])$/.test(id))components.push('S143 · longitudinal head forward inferred · basin unknown · occupancy unconfirmed')
   if(id==='G041')components.push('S144 · lathe and grinding wheels by Olympic comparison')
   if(/^R36-1(4[3-9]|50)$/.test(id))components.push('S146 · transverse heads outboard inferred · washstand comparative · tandem divisions unresolved')
   if(['R36-141','R36-142'].includes(id))flags.push('S146 · passenger class boundary unresolved')
   const lowerNumber=id.startsWith('R36-')?Number(id.slice(4)):0
   if((lowerNumber>=88&&lowerNumber<=109)||(lowerNumber>=114&&lowerNumber<=116)||
      (lowerNumber>=218&&lowerNumber<=222)||(lowerNumber>=233&&lowerNumber<=235))
      flags.push('S154 · enclosure inspected · divisions provisional')
   if([98,99].includes(lowerNumber))components.push('S155 · transverse heads to port inferred · basin unknown · waiter grade uncertain')
   if([96,97,100,101,102,103].includes(lowerNumber))flags.push('S155 · staff labels conflict with comparison · verify partitions')
   if(id==='Hold018')components.push('S156 · automatic feed regulators · layout by supplier comparison')
   if(['G048','G052','G055','G057'].includes(id)||[221,222,233,235].includes(lowerNumber))
      flags.push('S157 · fitted entrance adjusted to G plate · exact door centre uncertain')
   if(lowerNumber===169)components.push('S158 · paired galley entries · comparative range and work bench')
   if([166,167,168,170,171].includes(lowerNumber))flags.push('S158 · pantry and bakery divisions unresolved')
   if(['F045','F049'].includes(id))flags.push('S508 · port service return via X161')
   if(['F046','F051','F052'].includes(id))flags.push('S508 · via X162 to X1853 and X1854 · former X1077 closed')
   if([29,30,71,72].includes(lowerNumber))components.push('S159 · fore-and-aft tier trial · occupant class and basin unknown')
   if(id==='F068')flags.push('S159 · inboard sanitary accommodation overlaps current approach')
   if(id==='Hold017')components.push('S160 · four horizontal filters · installed orientation inferred')
   if(['Hold019','Hold020','Hold021'].includes(id))components.push('S161 · shaft packing covers inferred · X325 blocked')
   const lining150=/^R36-1(3[7-9]|40)$/.test(id)
   if(lining150)flags.push('S150 · stepped lining inferred · tandem divisions, beds and basins unresolved')
   if(['R36-085','R36-086','R36-087'].includes(id))flags.push('S150 · enclosure probes only')
   if(id==='R36-111')components.push('S151 · single mess trial forward of L · tables and benches inferred')
   if(['R36-110','E035','E036'].includes(id))flags.push('S151 · mess overlaps storekeeper reservation on comparative plate')
   if(['R36-112','R36-113','E037','E038','E039'].includes(id))flags.push('S151 · service subdivision aft of mess · individual use unknown')
   if(id==='Hold017')components.push('S152 · auxiliary circulating pump · drive orientation and cylinder count inferred')
   if(['G048','G055','G057'].includes(id))flags.push('S153 · fitted store entrance · original position unresolved')
   if(id==='R36-113')flags.push('S147 · lining continued past passage bend · room use uncertain')
   if(id==='Hold017')components.push('S148 · auxiliary air pump · nominal bores and stroke · support geometry inferred')
   const entrance149=['E023','E024','E025','E026','E027','E028','E029','E030','E031','E032','E034','E036','E040','E041'].includes(id)
   if(entrance149)flags.push('S149 · representative staff threshold · original position uncertain')
   const entrance145=['E044','E045','E046','E047','E049','E050','E052','E074'].includes(id)
   const review145=['E011','E053','E056','E058'].includes(id)
   if(entrance145)flags.push('S145 · representative threshold aligned · historical position uncertain')
   if(review145)flags.push('S145 · duplicate service approach under review')
   // Retire a queued action when a later survey supersedes its diagnosis.
   // P4 and S4 supersede the old fan-room and alley questions here.
   const bank353=d==='D'&&['D009','D010','D065'].includes(id)
   const audit239=a&&!peakReview523&&!bank353&&access239.get(id)
   const review239=audit239&&(route===audit239[1]||(['Roof','Platform'].includes(d)&&route==='Main route group'))?audit239:null
   if(review239)flags.push('S239 · '+review239[2])
   const transfer530={
     Orlop004:'Verify port stair orientation and baggage floor height above No. 3',
     Orlop006:'Verify the No. 3 hatch landing, grating and single door on a Titanic Orlop drawing',
     Orlop005:'Check the centreline swing and the hatch outline beside the specie room'
   }[id]
   if(transfer530)flags.push('S530 · cross X1085 between the port baggage and starboard mail stairs')
   const access318={
     Lower002:'Distinguish lower orlop access from X331 which targets the hold below',
     Hold003:'Find the crew aperture beside No. 2 and identify which side of the pipe tunnel it served',
     Hold004:'Check reserve door swings and separate transverse bunker entrances against builder’s plans',
     Orlop022:'Check the side-by-side fit of the provision stairs against a Titanic-specific plan',
     Orlop024:'Check the starboard No. 4 trunk at N and resolve cold store access X201',
     Orlop025:'Verify the slide offset and opening height at N against a yard drawing',
     Orlop026:'Trace the access down from G independently of the after tunnel escape'
   }[id]
   if(id==='Orlop022')flags.push('S516 · use X1855 stair to G · hatch cover remains closed')
   else if(id==='Orlop024')flags.push('S519 · return via X1857 and X1856 to port stair X1855 · closed hatch cover')
   else if(id==='Orlop025')flags.push('S520 · return through X174 to the port stair · cargo cover closed')
   else if(id==='Hold004')flags.push('S521 · return through the reserve doors · cargo cover closed')
   else if(access318)flags.push('S318 · closed hatch cover · inspection only · no crew exit fitted')
   const shelter362=id==='D006'
   if(shelter362)components.push('Aft return and two glazed side lights · ownership inferred')
   const core363=/^D16[0-8]$/.test(id)||id==='D011'
   const cabins364=/^D(05[12]|169|17[0-9]|180)$/.test(id)
   const aft365=/^D(09[5-8]|18[1-9]|19[0-6])$/.test(id)
   const fore367=/^D(19[789]|200)$/.test(id)
   const inner368=/^D20[1-4]$/.test(id)
   const bath378=['D211','D212'].includes(id)
   const pair374=['D207','D208','D209','D210'].includes(id)
   const stern370=['D205','D206'].includes(id)
   const peak370=bath378||pair374||stern370||id==='D059'
   const hatch370=['D093','D094','D054','D086'].includes(id)
   const bank=cabins364||aft365||fore367||inner368
   if(id==='D183')components.push('S371 · two port stacks, four places · comparative mark')
   if(bank)components.push('S373 · Olympic washstand fittings and door plates · layout estimated')
   if(id==='D037')components.push('S372 · two steam emergency sets · placement inferred')
   if(bath378)components.push('S378 · bath labels on comparative D sheet · lateral door and tub location inferred')
   if(['D188','D196'].includes(id))components.push('S376 · entrance offset corrected · four-berth alternative unconfirmed')
   if(pair374)components.push('S374 · transverse iron berths and tank washstand · port occupancy comparative')
   if(stern370)components.push('S370 · opposed iron berths and tank washstand · occupancy uncertain')
   if(id==='D104')components.push('S369 · separate room with working doorway · use unknown')
   if(hatch370)components.push('Hatch projection · no passenger floor')
   const fitted363=core363&&!['D011','D164','D168'].includes(id)
   if(shelter362)components.push('S366 · trunk angles, guards, knees and unlit fittings · profiles inferred')
   if(bank)components.push((fore367?'S367':inner368?'S368':cabins364?'S364':'S365')+' · '+(name.includes('bath')?'tub and taps':'berths and curtain rail')+' · washstand and mirror')
   if(fitted363)components.push('S363 · forward sanitary group · working approach and fitted boundaries')
   const bank361=d==='D'&&/^D-[1-8]$/.test(name)
   const cabin357=d==='D'&&/^D-([1-9]|10|11|12|38|39|40|41)$/.test(name)
   const pair357=d==='D'&&['D-38','D-39','Forward crossway between alleys'].includes(name)
   const bank360=d==='D'&&/^D-(9|10|11|12)$/.test(name)
   if(bank361)components.push((/^D-[78]$/.test(name)?'Two beds and a folded upper':'Two lower beds')+' · basin and fitted storage')
   else if(bank360)components.push('Two beds and a folded upper · basin and fitted storage')
   else if(cabin357)components.push(pair357?'Two beds and a folded upper · basin, wardrobe and dressing table':'Berth and settee · basin, wardrobe and dressing table')
   const crossing353=d==='D'&&(['D007','D008','D009','D010','D065'].includes(id)||name==='D-40'||name.startsWith('Forward crossway')||pair357)
   if(crossing353)flags.push('S353 · forward crossway and D-40 fitted · all adjacent entrances fitted')
   if(pair357)flags.push('S357 · D-38 and D-39 · paired berths outboard · pillow ends and hardware inferred')
   const notch346=['D144','D065','D066','D084','D008','E088','E053'].includes(id)
   if(notch346)flags.push('S346 · D-41 and racquets stair · landing and furniture dimensions inferred')
   const taper345=['D107','D109','D113','D115'].includes(id)||d==='D'&&/^D-(16|17|20|21|24|25|28|29)$/.test(name)
   if(taper345)flags.push('S345 · outer lining fitted to the hull · door centres and hinge hands inferred')
   if(id==='C075')components.push('S355 · stock and tillers coaxial · tooth dimensions and full stock height unresolved')
   const steering354=['C072','C074','C075'].includes(id)
   if(steering354)components.push('S354 · steering partition projection · door side disputed · tunnel landing unknown')
   const after349=['D055','D056','D057','D058','R36-317','R36-318'].includes(id)
   if(after349)components.push('S349 · paired after stair doors and D support · bath and ladder access unresolved')
   const boundary337=['D007','D008','D011','D012','D013','D014'].includes(id)||d==='D'&&/^D-3[4-7]$/.test(name)
   if(boundary337)flags.push('S337 · D-34 to D-37 and bath reserve end at 48.69 m · entrance arches fitted')
   const observations=[local?'S97 · '+local[8]+' m from local start · return tested at 1×, 3× and 6×':'',walk93?'S93 · '+walk93[8]+' m from second-class stair · return tested at 1×, 3× and 6×':'',...(c?[c[9],c[11]]:[]),...components,...(fixtures||[]).map(([k,n])=>n+' × '+k),...flags].filter(Boolean).join(' · ')
   const status=[candidate?'Pass':'Partial',!a||c||medical608||cabin357||bank||core363||id==='D104'||peak370||hatch370||forward427||branch427||outer438||inner438||crew438||branch438?'Partial':'Open',
     route==='Void'?'N/A':(!a||a[17]||['Main route group','Separate route sample','Flight sampled','Standing point only'].includes(route))?'Partial':'Open',
     route==='Void'?'N/A':c?.[9]||fixtures?.length||components.length?'Partial':'Open',
     (components.length||lining150)?'Partial':'Open','Open']
   const prior=c?c[10]:a?a[11]:id.startsWith('R36-')?'rooms36 · inventory65':d==='A'?'14b · White Star Line · inventory65':'B plan · inventory65'
   if(id==='G014'||[180,181,316].includes(lowerNumber))components.push('S174 · transverse sorting cases and registered letters · gate position inferred')
   if([180,181].includes(lowerNumber))components.push('S162 · sea post case and bag stand · registered letters division uncertain')
   if([232,245].includes(lowerNumber))components.push('S162 · first-class baggage · fitted racks inferred')
   if(lowerNumber>=210&&lowerNumber<=214)components.push('S163 · forward sanitary trial superseded by S462')
   if(id==='Hold017')components.push('S164 · heater valve chest · scale inferred')
   if(id==='Orlop025')components.push('S165 · brine circuits inferred')
   if([223,224,225,226,236,237,238,239].includes(lowerNumber))components.push('S166 · K to M store and shop fixtures · paired oil tank groups · transverse offsets inferred')
   if([253,254].includes(lowerNumber))components.push('S167 · linen workroom trial · partition, frames and bins inferred')
   if(lowerNumber===255)components.push('S170 · clothes pressing room · worktable inferred')
   if(lowerNumber>=312&&lowerNumber<=315)flags.push('S170 · paired plan · service passage and thresholds fitted · berths unresolved')
   if(lowerNumber===256||id==='F029')components.push('S170 · twin steward entries · incomplete berth count · head ends inferred')
   if(lowerNumber===257)components.push('S170 · cooks · door and berth directions provisional')
   if(lowerNumber===209)components.push('S171 · seamen · tier arrangement provisional · pillow direction inferred')
   if(lowerNumber>=282&&lowerNumber<=291)flags.push('S173 · after landing enclosures checked · use and boundaries provisional')
   if(id==='Hold018')components.push('S172 · evaporator grid doors · installed offsets inferred')
   if(id==='Hold018')components.push('S168 · Dual pump beam and cylinder · installed offsets inferred')
   if([282,285].includes(lowerNumber))flags.push('S169 · centreline strip reserved · compartment purpose unknown')
   if(lowerNumber>=246&&lowerNumber<=252)components.push('S175 · court passage width trial · bed directions unresolved')
   if([177,178,179,215,216,217].includes(lowerNumber))components.push('S176 · No. 2 hatch · transverse stack trial · plan divisions unresolved')
   if(id==='Hold017')components.push('S177 · main feed pump pairs · lever and pipe functions unresolved')
   if([8,50,127].includes(lowerNumber))components.push('S178 · after lining returns · conservative rectangular clearance retained')
   if(lowerNumber>=292&&lowerNumber<=297)components.push('S179 · forward watch · trial tier layout')
   if(lowerNumber>=298&&lowerNumber<=304)components.push('S180 · casing rooms · fittings provisional')
   if(lowerNumber>=305&&lowerNumber<=311)components.push(lowerNumber===311?'S181 · fore and aft tier · foot access only · basin unknown':'S181 · service racks · assignment unresolved')
   if(/^B(0[1-9]|10)$/.test(id))components.push(['B07','B08'].includes(id)?'S182 · forward accommodation enclosure':'S182 · forward accommodation · fixed glazing trial')
   if(['C167','C168','C169','C170'].includes(id))components.push(['C167','C168'].includes(id)?'S183 · heater and lining · position inferred':'S183 · lining · heater location unresolved')
   if([302,303].includes(lowerNumber))components.push('S184 · four-place rooms · opening stations fitted')
   if(id==='Hold017')flags.push('S185 · pumps shown in central aisle · period account places them in the wings')
   if(/^B([0-4][0-9]|50|BATH[PS]|WC[PS]|TUB[PS]|WARD[PS]|PANS)$/.test(id))components.push('S186 · forward partition and overhead fit')
   if(['C271','C306'].includes(id))components.push('S187 · centreline heater trial · outboard entrance pivots')
   if(['G038','G039','G041','G069','G070'].includes(id))components.push('S188 · workshop and stores · stair landing alignment trial')
   if(['Hold017','Hold018'].includes(id))components.push('S189 · feed and control tank supports · inferred construction')
   if(/^B(16|17|22|23|28|29|34|35|40|41|44|45|48|49)$/.test(id))components.push('S190 · forward side windows · fixed glazing')
   if(id==='B44'||id==='B45')flags.push('S190 · light at 49.10 m crosses partition · backed')
   if(['C271','C306'].includes(id))components.push('S191 · opposed lower berths · comparative plan · pillow ends inferred')
   if([223,224,236,237].includes(lowerNumber)||['G038','G041'].includes(id))components.push('S192 · transverse engineer store doors · inferred swing')
   if(id==='Hold017')components.push('S193 · auxiliary condenser and platform · supports inferred')
   if(['B57', 'B58', 'B59', 'B60', 'B63', 'B64', 'B65', 'B66', 'B69', 'B70', 'B71', 'B72', 'B75', 'B76', 'B77', 'B78', 'B81', 'B82', 'B83', 'B84', 'B87', 'B88', 'B89', 'B90', 'B93', 'B94', 'B95', 'B96'].includes(id))components.push('S194 · B side glazing · fixed sash trial')
   if(['C270','C305'].includes(id))components.push('S195 · dressing table and opposed lower beds · berth arrangement comparative')
   if(['R36-224','G038'].includes(id))components.push('S196 · brine return room · tank positions unresolved')
   if(id==='Hold018')components.push('S197 · 18 inch bilge branches · individual circuits unresolved')
   if(['B89','B90','B98'].includes(id))components.push('S198 · stepped reveals · jamb forms fitted')
   if(['C129','C130','C131','C087','C088','C089'].includes(id))components.push('S199 · C-1 to C-6 · paired berths and basin trial')
   if(['R36-224','G038'].includes(id))components.push('S200 · port paint store · G plan comparison')
   if(id==='Hold017')components.push('S201 · feed and hotwell wings · plate VIII · service flats inferred')
   if(['B024','B025','BSTRIPP','BSTRIPS'].includes(id))components.push('S202 · narrow divisions · use unknown')
   if(['C132','C090'].includes(id))components.push('S203 · C-7 and C-8 · three-berth trial')
   if(['Hold003','Hold004','Orlop022','Orlop024','Orlop025','Orlop026','Lower002'].includes(id))components.push(stores519||refrigerator520||coal521?'S204 · hold frames and lining':'S204 · hold frames and lining · inspection only')
   if(id==='Hold017')components.push('S205 · control tanks by the hotwell pumps · working levels unknown')
   if(['B93','B94','B95','B96'].includes(id))components.push('S206 · door hands and alley steps · offsets fitted')
   if(['C134','C092'].includes(id))components.push('S207 · fore passage entrance · berth arrangement comparative')
   if(id==='Orlop025')components.push('S208 · cold store lining · thickness estimated')
   if(['Hold017','Orlop020','G038','R36-224'].includes(id))components.push('S209 · port refrigeration · Plate VIII and comparative G room · connections incomplete')
   if(['B97','B98'].includes(id))components.push('S210 · folding berth bearings · fitted brackets')
   if(['C134','C092'].includes(id))components.push('S211 · open bed ends · figure 109 comparison')
   if(['R36-224','G038','Orlop020'].includes(id))components.push('S212 · insulated recess and open returns · pipe locations estimated')
   if(id==='Hold017')components.push('S213 · feed filter pairs · Plate VIII and figure 65 · offsets fitted')
   if(['C134','C092'].includes(id))components.push('S214 · upper berth supports and washstand racks · comparative hardware')
   if(['Boat034','A033','B011','C017','D013','E054','E055','F032','F033'].includes(id))components.push('S215 · forward stair audit · lift screens on A through E only')
   if(['E082','E083','E084','F039','F041','E067','E068'].includes(id))components.push('S216 · tested approach only · passage unresolved')
   if(id==='Hold017')components.push('S217 · Hall drives · independent operation documented, shaft division estimated')
   if(['A033','B011','C017','D013','E054'].includes(id))components.push('S218 · three working lifts · guided transfer')
   if(['C092','C134','C093','C135','C094','C136'].includes(id))components.push('S221 · bath and WC · 1.04 m branch unresolved')
   if(id==='A033')components.push('S222 · clock panel emblems · Olympic comparison')
   if(['E081','E082','E083','E084'].includes(id))components.push('S223 · stair and passage returns · keep locker assignments provisional')
   if(id==='Hold017')components.push('S224 · Hall plate and covers · figure 72 comparison')
   // Link later field studies without promoting a partially surveyed room.
   const studies=[]
   if(forward427||branch427)studies.push('S427','S428','S429','S430')
   if(outer438||forward427)studies.push(...(['E-4','E-8','E-17','E-19'].includes(name)?['S440']:[]),['E-4','E-6','E-8','E-10','E-17','E-19','E-21'].includes(name)?'S441':'S442','S443')
   if(watch452||annex452||landing452)studies.push('S452')
   if(watch452||annex452||wash454)studies.push('S453')
   if(wash454)studies.push('S454')
   if(watch448||route448)studies.push('S448')
   if(watch448||wash450)studies.push('S449')
   if(wash450)studies.push('S450')
   if(fore476||id==='G079')studies.push('S476')
   if(stern477||['G088','G093','R36-347','R36-352'].includes(id))studies.push('S477')
   if(door478||fore476)studies.push('S478')
   if(central472||path472)studies.push('S472')
   if(lights473)studies.push('S473')
   if(central472||['R36-248','R36-249'].includes(id))studies.push('S474')
   if(route468||bank468)studies.push('S468')
   if(baggage469)studies.push('S469')
   if(after485)studies.push('S485')
   if(fit486)studies.push('S486')
   if(inner492)studies.push('S492')
   if(outer493)studies.push('S493','S496','S497')
   if(press498)studies.push('S498')
   if(press494)studies.push('S494')
   if(mail518)studies.push('S518')
   if(refrigerator520)studies.push('S520')
   if(coal521)studies.push('S521')
   if(store526)studies.push('S526')
   if(baggage529)studies.push('S529')
   if(refit543)studies.push('S542','S543')
   if(id==='E070')studies.push('S544')
   if(refit545)studies.push('S545')
   if(['Hold020','F068','G062','E070'].includes(id))studies.push('S552')
   if(id==='E073')studies.push('S553')
   if(['Orlop005','Orlop006','Orlop007'].includes(id))studies.push('S556')
   if(id==='E070')studies.push('S551')
   if(id==='Hold020')studies.push('S549')
   if(['E072','E073','E074'].includes(id)||name==='After starboard cabin bay')studies.push('S550')
   if(['E074','E073'].includes(id)||name==='After starboard cabin bay')studies.push('S558')
   if(['F068','G062','Hold020'].includes(id))studies.push('S557')
   if(['Orlop002','Lower002','Hold002'].includes(id))studies.push('S563')
   if(['Orlop003','Hold003'].includes(id))studies.push('S564','S601')
   if(['Orlop003','Hold003'].includes(id))studies.push('S626')
   if(id==='Orlop001')studies.push('S631')
   if(['Orlop003','Hold003'].includes(id))studies.push('S633')
   if(['C052','C053'].includes(id))studies.push('S634')
   if(id==='Orlop001')studies.push('S628')
   if(id==='C011')studies.push('S627','S630')
   if(['G005','F089','E120'].includes(id))studies.push('S601')
   if(turbine565)studies.push('S565')
   if(['Orlop004','Orlop006','G007'].includes(id))studies.push('S568')
   if(['Hold002','Lower002','Orlop002'].includes(id))studies.push('S567')
   if(['E015','E067','R36-371'].includes(id))studies.push('S569')
   if(['Orlop026','Hold021'].includes(id))studies.push('S570')
   if(['Orlop025','Hold020','G062','F068'].includes(id))studies.push('S571')
   if(['Orlop005','Orlop007'].includes(id))studies.push('S577','S617')
   if(id==='G014'||[180,181,316].includes(lowerNumber))studies.push('S621')
   if(['Hold014','Hold023','R36-372'].includes(id))studies.push('S578')
   if(['Orlop020','Hold017'].includes(id))studies.push('S573')
   if(['Orlop008','Orlop010','Orlop012','Orlop014','Orlop016','Orlop018','Hold005','Hold007','Hold009','Hold011','Hold013','Hold015'].includes(id))studies.push('S574')
   if(['Orlop025','Hold020','G062','F068'].includes(id))studies.push('S575')
   if(['Hold006','Hold024','R36-373'].includes(id))studies.push('S579')
   if(['Orlop002','Lower002','Hold002','C360'].includes(id))studies.push('S580')
   if(['Hold017','Orlop020'].includes(id))studies.push('S581')
   if(['Hold012','Hold025','R36-374'].includes(id))studies.push('S583')
   if(['Hold017','Orlop020'].includes(id))studies.push('S584')
   if(['Hold004','Orlop006'].includes(id))studies.push('S585')
   if(['Hold007','Hold008','Hold026','Orlop010','Orlop011','R36-375'].includes(id))studies.push('S586')
   if(['Hold007','Hold008','Hold009','Hold010'].includes(id))studies.push('S588')
   if(baggage529)studies.push('S589')
   if(['Hold017','Orlop020'].includes(id))studies.push('S590','S595')
   if(['Hold005','Hold006','Hold011','Hold012','Hold013','Hold014'].includes(id))studies.push('S591')
   if(['Hold009','Hold010','Orlop012'].includes(id))studies.push('S593')
   if(['Hold004','Orlop006'].includes(id))studies.push('S594')
   if(['D080','C379','C259','Orlop026'].includes(id))studies.push('S613')
   if(['C045','C046','C052','C053','C054','C055','C057','C259','C379','D080'].includes(id))studies.push('S618')
   if(['D006','Orlop003','Hold003','Orlop006','Hold004'].includes(id))studies.push('S611')
   if(['D006','G008','Orlop006','Hold004'].includes(id))studies.push('S615')
   if(['C011','C361','C362'].includes(id))studies.push('S616')
   if(['Hold006','Hold008','Hold010','Hold012','Hold014','Orlop017'].includes(id))studies.push('S620')
   if(id==='C214')studies.push('S619')
   if(id==='Orlop006')studies.push('S612')
   if(['Lower002','Orlop002','Hold002'].includes(id))studies.push('S596')
   if(['Orlop002','Hold002','Lower002'].includes(id))studies.push('S622')
   if(['C052','C053'].includes(id))studies.push('S623')
   if(['Hold019','Hold020','Hold021'].includes(id))studies.push('S624')
   if(['Hold009','Hold010','Orlop012','Orlop013','G028'].includes(id))studies.push('S597')
   if(id==='Orlop020')studies.push('S598')
   if(id==='G038')studies.push('S600')
   if(['G038','G039'].includes(id))studies.push('S603')
   if(id==='Orlop026')studies.push('S602','S605','S608')
   if(['Hold019','Hold020','Hold021'].includes(id))studies.push('S609')
   if(['D006','Orlop003','Hold003'].includes(id))studies.push('S607')
   if(['D006','G008','Orlop006','Hold004'].includes(id))studies.push('S610')
   if(id==='Orlop026')studies.push('S559')
   if(['Orlop027','Hold022'].includes(id))studies.push('S561')
   if(['Orlop001','Lower001','Hold001'].includes(id))studies.push('S562')
   if(cover546)studies.push('S546')
   if(shaft540)studies.push('S540')
   if(cargo541)studies.push('S541')
   if(id==='Orlop021')studies.push('S539')
   if(grate528)studies.push('S528')
   if(upperStudy)studies.push('S'+upperStudy)
   if(return530)studies.push('S530')
   if(peak523)studies.push('S523')
   if(stores519)studies.push('S519')
   if(gate512)studies.push('S512')
   if(lights513)studies.push('S513')
   if(lobby514)studies.push('S514')
   if(provision516)studies.push('S516')
   if(gate508)studies.push('S508')
   if(light509)studies.push('S509')
   if(id==='B016')studies.push('S510')
   if(['B017','B018'].includes(id))studies.push('S614')
   if(gate504)studies.push('S504')
   if(linen505)studies.push('S505')
   if(id==='Boat016')studies.push('S506')
   if(gate500)studies.push('S500')
   if(tanks501)studies.push('S501')
   if(id==='C079')studies.push('S502')
   if(gate488)studies.push('S488')
   if(lights489)studies.push('S489')
   if(grip490)studies.push('S490')
   if(stair484)studies.push('S484','S485')
   if(route468||bank468)studies.push('S480')
   if(lights481)studies.push('S481')
   if(bank468)studies.push('S482')
   if(passage464||cabins464)studies.push('S464')
   if(lining465)studies.push('S465')
   if(fit466)studies.push('S466')
   if(sea460||route460)studies.push('S460')
   if(sea460||sanitary462)studies.push('S461')
   if(sanitary462)studies.push('S462')
   if(crew451)studies.push('S451')
   if(approach456||crew451)studies.push('S456')
   if(crew451||wash458)studies.push('S457')
   if(wash458)studies.push('S458')
   if(peak445)studies.push('S445')
   if((forward427||outer438)&&['E-1','E-2'].includes(name))studies.push('S446')
   if((forward427||outer438)&&['E-3','E-5','E-7','E-9','E-16','E-18','E-20'].includes(name))studies.push('S444')
   if(study438)studies.push('S438',...(outer438||branch438?['S436']:inner438||crew438?['S437']:[]))
   if(id==='Hold021'){
     studies.push('S340')
     components.push('S340 · after tunnel to P · fitted starboard footway · steering climb unresolved')
   }
   if(id==='Orlop026'){
     studies.push('S338')
     studies.push('S632')
     components.push('S632 · four pairs of side webs estimated · closed hatch · ladder unresolved')
     components.push('S338 · cargo end fitted from profile · full-width division inferred')
   }
   if(access318)studies.push('S318')
   if(['Boat034','Boat037','A033','B011','B016','C017','D013','E054','E055'].includes(id))studies.push('S274')
   if(['D015','D043','D081'].includes(id))studies.push('S275')
   if(['B024','B025'].includes(id))studies.push('S276','S280')
   if(/^B0(2[6-9]|6[4-9])$/.test(id))studies.push('S328')
   if(id==='B028')studies.push('S330')
   if(['E054','E055','F032','F033'].includes(id))studies.push('S277')
   if(['Boat034','A033','B011','C017','D013','E054'].includes(id))studies.push('S278')
   if(['D021','D061','D062'].includes(id))studies.push('S279')
   if(['Boat034','Boat037','E054','F032'].includes(id))studies.push('S281')
   if(['Boat055','Boat057','Boat095'].includes(id))studies.push('S282')
   if(['D044','D045','D046','D048'].includes(id))studies.push('S283')
   if(['B006','B007','B008','B009','B010','B011','B012','B013'].includes(id))studies.push('S284','S285')
   if(['A026','A027','A028','A029','A030','A031','A032'].includes(id))studies.push('S286')
   if(/^A-(?:[1-9]|[12]\d|3[0-5])$|^A0(?:2[6-9]|3[0-3])$/.test(id))studies.push('S289')
   if(['F042','F043','F045','F046'].includes(id))studies.push('S287')
   if(['D081','D043'].includes(id))studies.push('S288')
   if(['F020','F021','F029'].includes(id))studies.push('S290')
   if(/^D(00[789]|010|10[5-9]|11[0-6])$/.test(id))studies.push('S320')
   if(d==='D'&&/^D-(1[4-9]|2[0-9]|3[0-7])$/.test(name)){
     studies.push('S291','S331','S332')
     components.push('S332 · two lower berths, folded upper, basin, dressing table and storage · working approaches tested')
   }
   if(boundary337)studies.push('S334','S337')
   if(id==='C075')studies.push('S355')
   if(steering354)studies.push('S354')
   if(after349)studies.push('S349')
   if(crossing353)studies.push('S353')
   if(shelter362||bank361)studies.push('S362')
   if(shelter362)studies.push('S366')
   if(core363)studies.push('S363')
   if(cabins364)studies.push('S364')
   if(aft365)studies.push('S365')
   if(id==='D183')studies.push('S371')
   if(bank)studies.push('S373')
   if(id==='D059')studies.push('S372')
   if(['D037','D059'].includes(id))studies.push('S377')
   if(['D188','D196'].includes(id))studies.push('S376')
   if(bath378)studies.push('S378')
   if(bank)flags.push('Study labels only · door swing and fittings inferred')
   if(id==='D164')flags.push('Port recess · use unknown')
   if(bank361)studies.push('S361')
   if(bank360)studies.push('S360')
   if(pair357)studies.push('S357')
   if(notch346)studies.push('S346')
   if(taper345)studies.push('S345')
   if(/^D(11[7-9]|12[0-5])$/.test(id))studies.push('S291','S326')
   if(/^D(099|10[0-3])$/.test(id))studies.push('S324')
   if(/^D(099|10[0-4]|011|065|084)$/.test(id))studies.push('S291','S316')
   else if(['D007','D008','D009','D010'].includes(id))studies.push('S291')
   if(['D007','D008','D009','D010','D011','D013','D065','D066','D084','E088'].includes(id))studies.push('S299')
   if(['D049','D050','D051','D052','D053','D054','D085','D086'].includes(id))studies.push('S301','S306')
   if(/^D0(49|50|51|52|8[7-9]|9[0-8])$/.test(id))studies.push('S307','S308')
   if(['D087','D088'].includes(id))flags.push('S308 · forward passage closure unresolved')
   if(fore367||['D093','D094'].includes(id))studies.push('S367')
   if(inner368||['D054','D085','D086'].includes(id))studies.push('S368')
   if(['D011','D104'].includes(id))studies.push('S369')
   if(peak370||id==='D058')studies.push('S370')
   if(id==='D059')flags.push('S370 · access at D and function unresolved · store on E')
   if(pair374){studies.push('S374');flags.push('S374 · room numbers, mirrored occupancy and furniture arrangement uncertain')}
   if(stern370)flags.push('S370 · extent and capacity inferred')
   if(id==='D011')flags.push('S363 · sealed trunk · service access unresolved')
   if(['A033','B011','C017','D013','E054','E055'].includes(id))studies.push('S292')
   if(/^A-\d+$/.test(id))studies.push('S293')
   if(['E054','E055','F032'].includes(id))studies.push('S294')
   if(['A051','A053','A054','A057','A077'].includes(id))studies.push('S325')
   if(['A008','A036','A037'].includes(id))studies.push('S295')
   if(['D013','D015'].includes(id))studies.push('S297')
   if(['E054','E055','F032'].includes(id))studies.push('S298')
   if(['E011','F020','F021','F030'].includes(id))studies.push('S300')
   if(['C017','B016','B011'].includes(id))studies.push('S302')
   if(['F022','F023','F032','F033','F076'].includes(id))studies.push('S303')
   if(['C017','B016','B011'].includes(id))studies.push('S304')
   if(['F022','F023','F032','F033','F076'].includes(id))studies.push('S305')
   if(id==='C017'||/^C-(3[4-9]|[45][0-9]|6[012])$/.test(id))studies.push('S309')
   if(['F020','F021','F022','F023','F030','F032','F033','F076'].includes(id))studies.push('S310')
   if(['F022','F023','F024','F026','F028','F032','F033','F036','F075','F076'].includes(id))studies.push('S314')
   if(['F033','F034','F035','F036','F037','F080','F081','F082','F083'].includes(id))studies.push('S322')
   if(['F021','F023','F030','F033','F080'].includes(id))studies.push('S327')
   if(['F007','F011','F079'].includes(id))studies.push('S333')
   if(['F007','F011','F013','F020','F021','F030','F039'].includes(id))studies.push('S329')
   if(['C001','D001','E001'].includes(id))studies.push('S311')
   const evidence=[prior,...studies,review239?'S239':'',...['S150','S151','S152','S153','S154','S155','S156','S157','S158','S159','S160','S161','S162','S163','S164','S165','S166','S167','S168','S169','S170','S171','S172','S173','S174','S175','S176','S177','S178','S179','S180','S181','S182','S183','S184','S185','S186','S187','S188','S189','S190','S191','S192','S193','S194','S195','S196','S197','S198','S199','S200','S201','S202','S203','S204','S205','S206','S207','S208','S209','S210','S211','S212','S213','S214','S215','S216','S217','S218','S221','S222','S223','S224'].filter(tag=>[...flags,...components].some(n=>n.startsWith(tag))),local?'S97':'',walk93?'S93':'',local||walk93?'S101':'',study?'S67':'',...['S68','S71','S72','S75','S76','S78','S79','S80','S82','S83','S84','S86','S87','S88','S90','S91','S92','S94','S95','S96','S98','S99','S100','S102','S103','S104','S106','S107','S108','S109','S110','S111','S112','S113','S114','S115','S116','S117','S118','S119','S120','S121','S122','S123','S124','S125','S126','S127','S128','S129','S130','S131','S132','S134','S135','S136','S138','S139','S140','S142','S143','S144','S146','S147','S148'].filter(tag=>components.some(n=>n.startsWith(tag))),passage133?'S133':'',landing137?'S137':'',stairs141?'S141':'',entrance145||review145?'S145':'',entrance149?'S149':'',id==='R36-113'?'S147':'',['R36-141','R36-142'].includes(id)?'S146':''].filter(Boolean).join(' · ')
   const scope=stair484||fore476?'Titanic comparison · capacities and dimensions provisional':stern477?'Shell drawing · fitted lining':central472||path472?'Titanic comparison · central room partitions and doors estimated':lights473?'G Deck · opening through fitted lining':route468?'Comparative G · forward passage fitted':bank468?'Inquiry compartment total · trial divisions':baggage469?'Comparative G · lining offsets fitted':passage464?'Comparative F · passage dimensions estimated':lining465||fit466?'Inquiry · third class · room fit provisional':sea460?'Inquiry complement · comparative boundaries and trial racks':route460?'Approach estimated around hatch and stairs':sanitary462?'Comparative E · fixture count provisional':wash458?'Comparative G · wash place provisional':approach456?'Comparative G · landing fitted':
     watch452?'Inquiry F · comparative watch arrangement':annex452?'Comparative F · assignment disputed':landing452?'Comparative F · landing fitted':wash454?'Comparative F · sanitary fit provisional':
     crew451?'Inquiry accommodation and Q4928 · arrangement estimated':wash450?'Comparative E · sanitary fit provisional':
     route448||watch448?'Inquiry and comparative E · fitted turn and boundaries':peak445?'British inquiry and exhibit 14b · step reconstructed · ladder axes inferred':study438&&!allocation438?'White Star 004 · registered rooms and passages · fitted geometry':forward427||branch427?'White Star plan 004 · branch order and numbered cabins · fitted stations':
     allocation438?'Inquiry · aggregate class count only':peak370?'Inquiry, court profile and comparative D plate · after accommodation and lower store':
     id==='D104'?'Love 006 · compartment entrance · use unknown':
     hatch370?'Projected cargo opening · no passenger entrance':bank?'Comparative D plate · local labels and fitted partitions · Olympic furnishing comparison':
     core363?'Love 006 and D plate · compartment layout and fitted openings':shelter362?'Inquiry · promenade and ladderways · comparison plate and fitted boundary':cabin357?'Love 006 · berth marks, door and fixture positions':studies.includes('S289')&&id!=='A033'?'Forward A Deck · provisional layout and working passages':studies.includes('S282')?'Plan outline and working entrance, contents unverified':a?a[10]:'Fitted plan and selected probes'
   const gap=[
     studies.includes('S290')||studies.includes('S300')?'Check the two disputed port crossings against the starboard pair':'',
     studies.includes('S291')?'Check individual cabin partitions and entrances along the fitted D alleys':'',
     studies.includes('S337')?'Verify the wall station and arch profiles against a dimensioned section':'',
     id==='D013'?'Confirm the exact D riser count, divider and piano position':'',
     ['E054','E055'].includes(id)?'Confirm E landing details and the provisional lift approach beside E-26 and E-27':'',
     a?a[15]:'Confirm partitions, fixtures and individual access',study?.[10],
     tested?.unconfirmed.length?'Unconfirmed approach · '+tested.unconfirmed.join(', '):tested?'Confirm individual positions and working clearances':'',
     ice.includes(id)?'Confirm ice can type, quantity and piping':''].filter(Boolean).join(' · ')
   const next=door478?'Confirm the compact pull and hinge pattern':stern477?'Check the two angled sleeves against lining details':stair484||fore476||central472||path472?'Reconcile the remaining three rooms and 16 places':lights473?'Verify the lining section and working sightlines':route468?'Verify landing dimensions and branch alleys':bank468?'Reconcile all 26 rooms and 106 places before placing more berths':baggage469?'Verify lining and glazing sections':passage464?'Resolve C bulkhead alignment':lining465||fit466?'Verify compartment assignments and berth plan':sea460?'Verify tier plan and pillow directions':route460?'Confirm landing and hatch clearance':sanitary462?'Verify fixture runs and entrances':wash458?'Verify room function and fittings':approach456?'Check landing dimensions against the stair section':
     watch452?'Locate remaining 25 places and check tier spacing':annex452?'Reconcile the starboard label with the G allocation':landing452?'Verify the landing and door hands':wash454?'Confirm closet count and plumbing':
     crew451?'Verify the stepped partition and locate 13 outstanding places':wash450?'Verify sanitary fixture types and count':
     watch448?'Locate 48 outstanding trimmers’ places':route448?'Verify hatch enclosure and door hands':peak445?'Check the ladder axes and crew partitions against the chain locker section':crew438?'Find a contemporary stewardess room inventory':
     study438&&!allocation438?'Verify fitted returns and doorway hands against a yard drawing':
     allocation438?'Locate the eight alternate rooms on a dated sailing allocation':
     forward427||branch427?'Verify station offsets, doorway hands and the narrow returns against a yard drawing':
     id==='D059'?'Seek a section through the centre enclosure before adding any D stop to the C–E ladder':
     bath378?'Verify bath threshold and service connections':pair374?'Check starboard numerals and the transverse berth fit':stern370?'Verify stern breadth, berth count and the two doorway offsets':
     id==='D104'?'Identify the compartment forward of D-43 before fitting furniture':
     hatch370?'Check coaming and deck opening against a yard section':bank?'Check room assignments, berth count, basin positions and swings against Titanic yard details':
     core363?(id==='D011'?'Trace service access to the trunks':id==='D164'?'Identify the use of the port recess':'Confirm doors, swing and fixtures against a sanitary plan'):shelter362?'Check the two aft light assignments and partition station, guard profiles and branch wiring':cabin357?'Check hinge hand, mirror profiles and pillow ends against yard details':bank353?'Fit the printed entrances and verify each clear width and hinge':
     studies.includes('S332')?'Check hinge hand, partitions, pillow ends and cabinet widths against yard evidence':
     id==='A077'?'Trace a tank room entrance on an independent plan':
     studies.includes('S325')?'Confirm the stewards’ return and the positions of the starboard doors':
     studies.includes('S289')&&type==='Room'?'Check furniture symbols on the White Star plan against the room dimensions':
     ['B064','B065','B066'].includes(id)?'Confirm locker closures, internal shelves and clear widths':
     ['B027','B029','B067','B068','B069'].includes(id)?'Check casing and duct limits in section. No passage established':
     ['A030','A032'].includes(id)?'Resolve bath partitions, service entries and fixtures':
     ['A026','A027','A028','A029'].includes(id)?'Check jamb positions and the L recesses against the next independent section':
     upperReview?upperReview:turbine565?'Verify the electrical store exit and its connection to the port passage':
     id==='Hold002'?'Check the proposed ladder against the narrow tank top. The projected line leaves the hull.':
     id==='Orlop002'?'Locate an opening to the hold independently of the crew spirals':
     id==='Orlop003'?'Confirm the ladder position, hatch alignment and height of the plate above the crew passage':
     transfer530?transfer530:peakReview523?peakReview523:id==='Orlop007'?'Confirm the hand of the mail stair and the boundary beside the specie room':access318?access318:review239?review239[3]:a?actions[route]:flags.some(f=>/review|No interior/.test(f))?'Inspect flagged geometry and threshold':'Review ceiling, walls, access and equipment'
   assert(next,key)
   const citations=peak370?['https://catalog.archives.gov/id/5722336','https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php']:
     hatch370?['https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf']:bank||core363||id==='D104'?['https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf',...(bank?['https://www.rmg.co.uk/collections/objects/rmgc-object-20504','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php']:['https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg'])]:
     shelter362?['https://www.encyclopedia-titanica.org/the-electrical-equipment.html','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php','https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf']:steering354?[url,'https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf']:after349?['https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php']:access318?['https://titanicinquiry.org/lol/depositions/carlisle1.php']:studies.some(i=>['S289','S291','S292','S297','S298','S299','S320','S326','S328','S337','S345','S346','S353','S357','S360','S361'].includes(i))?[url,'https://shiphistory.org/first-class-deck-plan-steamship-titanic/']:c||study&&d==='B'||studies.includes('S282')?[url]:[]
   if((outer438||inner438)&&['E-12','E-17'].includes(name))citations.push('https://www.encyclopedia-titanica.org/cave-list.html')
   if(watch452||annex452||landing452||wash454)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php','https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf')
   if(id==='B016')citations.push('https://catalog.archives.gov/id/5722336')
   if(light509)citations.push('https://titanic-cad-plans.website/wp-content/uploads/2025/01/Titanic2-website.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(lobby514)citations.push('https://catalog.archives.gov/id/5722336')
   if(lights513)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf','https://titanic-cad-plans.website/titanic-plans/')
   if(mail518)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq13Boxhall01.php')
   if(refrigerator520)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php')
   if(coal521)citations.push('https://titanicinquiry.org/lol/depositions/wilding04.php')
   if(peak523)citations.push('https://catalog.archives.gov/id/5722336')
   if(store526)citations.push('https://www.titanicinquiry.org/USInq/AmInq07Hemming01.php')
   if(baggage529)citations.push('https://titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php')
   if(refit543)citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up')
   if(['F068','G062','Orlop006'].includes(id))citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up')
   if(id==='G014'||[180,181,316].includes(lowerNumber))citations.push('https://www.christies.com/en/lot/lot-5093806','https://www.gutenberg.org/cache/epub/79935/pg79935-images.html')
   if(['Orlop005','Orlop007'].includes(id))citations.push('https://dheller.org/Timeline-files/US-Statutes/v35/treaties/UPU-Regulations-1906.pdf#page=30','https://www.titanicinquiry.org/BOTInq/BOTInq13Boxhall01.php')
   if(id==='Orlop006')citations.push('https://www.ggarchives.com/OT/InterestingFacts/1912-09-GuardingGoldAtSea-SteamshipsPreciousCargo.html','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(id==='E073')citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php','https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html')
   if(refit545)citations.push('https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html')
   if(['Lower001','Hold001'].includes(id))citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php')
   if(['Orlop027','Hold022'].includes(id))citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding05.php')
   if(['Orlop002','Hold002','Orlop003'].includes(id))citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up')
   if(['Orlop003','Hold003','G005','F089','E120'].includes(id))citations.push('https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg')
   if(['Orlop002','Lower002'].includes(id))citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php','https://titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up')
   if(['Orlop003','Hold003'].includes(id))citations.push('https://titanicinquiry.org/lol/depositions/wilding04.php')
   if(turbine565)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq06Scott02.php','https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php')
   if(['E015','E067','R36-371'].includes(id))citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up','https://www.titanicinquiry.org/BOTInq/BOTInq05Ranger01.php')
   if(['Orlop025','Hold020'].includes(id))citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php')
   if(id==='Orlop026')citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up')
   if(id==='Orlop026')citations.push('https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf')
   if(id==='E074'||name==='After starboard cabin bay')citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up')
   if(cover546)citations.push('https://rms-titanic.fr/otb/armement/otb_ecoutilles.pdf#page=6')
   if(['Orlop020','Hold017'].includes(id))citations.push('https://www.encyclopedia-titanica.org/refrigerating-installation.html')
   if(['Hold014','Hold023','R36-372'].includes(id))citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n322/mode/1up','https://www.encyclopedia-titanica.org/the-propelling-machinery.html')
   if(shaft540)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php')
   if(cargo541)citations.push('https://upload.wikimedia.org/wikipedia/commons/4/49/UKSRO_1904.pdf#page=179')
   if(grate528)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq10Symons01.php')
   if(upperStudy)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php')
   if(upperStudy===531||upperStudy===532)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php')
   if(upperStudy===535)citations.push('https://titanicinquiry.org/lol/depositions/wilding04.php')
   if(return530)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(baggage529||return530||provision516||mail518||stores519||coal521||refrigerator520||peak523)citations.push('https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up')
   if(gate508||gate504||linen505)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf')
   if(linen505)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(id==='Boat016')citations.push('https://catalog.archives.gov/id/5722336')
   if(gate512||gate508||gate504||gate500)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php','https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html')
   if(tanks501)citations.push('https://titanic-cad-plans.website/titanic-plans/','https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf')
   if(id==='C079')citations.push('https://catalog.archives.gov/id/5722336')
   if(gate488)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php')
   if(press494)citations.push('https://catalog.archives.gov/id/5722336')
   if(press498)citations.push('https://catalog.archives.gov/id/5722336')
   if(outer493)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php')
   if(gate488||lights489||inner492||outer493)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf')
   if(grip490)citations.push('https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg')
   if(stair484||after485||lights489)citations.push('https://titanic-cad-plans.website/titanic-plans/')
   if(fit486)citations.push('https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg')
   if(stair484||fore476)citations.push('https://paullee.com/titanic/g_deck_comp.jpg','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(stern477)citations.push('https://titanic-cad-plans.website/titanic-plans/')
   if(door478)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf')
   if(central472||path472||lights473)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(central472||path472)citations.push('https://paullee.com/titanic/g_deck_comp.jpg')
   if(lights473)citations.push('https://titanic-cad-plans.website/titanic-plans/')
   if(route468||bank468||baggage469)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(bank468||route468)citations.push('https://paullee.com/titanic/g_deck_comp.jpg')
   if(lights481)citations.push('https://titanic-cad-plans.website/titanic-plans/')
   if(bank468)citations.push('https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22')
   if(passage464||lining465||fit466)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(fit466)citations.push('https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22')
   if(sea460||route460||sanitary462)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(crew451||approach456||wash458)citations.push('https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf')
   if(crew451||watch448||route448||wash450)citations.push('https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php',crew451?'https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php':'https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf')
   if(peak445)citations.push('https://www.titanicinquiry.org/BOTInq/BOTInq33Arguments03.php','https://catalog.archives.gov/id/5722336','https://www.titanicinquiry.org/BOTInq/BOTInq30Arguments03.php','https://www.titanicinquiry.org/BOTInq/BOTInq25Archer04.php')
   if(forward427||outer438)citations.push('https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg')
   if(forward427||branch427||study438)citations.push('https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg',
     'https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php')
   if(id==='D037')citations.push('https://www.encyclopedia-titanica.org/the-electrical-equipment.html','https://www.ssrichardmontgomery.com/download/Starting-RMS-Titanic-Rev-21.pdf#page=15')
   if(bank)citations.push('https://www.rmg.co.uk/collections/objects/rmgc-object-20504')
   if(id==='C075')citations.push('https://titanic-cad-plans.website/titanic-plans/',
     'https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html')
   for(const [i,k] of keys.entries()){
     const ref=key+'/'+k,r=reviews.get(ref)
     if(!r)continue
     const [,label,result,sourceURL,check,date]=r
     assert(label===name&&['Pass','N/A'].includes(result)&&/^https?:\/\//.test(sourceURL)&&check&&/^\d{4}-\d\d-\d\d$/.test(date),ref)
     if(i===5)assert(result==='Pass'&&status.slice(0,5).every(s=>['Pass','N/A'].includes(s)),ref)
     status[i]=result
     citations.push(k+' '+date+' '+check+' '+sourceURL)
     reviews.delete(ref)
   }
   const complete=status[5]==='Pass'
   flags.push(complete?'All applicable stages passed':'Remaining work',route)
   if(points.length)flags.push('Access point review')
   for(const [i,k] of keys.entries())if(status[i]!=='N/A')flags.push(k+(status[i]==='Pass'?' passed':' pending'))
   row[10]=[status,route,points.join(' '),evidence,scope,observations,gap,next,citations.join(' · ')]
   table.push([type,id,d,name,...status,...row[10].slice(1)])
 }
 assert.equal(journeys.size,0)
 assert.equal(walks97.size,0)
 assert.equal(schedule.size,0,'Unmatched cabin schedule')
 assert.equal(reviews.size,0,'Unmatched sign-off record')
 assert.equal(unique.size,atlas.spaces.length+atlas.fitted.length)
 publish('progress69',table)
}
