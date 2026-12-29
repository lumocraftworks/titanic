import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const meshes=new Map()
for(const region of ['shell','amidships','after']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const key=o.userData.name
   if(!o.isMesh||!/^shell\.(deck|chalk|iron)$|\.(WorkshopBench|StoresRack|OilBank166)\.(iron|buff)$/.test(key))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.set(key,o)
 })
}
let rays=0
function probe(key,x,s,z,dx,ds,dy,range=.25){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,range)
 ray.firstHitOnly=true
 rays++
 assert(meshes.has(key),key)
 return ray.intersectObject(meshes.get(key),false)[0]?.distance
}
const near=(actual,expected,tolerance=.001)=>assert(Math.abs(actual-expected)<tolerance,[actual,expected,tolerance])
const [offset,u,v,width]=q.shop49
const rise=q.levels.l-q.levels.i,n=Math.ceil(rise/q.maxRiser)
for(const hand of [-1,1]){
 const plan=atlas.spaces.find(space=>space.id===(hand<0?'G069':'G070'))
 const slab=nav.areas.find(([k,a,b,l,r])=>k==='i'&&b===u&&l<hand*offset&&r>hand*offset)
 assert.deepEqual(plan.box,slab.slice(1))
 assert.deepEqual(plan.access,[hand<0?'X194':'X283'])
 const [,,end]=slab
 assert.equal(end,u)
 for(const [k,base,head] of [['i',u-1.26,2.18],['l',v,2.15]]){
   for(let j=0;j<10;j++)for(let i=0;i<10;i++){
     const x=hand*(9.15+i*.14),s=base+.074+j*.123,z=floor(x,-s,k)
     near(probe('shell.deck',x,s,z+.07,0,0,-1),.07)
     near(probe('shell.deck',x,s,z-.12,0,0,1),.035)
     near(probe('shell.chalk',x,s,z+head-.08,0,0,1),.08)
     near(probe('shell.chalk',x,s,z+head+.06,0,0,-1),.02)
   }
 }
 // The end cheek runs from the G overhead to the F overhead. Above
 // the G turn there must be no upper box hanging into the casing.
 for(const dx of [-.49,0,.49]){
   const x=hand*(offset+dx)
   for(const h of [2.24,rise+.09,rise+2.09]){
     near(probe('shell.chalk',x,u+.088,floor(x,-u,'i')+h,0,-1,0),.088)
   }
   assert.equal(probe('shell.chalk',x,u-.63,floor(x,.63-u,'l')+2.09,0,0,1,.10),undefined)
 }
 for(let i=0;i<n;i++){
   const s=u+(i+.5)*(v-u)/n
   for(const dx of [-.44,0,.44]){
     const x=hand*(offset+dx),z=floor(x,-s,'i')+rise*(i+1)/n
     near(probe('shell.deck',x,s,z+.045,0,0,-1),.045)
     near(probe('shell.deck',x,s,z-.088,0,0,1),.088-q.stairStock.tread)
   }
   for(const sign of [-1,1]){
     const x=hand*(offset+sign*width/2),z=floor(x,-s,'i')+rise*(i+.5)/n
     near(probe('shell.iron',x,s,z+q.stairStock.railHeight+.09,0,0,-1),.061)
     // The casing and alley faces should have no daylight between G and F.
     const wall=hand*(sign<0?9.08:10.51)
     for(const h of [2.12,2.24,rise-.03,rise+.02,rise+2.05])
       near(probe('shell.chalk',wall-sign*hand*.1,s,floor(wall,-s,'i')+h,sign*hand,0,0),.063)
   }
 }
 for(const x of [11.05,12.22,13.26].map(t=>t*hand)){
   for(const s of [139.5,139.92,140,140.19,140.61]){
     const z=floor(x,-s,'i')
     near(probe('shell.deck',x,s,z+.09,0,0,-1),.09)
     near(probe('shell.chalk',x,s,z+2.08,0,0,1),.10)
   }
 }
}
console.log(rays,'landing, tread, rail, shaft lining and sheer probes')
let supports=0,minSeat=Infinity,maxSeat=-Infinity
for(const [k,x,s,w,l,kind] of nav.stores166){
 const bench=kind==='Workshop bench',rack=kind==='Stock rack'
 const group=bench?'WorkshopBench':rack?'StoresRack':'OilBank166'
 const key=(s<129?'amidships.':'after.')+group+'.iron'
 const z=floor(x,-s,k)
 const spans=Math.ceil((l-.086)/1.4)
 const stations=rack?Array.from({length:spans+1},(_,i)=>s+(l-.086)*(i/spans-.5)):
   bench?[s-1.46,s,s+1.46]:[s-.51,s+.51]
 for(const S of stations){
   for(const sign of [-1,1]){
     const X=x+sign*(rack?.189:.3)
     const width=rack?.074:bench?.108:.12,depth=rack?.08:bench?.11:.13
     assert(Math.abs(X-x)+width/2<w/2&&Math.abs(S-s)+depth/2<l/2)
     for(const dx of [-.42,0,.42])for(const ds of [-.42,0,.42]){
       const U=X+dx*width,T=S+ds*depth,H=floor(U,-T,k)
       const foot=probe(key,U,T,H-.06,0,0,1)
       const deck=probe('shell.deck',U,T,H+.06,0,0,-1)
       const seat=.12-foot-deck
       assert(seat>0&&seat<.0032,[key,U,T,seat])
       minSeat=Math.min(minSeat,seat)
       maxSeat=Math.max(maxSeat,seat)
     }
     supports++
   }
   if(rack)for(const h of [.14,.65,1.16,1.67]){
     near(probe(key,x,S,z+h-.07,0,0,1),.04)
   }
 }
 if(bench){
   for(const dx of [-.272,.272])for(const ds of [-.73,.73]){
     near(probe(key,x+dx,s+ds,z+.412,0,0,1),.103)
   }
   if(Math.abs(s-133.2)>.01)for(const t of [-.103,.103]){
     const h=z+.984+t*.03/.167
     near(probe(key.replace('.iron','.buff'),x-.357,s-.43-t,h+.05,0,0,-1),.04,.0015)
   }
 }
}
// The two shorter store racks each lose one pair of feet in study 192.
// Study 196 removes the eight-foot stock rack in the return tank room.
assert.equal(supports,90)
console.log(supports,'seated supports, sampled seat range in mm',(1000*minSeat).toFixed(2),(1000*maxSeat).toFixed(2))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
let walks=0
assert(clear(12.13,-130.57,'i'))
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const connection=nav.lowerPaths.find(p=>p[0][2]==='l'&&p.at(-1)[2]==='i'&&p[0][0]*hand===11.09)
   assert(connection)
   const lane=hand<0?10.89:11.09,side=hand<0?11.26:11.71
   const entries=nav.lowerPaths.filter(p=>p[0][2]==='i'&&p[0][0]*hand===lane&&p[0][1]===121.05&&p.at(-1)[0]*hand>side)
   assert.equal(entries.length,2)
   assert(!clear(hand*11.09,-141.0484,'i')&&!clear(hand*9.78,-136,'i'))
   for(const path of entries){
     const gate=sys.leaves.find(d=>d.level==='i'&&Math.abs(d.x-hand*side)<.001&&Math.abs(d.s-path[1][1])<.001)
     assert(gate)
     const inner=sys.leaves.find(d=>d.via192===gate.label&&d.s>path.at(-1)[1])
     // From the stair foot turn forward in the alley. Keep the inward leaf
     // open until back in the alley, outside its sweep.
     const route=[...connection.slice(0,-1),...path.slice(1)]
     for(const speed of [1,3,6]){
       const p={x:route[0][0],y:-route[0][1],level:'l'}
       const eye=()=>({x:p.x,y:floor(p.x,p.y,p.level)+1.58,z:-p.y})
       for(const [x,s,k] of [...route.slice(1),...route.slice(0,-1).reverse()]){
         const cross=(x-gate.x)*(p.x-gate.x)<0
         if(cross&&x*hand>side){
           assert(!clear(gate.x,-gate.s,'i'))
           assert(sys.target(eye(),{x:hand,z:0},'i')===gate)
           assert(sys.set(gate,true,eye()))
           sys.advance(1)
           assert(clear(gate.x,-gate.s,'i'))
         }
         const through=inner&&Math.abs(x-inner.x)<.001&&(s-inner.s)*(-p.y-inner.s)<0
         if(through&&s<inner.s){
           assert(sys.target(eye(),{x:0,z:-1},'i')===inner)
           assert(sys.set(inner,true,eye()))
           sys.advance(1)
         }
         const dx=x-p.x,dy=-s-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed)
         const steps=Math.ceil(dt*60)
         for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),dt/steps,speed)
         assert(p.level===k&&Math.hypot(p.x-x,p.y+s)<.001,[gate.label,speed,p.level,p.x,-p.y,x,s])
         if(through&&s>inner.s){
           assert(sys.set(inner,false,eye()))
           sys.advance(1)
           assert(!clear(inner.x,-inner.s,'i'))
         }
         if(cross&&x*hand<side){
           assert(sys.set(gate,false,eye()))
           sys.advance(1)
           assert(!clear(gate.x,-gate.s,'i'))
         }
       }
       walks++
     }
   }
 }
}finally{useDoorCollision(null)}
console.log(walks,'F–G round trips, both casing stairways, four separate G doors and closed L')
