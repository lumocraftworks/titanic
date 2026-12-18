// Forward C registration. The printed widths are evidence, the source-derived
// schedules below are proposals only. No wall, opening, route or atlas mutation.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,floor} from './walk.js'

const near=(x,y,d=.00001)=>assert(Math.abs(x-y)<d,JSON.stringify({x,y,d}))
const mean=a=>a.reduce((u,v)=>u+v,0)/a.length
const rms=a=>Math.sqrt(mean(a.map(v=>v*v)))
const maxAbs=a=>Math.max(...a.map(Math.abs))
const fmt=a=>a.map(x=>x.toFixed(3)).join(' ')
const range=a=>[Math.min(...a),Math.max(...a)]
const fit=rows=>{
 const x=mean(rows.map(p=>p[0])),y=mean(rows.map(p=>p[1]))
 const m=mean(rows.map(([u,v])=>(u-x)*(v-y)))/mean(rows.map(([u])=>(u-x)**2))
 const at=u=>y+m*(u-x)
 return {at,m,rms:rms(rows.map(([u,v])=>v-at(u)))}
}
const omit=rows=>rows.map((_,i)=>fit(rows.filter((_,j)=>j!==i)))
const pitch=3*.3048,station=f=>q.frameZero-(f-.5)*pitch
near(q.frameZero,92.06)

// Court exhibit 14b. Profile tick marks from (7580,3680) at full size.
// Use only numbered ticks. Do not derive the scale from cabin walls.
const ruler=[110.5,258.5,408.5,557.5,705,854,1000,1152,1300.5,1447,1595.5,1744.5,1895.5,2046,2195]
const frameFit=fit(ruler.map((x,i)=>[x,24+4*i]))
const frames=frameFit.at
assert(frameFit.rms<.10)
console.log('Frame pitch px and residual in frames',fmt([1/frameFit.m,frameFit.rms]))
// C strip from (7690,9070), section x from 7580. Outer and inner
// casing lines, lift bank and front of the accommodation, bow right.
const ties=[[168,292],[577,704],[666.5,796],[1044,1177],[1136,1273],
 [1548.5,1670],[1620.5,1752.5],[2177.5,2307.5]]
const transfer=fit(ties),toFrame=x=>frames(transfer.at(x))
const lost=omit(ties)
const spread=lost.map(t=>station(frames(t.at(801))))
const error=lost.map((f,i)=>f.at(ties[i][0])-ties[i][1])
console.log('C→profile scale, intercept, fit RMS and max omitted residual px',
 fmt([transfer.m,transfer.at(0),transfer.rms,maxAbs(error)]))
console.log('Screen under eight omissions',fmt(range(spread)))
assert(transfer.rms<5&&maxAbs(error)<11)
const hull=x=>(10507-7690-x)*198.9582/7997
const cPort=[[2034,1994],[1735,1698],[1434,1398],[1138,1099],[841,804]]
const cStar=[[2031,1988],[1732,1695],[1432,1393],[1132,1097],[837,799]]
const bands=cPort.map(([u,v],i)=>[79-8*i,78-8*i])
const cMean=cPort.map((pair,i)=>pair.map((x,j)=>(x+cStar[i][j])/2))
const predicted=cMean.flat().map(toFrame)
assert.deepEqual(predicted.map(Math.round),bands.flat())
const residual=predicted.map((v,i)=>v-bands.flat()[i])
console.log('Branch edges in frames',fmt(predicted),'RMS and worst',fmt([rms(residual),maxAbs(residual)]))
for(const col of [cPort,cStar]){
 const gaps=col.flat().map((u,i)=>toFrame(u)-bands.flat()[i])
 assert(maxAbs(gaps)<.32)
}
const screen=station(46)
const previous=x=>27.195+(9405-7690-x)*20.805/914
console.log('Previous, break, ruler, assigned frame at Grand screen',
 fmt([previous(801),hull(801),station(toFrame(801)),screen]))
near(screen,50.4548)
assert(screen-previous(801)>2.4)
const spreads=lost.flatMap(t=>[797,805].map(x=>frames(t.at(x))))
console.log('Screen frame, omit one transfer control and vary reading ±4 px',fmt(range(spreads)))
assert(spreads.every(f=>Math.round(f)===46))

// Compare White Star's shell marks with both Read profiles. Starboard
// print crop (1600,744), port (1920,2998). Negative x continues aft.
const sides=[
 {hand:-1,name:'port',origin:2889,
  profile:[1449.8,1485.8,1521.8,1557.9,1593.9,1629.9,1665.9,1701.9,1737.9,1773.9,
    1809.9,1845.9,1881.9,1917.9,1953.9,1989.9,2025.9,2061.9,2097.9,2133.85,2169.9,
    2205.9,2241.9,2277.95,2295.9,2331.9,2367.9,2385.9,2439.9,2457.9,2493.85],
  ink:[2049,1969,1905,1830,1736,1679,1593,1533,1457,1393,1309,1237,1164,1096,1013,946,871,797,724,656,577],
  holdout:[[502,21],[435,22],[265,25],[186,26],[147,27],[34,28]],
  walls:[[1996,1960],[1702,1666],[1410,1370],[1115,1084],[822,782]]},
 {hand:1,name:'starboard',origin:3060.5,
  profile:[4499.3,4463.3,4427.3,4391.3,4355.3,4319.25,4283.25,4247.25,4211.3,4175.25,
    4139.25,4103.25,4067.25,4031.25,3995.25,3959.25,3923.25,3887.25,3851.25,3815.35,
    3779.25,3743.25,3725.25,3689.25,3653.25,3617.25,3563.25,3509.25,3491.25,3455.25],
  ink:[2018.5,1946.5,1875,1803.5,1713,1647,1569.5,1511.5,1430,1353.5,1279.5,1212,1129,
    1059.5,982.5,913,839,759.5,693.5,614.5,540.5],
  holdout:[[92,26],[-21,27],[-64,28],[-133,29]],
  walls:[[1966,1930],[1668,1638],[1370,1338],[1074,1044],[782,742]]}
]
for(const side of sides){
 const {profile,ink,origin,name,hand,walls,holdout}=side
 const src=profile.map(x=>q.frameZero-hand*(x-origin)/19.685)
 side.src=src
 const targets=ink.map((x,i)=>[x,src[i]])
 const line=fit(targets)
 const test=holdout.map(([x,j])=>line.at(x)-src[j])
 const offsets=[-1,0,1].map(k=>rms(test.map(x=>x+k*2*pitch)))
 const edges=walls.flat().map(line.at)
 const shift=edges.map((s,i)=>s-station(bands.flat()[i]))
 const noCross=fit(targets.filter((_,i)=>i%4!==1))
 const centre=walls.map(([x,y],i)=>noCross.at((x+y)/2)-src[i*4+1])
 console.log(name,"fit mm per pixel, intercept and RMS m",fmt([line.m*1000,line.at(0),line.rms]))
 console.log(name,'holdout RMS −1, 0, +1 light pitch',fmt(offsets),'worst',maxAbs(test).toFixed(3))
 console.log(name,'walls',fmt(edges),'RMS to frame schedule',rms(shift).toFixed(3))
 console.log(name,'crossing offsets m omitting all five marks',fmt(centre))
 assert(line.rms<.19&&offsets[1]<.45&&Math.min(offsets[0],offsets[2])>1.35)
 assert(maxAbs(shift)<.58&&maxAbs(centre)<.45&&Math.abs(edges.at(-1)-screen)<.22)
}

// Measure actual glass boundaries from the GLB independently of the nav
// owner. A printed mark alone is not proof of an opening in the model.
const data=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const meshes=[]
scene.traverse(o=>{
 if(!o.isMesh||!['shell.deck','shell.chalk','shell.CabinReveal.pane','shell.CabinLining.chalk','shell.CabinReveal.port','shell.CabinReveal.chalk'].includes(o.userData.name))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 meshes.push(o)
})
const pane=meshes.find(o=>o.userData.name==='shell.CabinReveal.pane')
const pos=pane.geometry.attributes.position,v=new Vector3()
const glass=[]
for(let i=0;i<pos.count;i++){
 v.fromBufferAttribute(pos,i).applyMatrix4(pane.matrixWorld)
 if(v.z>18&&v.z<73)glass.push(v.clone())
}
const cast=(x,y,s,dx,ds,d)=>{
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,0,ds),0,d)
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}
let rays=0,count=0
const centreHits=[]
for(const side of sides){
 const {name,hand,src}=side
 const lamps=nav.cabinLights.filter(l=>l.hand===hand&&l.s>18&&l.s<73).sort((a,b)=>a.s-b.s)
 assert.equal(lamps.length,src.length)
 const seen=[]
 for(const [i,p] of lamps.entries()){
   const pts=glass.filter(v=>v.x*hand>0&&Math.abs(v.z-src[i])<.35)
   assert.equal(pts.length,p.width===p.height?48:30,name+" light "+i)
   const [s0,s1]=range(pts.map(v=>v.z)),[y0,y1]=range(pts.map(v=>v.y))
   const s=(s0+s1)/2,y=(y0+y1)/2
   near(s1-s0,p.width,.001)
   near(y1-y0,p.height,.001)
   near(s,p.s,.001)
   near(y,p.z,.001)
   seen.push(s-src[i])
   for(const dir of [-1,1])for(const du of [-.25,0,.25])for(const dv of [-.25,0,.25]){
     const hit=cast(hand*(dir===1?12.15:14.55),y+dv*p.height,s+du*p.width,hand*dir,0,2.5)
     assert(hit?.object===pane,[name,s,dir,du,dv,hit?.object.userData.name])
     rays++
   }
   count++
 }
 console.log(name,'pane centres to Read RMS and worst',fmt([rms(seen),maxAbs(seen)]))
 assert(maxAbs(seen)<.025)
 const branch=lamps.filter((_,i)=>i%4===1&&i<21)
 for(const [i,p] of branch.entries()){
   const centre=station(bands[i][0]-.5)
   near(p.s,centre,pitch/10)
   centreHits.push([name,+centre.toFixed(4),p.s,p.room])
 }
}
console.log(count,'panes',rays,'two-direction sightlines')
console.table(centreHits)
const casing=cast(2.44,floor(2.44,-51,'C')+1.44,51,0,-1,4)
console.log('Measured Grand partition',casing.point.z)
const manifest=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=n=>manifest.links.find(l=>l.id==='X'+n)
near(casing.point.z,gate(416).points[0][1]+.05,.001)
near(gate(416).points[0][1],gate(417).points[0][1])

// Keep all walls on the same working datum for each run. Test untrimmed
// sill clearance (study 195) as well as glass and rough opening.
// Adjacent port passages, office wall and first outer suites. Use the
// same transfer. These columns are not part of the crossing fit.
for(const [label,column,f] of [
 ['C-38 branch fore',534,39],['C-38 branch aft',497,38],['Purser aft',379,35],
 ['C-44 branch fore',349,34],['C-44 branch aft',315,33],['C-46 end',201,30],
 ['Sitting rooms',169,29],['Bedrooms',16,25],['Baths',-126,21]
]){
 const estimate=toFrame(column)
 console.log(label,'frame, assigned line and station',fmt([estimate,f,station(f)]))
 assert(Math.abs(estimate-f)<.4)
}
const transverse=[79,78,74,71,70,66,63,62,58,55,54,50,47,46,42,39,38,35,34,33,30,29,25,21]
function evaluate(offset){
 const gaps=[],conflicts=new Set()
 for(const side of sides){
   const {hand}=side
   for(const f of transverse){
     if(([34,33,30].includes(f)&&hand>0)||(f===35&&hand<0))continue
     const u=station(f)+offset
     for(const l of nav.cabinLights)if(l.hand===hand&&Math.abs(l.s-u)<1){
       gaps.push([f,l.s,Math.abs(l.s-u)-l.w-.05])
     }
     for(const [room,kind,x,s,w,h] of nav.fit28){
       const inner=f>39?6.45:f>29?9.38:8.33
       if(x*hand+w/2<=inner||Math.abs(u-s)>=h/2+.05)continue
       conflicts.add([room,kind,x,s].join(' '))
     }
   }
 }
 const sill=gaps.filter(([,,g])=>g<.084).map(([f,s])=>f+'F @ '+s)
 const least=Math.min(...gaps.map(([,,g])=>g))
 console.log('Trial shift',offset,'minimum opening and sill clearance m',fmt([least,least-.084]),
   'end trims',sill,'outboard items intersected',conflicts.size,
  'spaces',new Set([...conflicts].map(v=>v.split(' ').slice(0,-3).join(' '))).size)
 assert(least>0)
 return least
}
const trial=evaluate(0)
const adjusted=evaluate(.05)
assert(adjusted>trial)

// The ledger covers existing thresholds whose surroundings change. The
// endpoint map can evolve independently of the frozen study 304 snapshot.
const ledger=readFileSync('docs/spaces/branches309.csv','utf8').trim().split('\n').slice(1)
const ids=[348,349,...Array.from({length:97},(_,i)=>402+i),550,551]
const plans={}
const grouped={}
let fitted=0
assert.equal(ledger.length,ids.length)
for(const [i,line] of ledger.entries()){
 const [id,label,spaces,s,f,u,action,review]=line.split(',')
 assert(id==='X'+ids[i]&&spaces&&review)
 const link=gate(ids[i])
 assert(link&&link.points[0][0]==='C',id)
 const current=link.points[0][1]
 if(f){
   near(station(+f),+u)
   if(Math.abs(current-u)<.1)fitted++
 }else assert(action==='review'&&!u)
 assert(label&&s)
 grouped[action]=(grouped[action]||0)+1
 plans[id]=+u
}
assert.deepEqual(grouped,{review:27,edge:60,axis:12,reorient:2})
near(plans.X416,screen)
for(const id of ['X417','X465','X466','X484','X486'])near(plans[id],screen)
console.log('Thresholds',grouped,'current station within 100 mm of trial',fitted)
