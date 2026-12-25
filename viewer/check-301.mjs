// Aft D Deck, second-class circulation study. Updated for the two study 306 returns.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,floor,nav,q} from './walk.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const near=(v,x,t=.002)=>Math.abs(v-x)<t
const link=id=>atlas.links.find(e=>e.id===id)
const room=id=>atlas.spaces.find(e=>e.id===id)
const plate=u=>q.frameZero+(3405.69-u)*.9144/22.08461
const layers=[]
for(const file of assets.filter(name=>name==='shell'||/after|stern/.test(name))){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const bb=o.geometry
   bb.computeBoundingBox()
   const box=bb.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.min.y>-2.7||box.max.y< -8.5||box.min.z>202||box.max.z<175||box.min.x>14||box.max.x< -14)return
   glaze219(o)
   o.material.side=DoubleSide
   bb.boundsTree=new MeshBVH(bb)
   o.raycast=acceleratedRaycast
   layers.push(o)
 })
}
function cast(x,s,h,dx,ds,dy,length){
 const r=new Raycaster(new Vector3(x,floor(x,-s,'j')+h,s),new Vector3(dx,dy,ds),0,length)
 return r.intersectObjects(layers,false)
}
const label=t=>t.object.userData.name||t.object.parent.userData.name

// Distinguish a sampled half landing from a room accessed on its own floor.
const root=graph.findIndex(([x,s,k])=>k==='j'&&Math.hypot(x/10-1.85,s/10-181.72)<.1)
assert(root>=0)
const reached=new Set([root])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
function levels(id){
 const [a,b,l,r]=room(id).box
 const found=new Set()
 for(const i of reached){
   const [x,s,k,d]=graph[i]
   if(d==='D'&&x/10>l+.15&&x/10<r-.15&&s/10>a+.15&&s/10<b-.15)found.add(k)
 }
 return [...found].sort()
}
assert(levels('D048').includes('j')&&levels('D053').includes('j'))
for(const id of ['D049','D050','D085','D051','D052','D095','D096','D097','D098'])assert.deepEqual(levels(id),['j'],id)
for(const id of ['D054','D086'])assert.deepEqual(levels(id),[],id)
assert(levels('D053').includes('o'))

const turn=nav.stairs.find(([name,low,high,x,u])=>name==='Second class'&&low==='j'&&high==='o'&&u>170)
assert(near(turn[4],183.18)&&near(turn[5],184.70))
console.log('D053 connects to D048. D049, D050 and D085 connect. The o half landing stays in D053.')

// The centreline at row 462 and the 3 ft frame pitch are local approximations.
// Compare the inner lining (394/534) and the two visible outer steps.
const scale=.9144/22.08461,wall=v=>Math.abs(v-462)*scale
assert(near(wall(394),2.82,.01)&&near(wall(534),2.98,.01))
const width=1.35,inside=2.9,outside=inside+width,axis=3.65
assert([362,366,572,565].every(v=>Math.abs(wall(v)-outside)<.32))
const branch=[1290,1092,901],lights=readFileSync('docs/spaces/windows28.csv','utf8')
 .trim().split('\n').slice(1).map(row=>row.split(',')).filter(row=>row[0]==='D'&&row[8]==='shell.Lights.glass')
const sCross=link('X1597').points[0][1]
assert(near(sCross,link('X1598').points[0][1])&&near(plate(990),191.98,.11))
const crossHalf=.40
const hatch=n=>nav.cargo37.find(([k])=>k===n).slice(6,10)
const [a5,b5,,r5]=hatch(5),[a6,b6,,r6]=hatch(6)
assert(sCross-crossHalf>b5+2&&sCross+crossHalf<a6-2)
assert(inside-.05>Math.max(r5,r6))
assert(near(b6,q.wellStairs.aft.stations[0]))
const trialShift=((a5+b5+a6+b6)/4)-[1148,1060,920,848].reduce((sum,u)=>sum+plate(u),0)/4
assert(trialShift>1.3&&trialShift<1.5)
assert(near(sCross,plate(990)+trialShift,.02)&&near(sCross,(b5+a6)/2))
assert(plate(990)+trialShift-crossHalf>b5&&plate(990)+trialShift+crossHalf<a6)
console.log('Cross station, unshifted and hatch-relative',plate(990),plate(990)+trialShift,'fitted centre',sCross)

// Evaluate real geometry with all route candidates kept local to this study.
let probes=0,added=0,shared=0,sweeps=0,rays=0
function passage(name,x,s,X,S){
 const length=Math.hypot(X-x,S-s),dx=(X-x)/length,ds=(S-s)/length
 for(const offset of [-.21,0,.21])for(const h of [.48,.95,1.65,1.9]){
   const hits=cast(x-offset*ds,s+offset*dx,h,dx,ds,0,length)
   assert(!hits.length,[name,offset,h,hits.map(label)])
   sweeps++
 }
 const count=Math.ceil(length/.05)
 for(let i=0;i<=count;i++)for(let j=0;j<9;j++){
   const rad=j===8?0:.21,t=j*Math.PI/4
   const u=x+dx*length*i/count+rad*Math.cos(t),v=s+ds*length*i/count+rad*Math.sin(t)
   const hits=cast(u,v,1.95,0,0,-1,1.93)
   assert(!hits.length,[name,u,v,hits.map(label)])
   probes++
 }
}
for(const hand of [-1,1]){
 const side=hand<0?'port':'starboard'
 const [deck,s,x]=link(hand<0?'X1132':'X1133').points[0]
 assert(deck==='D'&&near(s,178.85)&&near(x,hand*2.9)&&clear(x,-s,'j'))
 assert(near(plate(1329),178.044)&&near(plate(1250),181.315))
 for(const [station,inner,outer] of [[180.515,2.79,3.01],[177.70,2.85,2.95]]){
   const walls=cast(hand*2,station,1.62,hand,0,0,1.4)
   assert.equal(walls.length,2)
   for(const [j,target] of [inner,outer].entries()){
     assert(label(walls[j])==='shell.chalk'&&near(Math.abs(walls[j].point.x),target))
   }
 }
 // The side strips over the E cross passage already have usable upper faces.
 const [,c,,w]=q.passage.doors.find(([k,s])=>k==='k'&&s>180)
 for(let i=0;i<390;i++){
   const station=178.875+i*.05,X=hand*axis
   const hit=cast(X,station,.22,0,0,-1,.45).find(t=>label(t)==='shell.deck'&&near(t.distance,.22))
   assert(hit)
   if(Math.abs(station-c)<w/2)shared++
   else added++
 }
 const centre=hand*axis
 passage('approach',1.85*hand,181.72,1.85*hand,178.85)
 passage('saloon return',1.85*hand,178.85,centre,178.85)
 passage('long alley',centre,178.85,centre,198.40)
 for(const u of branch){
   const s=plate(u)
   const nearest=lights.filter(row=>row[1]===side).sort((a,b)=>Math.abs(a[2]-s)-Math.abs(b[2]-s))[0]
   assert(near(+nearest[2],s,.24))
   const tolerance=10*scale-.05-.383*1.14*nearest[7]
   assert(tolerance>.19)
   assert(clear(hand*4.25,-nearest[2],'j'))
   passage('branch '+u,centre,+nearest[2],10.35*hand,+nearest[2])
   // Keeping the apertures useful is a physical constraint on branch walls.
   const X=Math.abs(nearest[3])+.15
   for(const du of [-.05,0,.05])for(const dz of [-.05,0,.05])for(const sign of [-1,1]){
     const start=hand*(sign===1?10.5:X),station=+nearest[2]+du
     const hits=cast(start,station,+nearest[4]+dz-floor(start,-station,'j'),hand*sign,0,0,X-10.5)
     assert(hits.some(h=>label(h)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent))
     rays++
   }
   if(u===901)assert(tolerance<Math.abs(nearest[2]-s)&&tolerance>Math.abs(nearest[2]-s)-scale)
   else assert(tolerance>Math.abs(nearest[2]-s))
   console.log(side,u,'plate',s.toFixed(3),'light',nearest[2],'unaligned clearance mm',Math.round(1000*(tolerance-Math.abs(nearest[2]-s))))
 }
}
passage('inboard',-axis,sCross,axis,sCross)
assert.equal(shared,54)
assert.equal(added,726)
assert.equal(rays,108)
console.log(rays,'light rays,',probes,'body columns,',sweeps,'horizontal rays,',shared,'floor samples shared with E,',added,'new support')
