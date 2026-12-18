// Study 269. Full-size coordinates of NARA 5722336 plate 14b.
// Never derive the historical gate or aft wall from the modeled stair.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster,Box3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,clear,floor,views} from './walk.js'

const ft=.3048,fore=125*ft,poop=105*ft,well=50*ft
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const sum=a=>a.reduce((x,y)=>x+y,0),mean=a=>sum(a)/a.length
const range=a=>[Math.min(...a),Math.max(...a)]
const fmt=a=>a.map(v=>v.toFixed(3)).join(' ')
const span=(a,b,start,end)=>x=>start+(a-x)*(end-start)/(a-b)
const fit=points=>{
 const u=mean(points.map(([x])=>x)),v=mean(points.map(([,y])=>y))
 const slope=sum(points.map(([x,y])=>(x-u)*(y-v)))/sum(points.map(([x])=>(x-u)**2))
 const fn=x=>v+slope*(x-u)
 const rms=Math.sqrt(mean(points.map(([x,y])=>(y-fn(x))**2)))
 return {fn,rms,slope,offset:fn(0)}
}
// A, B and C. Outer limits of each casing and fan group, then
// the second-class lift. No target from the Grand enters this fit.
const ties=[
 [9333,9323,9311],[8753,8744,8735],[7305,7288,7287],
 [6460,6440,6440],[5891,5870,5861],[4024,4013,4013]
]
const transfers=[1,2].map(i=>{
 const p=ties.map(row=>[row[0],row[i]])
 const f=fit(p)
 const loo=p.map(([x,y],j)=>fit(p.filter((_,n)=>j!==n)).fn(x)-y)
 console.log('A to','ABC'[i],'slope, offset, RMS, worst omitted (px)',f.slope.toFixed(7),fmt([f.offset,f.rms,Math.max(...loo.map(Math.abs))]))
 assert(f.rms<6&&Math.max(...loo.map(Math.abs))<18)
 return f.fn
})
// Bow, break, well return, outboard after shoulder, poop front, stern.
// Use the outer deck shoulder, not the extended second-class entrance.
const strips=[[12095,10515,9889,3172,2505,1189],[12058,10507,9869,3180,2510,1195]]
const [B,C]=strips.map(([bow,breakX,fwd,aft,poopX,stern])=>({
 break:span(breakX,poopX,0,q.length-fore-poop),
 shoulders:span(fwd,aft,well,well+550*ft),
 full:span(bow,stern,-fore,q.length-fore),
 nominal:span(breakX,poopX,0,2*well+550*ft)
}))
const profilePitch=(12096-1566)/(850*ft)
const profile=x=>(10538-x)/profilePitch
const mid=x=>q.frameZero+((12096+1566)/2-x)/profilePitch
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const efgh=fit([9026,8322,7615,6908].map((x,i)=>[x,atlas.bulkheads['EFGH'[i]]]))
near(atlas.bulkheads.G-atlas.bulkheads.F,57*ft)
near(q.break,fore)
console.log('Profile BP and E–H scales (px/m), E–H RMS (m)',fmt([profilePitch,-1/efgh.slope,efgh.rms]))
// Gate, rear of lift well, aft lower stair edge, forward casing face.
const picks={
 A:[8379,8280,8072,7881],
 B:[8368,8281,8064,7865],
 C:[8357,8267,8051,7858],
 profile:[8376,8286,8095,7871]
}
const estimates=[]
const show=(label,values)=>{
 console.log(label,fmt(values),'gate to casing',fmt([values[3]-values[0]]))
 estimates.push(values)
}
for(const [i,model] of [B,C].entries()){
 const k='BC'[i]
 const observed=picks[k]
 const projected=picks.A.map(transfers[i])
 console.log(k,'A transfer residuals in px',fmt(projected.map((x,j)=>x-observed[j])))
 for(const [method,convert] of Object.entries(model))show(k+' '+method,observed.map(convert))
 show('A via '+k,projected.map(model.break))
}
show('Profile BP',picks.profile.map(profile))
console.log('Midpoint trial',fmt(picks.profile.map(mid)))
console.log('E–H sensitivity',fmt(picks.profile.map(efgh.fn)))
console.log('E–H biases at break and F.P.',fmt([efgh.fn(10538),efgh.fn(12096)-profile(12096)]))
console.log('E–H bias change across Grand',fmt([efgh.fn(7871)-profile(7871)-efgh.fn(8376)+profile(8376)]))
near(-1/efgh.slope,profilePitch,.05)
assert(efgh.rms<.05&&efgh.fn(10538)>1.4)
const sheet=x=>q.frameZero+(3712-4060-x/2)*.0508
console.log('Sheet 3 house fore and aft, skylight fore, centre, aft and expansion joint',fmt([727,327,725,562,400,1043].map(sheet)))
console.log('Boat Deck well and casing spans, sheet 3 roof and house spans',fmt([(8285-7958)/profilePitch,(8285-7880)/profilePitch,sheet(400)-sheet(725),sheet(327)-sheet(727)]))
near(sheet(1043),q.expansion[0],.1)
near((8285-7958)/profilePitch,sheet(400)-sheet(725),.3)
// Sheet 6. Register the house using the frame marks, not the
// position of the cutting plane named in the transverse view.
const aft=x=>q.frameZero-(27.5+(x-359)/26.1)*.9144
const face=x=>(x-434)*.0508/1.45
console.log('Sheet 6 aft face, two sashes, door, two sashes, fore face',fmt([386,425,478,530,582,634,673].map(aft)))
console.log('Sheet 6 transverse offsets at aft return',fmt([218,274,317,651].map(face)))
near(aft(386),sheet(327),.15)
near(aft(673),sheet(727),.15)
near(face(218),-7.62,.1)
const outer=[7484,6974,6264,5028,4204]
const reference=[q.publicA.forward[2],q.publicA.forward[4],q.publicA.loungeEnd,q.publicA.afterHall[1],q.court[0]]
for(const [i,model] of [B,C].entries()){
 const values=outer.map(transfers[i]).map(model.break)
 console.log('A walls via','BC'[i],fmt(values),'minus model',fmt(values.map((x,j)=>x-reference[j])))
}
for(const [j,label] of ['gate','shaft rear','stair','casing'].entries()){
 const limits=range(estimates.map(row=>row[j]))
 console.log(label,'range excluding origin stress tests',fmt(limits))
}
// Independent bounds for all four marks. Vary both endpoints and each
// mark by 5 px. Also try the report's rounded sum at the poop front.
const bands=picks.A.map((_,j)=>{
 const values=[]
 for(const [i,[,start,,,end]] of strips.entries()){
   const x=picks['BC'[i]][j]
   for(const a of [-5,5])for(const b of [-5,5])for(const u of [-5,5]){
     for(const t of [q.length-fore-poop,2*well+550*ft])values.push(span(start+a,end+b,0,t)(x+u))
   }
 }
 return range(values)
})
console.log('B/C direct reading envelopes',bands.map(fmt))
const pitches=[profilePitch,...strips.flatMap(([bow,a,fwd,aft,b,stern])=>
 [(a-b)/(q.length-fore-poop),(a-b)/(2*well+550*ft),(fwd-aft)/(550*ft),(bow-stern)/q.length])]
const widths=Object.values(picks).map(p=>p[0]-p[3])
const local=[(Math.min(...widths)-10)/Math.max(...pitches),(Math.max(...widths)+10)/Math.min(...pitches)]
console.log('Gate to casing local envelope (m)',fmt(local))
assert(local[0]>11.9&&local[1]<13&&bands[0][0]>52&&bands[3][0]>64)
const trial=[53.4,55.6,60.9,65.8]
assert(trial.every((x,j)=>bands[j][0]<=x&&x<=bands[j][1]))
assert(trial[3]-trial[0]>local[0]&&trial[3]-trial[0]<local[1])
console.log('Trial gate, well, stair edge, casing and clearances to model controls',fmt([...trial,trial[3]-trial[2],q.publicA.forward[2]-trial[3]]))

// Measure the exported structural planes. The thin iron screens stand
// 26.5 mm ahead of the lift block. Compare wall axes, not the trim.
const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const meshes={}
scene.traverse(o=>{
 if(o.isMesh&&['shell.iron','shell.deck','shell.chalk'].includes(o.userData.name)){
   o.material.side=DoubleSide
   meshes[o.userData.name]=o
 }
})
let rays=0
// Casing, baize return and baths passage are separate boundaries. Keep
// their offsets explicit instead of projecting one wall onto every deck.
const boundaries={A:65.8,B:64.6,C:65.8,d:65.15,e:62.8}
for(const k of Object.keys(boundaries)){
 const lift=nav.obstacles.find(([level,a,b,l,r])=>level===k&&l<0&&r>0&&Math.abs(a-q.liftFront)<.01)
 const well=nav.wells.find(([level,a])=>level===k&&a===lift[2])
 const stair=nav.stairs.find(([name,level])=>level===k&&name==='Grand forward')
 const rows=nav.obstacles.filter(([lev,a,b,l,r])=>lev===k&&l<.43&&r>.43&&a>stair[4]+(k==='d'?q.grandCurves.reception.bow:0)&&a<67)
 const [,a,b]=rows.sort((u,v)=>u[1]-v[1])[0]
 const wall=k==='e'||b-a>=.15?a:(a+b)/2
 function hit(x,s,mat,max){
   rays++
   const ray=new Raycaster(new Vector3(x,floor(x,-s,k)+1.44,s),new Vector3(0,0,1),0,max)
   const result=ray.intersectObject(meshes['shell.'+mat],false)
   assert(result.length,[k,x,s,mat])
   return result[0].point.z
 }
 for(const x of [-1.84,0,1.84]){
   near(hit(x,lift[1]-.2,'iron',.3),lift[1]-.0265)
   near(hit(x,lift[1]-.2,'deck',.3),lift[1])
   near(hit(x,lift[2]-.2,'deck',.3),lift[2])
 }
 near(hit(.43,stair[4]+.75,'chalk',10),a)
 if(k==='e')assert(!well)
 else near(well[2],stair[4])
 const current=[lift[1],lift[2],stair[4],wall]
 near(wall,boundaries[k])
 near(lift[1],q.liftFront)
 for(let j=0;j<3;j++)near(current[j],k==='e'&&j===2?q.grandCurves.lower.foot:trial[j])
 console.log(k,'model',fmt(current),'span',fmt([wall-lift[1]]),'trial minus model',fmt(current.map((v,j)=>trial[j]-v)))
}
console.log(rays,'shell rays verified against A–E navigation')
const apron=nav.wells.find(([k,s])=>k==='T'&&s===q.grand.forward[0])
near(apron[1],trial[1])
near(apron[2]-apron[1],(8285-7958)/profilePitch,.05)
const faceT=nav.obstacles.find(([k,a,b,l,r])=>k==='T'&&a>apron[2]&&a<66&&l<0&&r>0)
near((faceT[1]+faceT[2])/2,trial[3])
const wallT=new Raycaster(new Vector3(.43,floor(.43,-64,'T')+1.44,64),new Vector3(0,0,1),0,2)
const aftFace=wallT.intersectObject(meshes['shell.chalk'],false)
assert(aftFace.length)
near(aftFace[0].point.z,trial[3],.12)
console.log('Boat Deck opening limits, aft wall face',fmt([...apron.slice(1,3),aftFace[0].point.z]))
for(const s of [72,76,78]){
 for(const x of [-1.5,.42,1.5])assert(!clear(x,-s,'A'),['open route inside casing',x,s])
}
// List footprint intersections for inspection. Includes the fixed
// centre newel and bath guards below the upper landing.
const [gate,rear,nosing,casing]=trial
const [,run,halfWidth]=q.grand.forward
const overlap=(a,b,u,v)=>Math.max(0,Math.min(b,v)-Math.max(a,u))
const proposed=[
 ['shaft',gate,rear],['stair',rear,nosing],['apron',nosing,casing]
]
for(const deck of ['T','A','B','C','d','e']){
 const blockers=nav.obstacles.filter(([k,a,b,l,r])=>k===deck&&overlap(a,b,gate,casing)>0&&overlap(l,r,-halfWidth,halfWidth)>0)
 const hits=proposed.map(([name,u,v])=>name+' '+blockers.filter(([,a,b])=>overlap(a,b,u,v)>0).length)
 console.log('Current footprint intersections',deck,hits.join(', '))
}
const bath=nav.stairs.find(([label])=>label==='Baths')
const [,,,axis,,,width]=bath
const piano=nav.obstacles.find(([k,a,b,l,r])=>k==='d'&&l<q.passenger.grandPiano[0]&&r>q.passenger.grandPiano[0]&&a<q.passenger.grandPiano[1]&&b>q.passenger.grandPiano[1])
const [,pa,pb,pl,pr]=piano
near(overlap(pa,pb,rear,nosing),0)
near(nosing-rear-run,q.grand.forward[3])
near(axis,q.bathStair[0])
console.log('E bath opening alongship overlap with trial stair',fmt([overlap(axis-width/2,axis+width/2,rear,nosing)]))
console.log('D piano overlap with trial well bounds, transverse and alongship',fmt([overlap(pl,pr,-halfWidth,halfWidth),overlap(pa,pb,rear,nosing)]))
console.log('Current run retained would leave a landing length',fmt([nosing-rear-run]))

// A false slab in either deck can leave routes enabled through a solid
// surface. Check both the actual holes and the adjacent single floor.
const bridge=readFileSync('dist/form/bridge.glb')
const instrument=new Box3()
const detail=await new GLTFLoader().parseAsync(bridge.buffer.slice(bridge.byteOffset,bridge.byteOffset+bridge.length),'')
detail.scene.updateMatrixWorld(true)
detail.scene.traverse(o=>{
 if(o.isMesh&&(o.userData.name||o.parent.userData.name||'').startsWith('bridge.Steinway.'))
   instrument.expandByObject(o,true)
})
const down=new Vector3(0,-1,0)
const at=(x,s,h,depth)=>new Raycaster(new Vector3(x,h,s),down,0,depth).intersectObjects([meshes['shell.chalk'],meshes['shell.deck']],false)
let tested=0
for(const level of ['d','C']){
 for(const hand of [-1,1])for(const v of [1.66,1.84,2.11]){
   for(const s of [59.89,60.03,60.31,60.5]){
     const x=hand*v
     const hits=at(x,s,floor(x,-s,level)+.025,.34)
     assert(!hits.length,[level,x,s,hits.map(t=>[t.object.userData.name,t.point.y-floor(x,-s,level)])])
     tested++
   }
 }
 for(const sign of [-1,1])for(const s of [59.831,60.427,61.921,63.7,65.112]){
   const x=4.974*sign
   const hits=at(x,s,floor(x,-s,level)+.012,.024)
   assert(hits.length===1&&hits[0].object.userData.name==='shell.deck',[level,x,s,hits.length])
   tested++
 }
}
const [x,s]=q.passenger.grandPiano
const seat=nav.obstacles.find(([k,a,b,l,r])=>k==='d'&&a<s-.86&&b>s-.86&&l<x&&r>x)
const caseBox=nav.obstacles.find(([k,a,b,l,r])=>k==='d'&&a<s&&b>s&&l<x&&r>x)
assert(!instrument.isEmpty()&&instrument.min.x>caseBox[3]&&instrument.max.x<caseBox[4])
assert(Math.abs(instrument.min.z-seat[1])<.001&&Math.abs(instrument.max.z-caseBox[2])<.004)
assert(Math.abs(instrument.min.y-floor(x,-s,'d'))<.001)
assert(instrument.max.z<q.passenger.uptake[0]-.0785)
assert(instrument.min.z>62.04+.21)
for(const [label,x,y,,,k] of views)if(k==='d')assert(clear(x,y,k),label)
console.log(tested,'D/C stair void and floor rays and Steinway footprint passed')
