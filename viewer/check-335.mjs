// Repeat study 335 against the 338 cargo end and clipped fairing.
// The historical observations remain in docs/sprint335.md.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,escapes,floor,q,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const {N,O,P}=atlas.bulkheads
const {base,top}=escapes.find(r=>r.id==='TAILEXIT')
const position=({x,y,level})=>new Vector3(x,floor(x,y,level),-y)
const foot=position(base),exit=position(top)
const fmt=n=>n.toFixed(3)
// Exhibit 14b, profile crop 2400 × 1010 at 1390,3000. Bow right.
// Read the lower divisions, not the ends of the upper store label.
const pitch=(1320-609)/(P-O),control=(1991-1320)/(O-N)
assert(Math.abs(control/pitch-1)<.005)
const cargo=P-(664-609)/pitch,mid=(P+cargo)/2
const storeEnd=Math.max(...nav.areas.filter(r=>r[0]==='AftStore').map(r=>r[2]))
console.log('px/m O–P and N–O',fmt(pitch),fmt(control),'cargo end',fmt(cargo),
            'model excess',fmt(storeEnd-cargo),'mid-strip station',fmt(mid))
assert(cargo>O&&cargo<mid&&mid<P&&Math.abs(storeEnd-cargo)<.005)

// Use the same complete offline objects as study 315. Do not infer solid
// space from missing geometry or identify a hatch from a clear ray.
const bounds=new Box3(new Vector3(-6,-25,176),new Vector3(6,1,217))
const meshes=[]
for(const asset of ['shell','after','fine-after','stern','fine-stern']){
 const buf=readFileSync('dist/form/'+asset+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function cast(a,b){
 return new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(meshes,false)
   .map(({point,object})=>({p:point,id:object.userData.name||object.name}))
}
function vertical(x,s,low=foot.y,high=exit.y){
 return cast(new Vector3(x,low,s),new Vector3(x,high,s))
}
const hull=h=>h.id.startsWith('Hull_stations')
const line=cast(foot,exit)
const stop=line.find(h=>h.id==='shell.MachineryRoom.chalk')
// Study 632. The revised frames miss the centre ray, but the aft
// edge of a 420 mm body hits 124 aft before reaching the ceiling.
const aft=new Vector3(0,0,.21)
const rib=h=>h.id==='stern.HoldFrame204.iron'
const frame=cast(foot.clone().add(aft),exit.clone().add(aft)).find(rib)
assert(!stop&&!line.some(rib)&&frame&&Math.abs(frame.p.z-204.7516)<.08)
assert(line.some(h=>h.id==='shell.Hold6.deck')&&line.some(h=>h.id==='shell.Hold6.chalk'))
const cross=foot.clone().lerp(exit,(P-foot.z)/(exit.z-foot.z))
const gap=floor(cross.x,-P,'V')-cross.y // V = aft D. Study 349 added support across P.
assert(gap>1)
console.log('Direct segment at P below fitted D by',fmt(gap),'m. Former tunnel stop removed.',
            'No. 6 frame at aft edge',fmt(frame.p.z))

// The limit of the full-breadth inner bottom is a station control only.
const limit=P-20*.3048
const flightIDs=new Set(vertical(foot.x,limit).map(h=>h.id.match(/\.Stair\.(\d+)\./)?.[1]).filter(Boolean))
assert.equal(flightIDs.size,4)
console.log('At',fmt(limit),'vertical probe on the tunnel walk axis meets aft stair details',...flightIDs)
const [[,S,Z],[,T,H]]=nav.runs51.find(([[x]])=>x===0)
const axis=s=>Z+q.keel+(H-Z)*(s+S)/(S-T)
const pad=.21
for(const side of [-1,1]){
 const along=x=>cast(new Vector3(x,foot.y,foot.z),new Vector3(x,foot.y,P))
 const toe=along(side*(foot.x+pad)).find(hull)
 assert(toe&&toe.p.z>200.32&&toe.p.z<mid)
 const rise=vertical(side*foot.x,mid)
 assert(rise.some(hull)&&rise.some(h=>h.id==='shell.Hold6.deck')&&!rise.some(h=>h.id==='shell.Hold6.chalk'))
 console.log(side<0?'Port':'Starboard','floor edge meets hull',fmt(toe.p.z),
             'at mid-strip hull is',fmt(rise.find(hull).p.y-foot.y),'m above foot')
 // The red shell fairing no longer runs through either sampled section.
 for(const s of [208.2,mid]){
   const h=axis(s)
   assert(h-foot.y>.65&&h-foot.y<1.65)
   const row=cast(new Vector3(0,h,s),new Vector3(side*2,h,s))
   const shaft=Math.max(...row.filter(v=>v.id.startsWith('after.ShaftRun.')).map(v=>Math.abs(v.p.x)))
   assert(!row.some(v=>v.id==='shell.red'))
   const skin=Math.abs(row.find(hull).p.x)
   assert(shaft>0&&skin-shaft>2*pad)
   console.log('s',fmt(s),'axis above walk',fmt(h-foot.y),'shaft and skin half-widths',
               fmt(shaft),fmt(skin),'gap',fmt(skin-shaft))
 }
}


// Is the shell alone too narrow? Test the strip 0.54–0.96 m from the
// centreline. The inboard edge clears the 0.52 m collision reservation.
// A trial surface follows the highest sampled hull plus 100 mm but never
// drops below the current walk. It is neither a path nor an elevation claim.
const sections=105
for(const side of [-1,1]){
 let height=Infinity,contacts=0,rise=0,marked=0
 for(let i=0;i<=sections;i++){
   const s=200.5+(mid-200.5)*i/sections
   const row=[]
   for(let j=0;j<=14;j++){
     const samples=vertical(side*(.54+j*.03),s,-25,-18.35)
     assert(samples.some(hull)&&samples.some(h=>h.id==='shell.Hold6.deck'))
     row.push(...samples)
   }
   const h=Math.max(foot.y,...row.filter(hull).map(o=>o.p.y+.10))
   const roof=Math.min(...row.filter(o=>o.id==='shell.Hold6.deck').map(o=>o.p.y))
   const high=Math.max(...row.filter(o=>o.id==='shell.red').map(o=>o.p.y))
   if(high>h)contacts++
   // 340 checks the new plank and end rail separately.
   if(row.some(o=>!hull(o)&&!o.id.includes('.Approach340.')&&!['shell.Hold6.deck','shell.red'].includes(o.id)))marked++
   height=Math.min(height,roof-h)
   rise=Math.max(rise,h-foot.y)
 }
 assert(height>1.82&&contacts===0&&!marked)
 console.log(side<0?'Port':'Starboard','trial rise',fmt(rise),'m. Minimum to hold floor',fmt(height),
             'm. Bossing above trial surface at',contacts,'of',sections+1,'stations')
}

// An unstepped projection of P is not itself evidence of the E Deck line.
// Report existing crossings separately. Their accessibility is not a
// historical requirement, nor a reason to add a door to P.
const sys=doorSystem(nav.leaves,[],nav.obstacles)
let tests=0,rays=0
useDoorCollision(sys.blocks)
try{
 for(const x of [-3.08,-1.30,1.30,3.08]){
   const a=P-.57,b=P+.57
   for(const h of [.35,1.05,1.70]){
     const pt=s=>new Vector3(x,floor(x,-s,'N')+h,s)
     if(!cast(pt(a),pt(b)).length)rays++
   }
   for(const [start,end] of [[a,b],[b,a]])for(const speed of [1,3,6]){
     const p={x,y:-start,level:'N'},steps=[[x,end,'N']]
     for(let n=0;n<200&&steps.length;n++)if(stepRoute(p,steps,.03,speed).blocked)break
     if(!steps.length&&Math.abs(p.y+end)<.01&&p.level==='N')tests++
   }
 }
}finally{useDoorCollision(null)}
console.log('Projected P on E Deck',tests,'/24 short traversals and',rays,'/12 clear rays')

export {cast,hull,meshes,P,storeEnd,vertical}
