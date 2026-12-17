import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const pair=sys.leaves.filter(d=>d.via192)
assert.equal(pair.length,2)
const station=120.0172+(688-514)*21.0312/634
const near=(actual,expected,tol=.001)=>assert(Math.abs(actual-expected)<tol,[actual,expected,tol])
let visits=0
assert(clear(-12.87,-127.97,'i'))
useDoorCollision(sys.blocks)
try{
 for(const inner of pair){
   const hand=Math.sign(inner.x)
   const outer=sys.leaves.find(d=>d.level==='i'&&d.label===inner.via192)
   assert(outer&&inner.ux===hand&&inner.us===0)
   near(inner.s,station)
   near(inner.x,hand*12.86)
   near(outer.s,126.59)
   const lane=hand<0?10.89:11.09,side=hand<0?11.26:11.71
   near(outer.x,hand*side)
   const i=hand<0?223:236
   const store=nav.lowerRooms[i-1],bay=nav.lowerRooms[i]
   near(store[2],inner.s)
   near(bay[1],inner.s)
   assert.equal(bay[5],outer.label)
   assert(!clear(hand*side,-123.11,'i'))
   const rack=nav.stores166.find(([k,x,s])=>k==='i'&&x*hand>12.8&&s>120&&s<125)
   assert(rack&&inner.s-rack[2]-rack[4]/2>1.54)
   // The store opens forward. The entire outward swing of the alley
   // panel remains aft of the shared partition.
   assert(outer.hs-inner.s>.38)
   for(const speed of [1,3,6]){
     const p={x:hand*lane,y:-126.59,level:'i'}
     const eye=()=>({x:p.x,y:floor(p.x,p.y,'i')+1.58,z:-p.y})
     function go(u,s){
       const dx=hand*u-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
       const count=Math.ceil(time*60)
       for(let j=0;j<count;j++)walk(p,1,0,Math.atan2(dx,dy),time/count,speed)
       assert(p.level==='i'&&Math.hypot(p.x-hand*u,p.y+s)<.001,[hand,speed,u,s,p.x,-p.y])
     }
     function swing(door,open){
       if(open){
         const dx=door.x-p.x,ds=door.s+p.y,n=Math.hypot(dx,ds)
         assert(sys.target(eye(),{x:dx/n,z:ds/n},'i')===door,door.label)
       }
       assert(sys.set(door,open,eye()))
       for(let j=0;j<24;j++){
         sys.advance(1/60,eye())
         assert(clear(p.x,p.y,'i'))
       }
       assert.equal(clear(door.x,-door.s,'i'),open)
     }
     swing(outer,true)
     assert(!clear(inner.x,-inner.s,'i'))
     go(12.86,126.59)
     swing(outer,false)
     swing(inner,true)
     assert(!clear(outer.x,-outer.s,'i'))
     go(12.86,124.61)
     swing(inner,false)
     go(12.37,124.61)
     go(12.37,123.11)
     go(12.37,124.61)
     go(12.86,124.61)
     swing(inner,true)
     go(12.86,126.59)
     swing(inner,false)
     swing(outer,true)
     go(lane,126.59)
     swing(outer,false)
     visits++
   }
 }
}finally{useDoorCollision(null)}
console.log(visits,'store returns at 1x, 3x and 6x, closing each door independently')

// Mesh checks complement the two primary openings tested by check-166.
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const meshes=new Map()
for(const region of ['shell','amidships']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const key=o.userData.name
   if(!o.isMesh||!/^shell\.(deck|chalk|LowerLeaf\.deck)$|^amidships\.(StoreSeat192\.iron|FixedJamb\.LowerLeaf\.iron)$/.test(key))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.set(key,o)
 })
}
let count=0
function probe(key,x,s,z,dx,ds,dy,range=.25){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,range)
 ray.firstHitOnly=true
 count++
 return ray.intersectObject(meshes.get(key),false)[0]?.distance
}
for(const d of pair){
 const h=Math.sign(d.x)
 const link=atlas.links.find(o=>o.id===(h<0?'X1083':'X1259'))
 assert.deepEqual(link.spaces,[h<0?'G038':'G041'])
 assert.deepEqual(link.points,[['G',125.79,h*12.86,'i']])
 assert(link.grade.includes('inferred'))
 // The sill stays horizontal. The seat must reach into the actual
 // sloped floor everywhere, including under both outer jamb corners.
 for(const dx of [-.475,-.24,0,.24,.475])for(const t of [.005,.075,.145]){
   const X=d.x+dx,S=d.s-h*t
   const bottom=probe('amidships.StoreSeat192.iron',X,S,d.z-.05,0,0,1)
   const top=probe('amidships.StoreSeat192.iron',X,S,d.z+.05,0,0,-1)
   const sill=probe('amidships.FixedJamb.LowerLeaf.iron',X,S,d.z-.05,0,0,1)
   const floorHit=probe('shell.deck',X,S,d.z+.05,0,0,-1)
   near(bottom,.041)
   near(top,.049)
   near(sill,.05)
   assert(bottom+floorHit<.10)
 }
 for(const dir of [-1,1]){
   for(const s of [122.70,123.11,123.52]){
     const X=h*(h<0?11.26:11.71)
     for(const height of [.02,1.54,2.16])
       near(probe('shell.chalk',X-dir*.09,s,floor(X,-s,'i')+height,dir,0,0),.053)
     assert.equal(probe('shell.LowerLeaf.deck',X-dir*.15,s,floor(X,-s,'i')+1.5,dir,0,0,.30),undefined)
   }
   for(const u of [11.89,12.22,12.39,13.35]){
     const X=h*u
     near(probe('shell.chalk',X,d.s-dir*.09,floor(X,-d.s,'i')+1.24,0,dir,0),.053)
   }
   for(const dx of [-.39,-.26,0,.26,.39]){
     const X=d.x+dx,S=d.s-dir*.14
     assert.equal(probe('shell.chalk',X,S,d.z+1.36,0,dir,0,.28),undefined)
     assert(probe('shell.LowerLeaf.deck',X,S,d.z+1.36,0,dir,0,.28)>0)
     assert(probe('shell.chalk',X,S,d.z+2.107,0,dir,0,.28)>0)
     const s=d.s+dir*.018
     near(probe('shell.deck',X,s,floor(X,-s,'i')+.06,0,0,-1),.06)
   }
 }
}
console.log(count,'former wall, transverse opening, lintel and threshold checks')
