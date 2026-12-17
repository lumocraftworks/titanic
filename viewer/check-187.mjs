// C-113 and C-120. Look through the shared partition from both rooms.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map()
for(const region of ['shell','room-amidships-5','amidships']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(o.userData.name,o)
 })
}
const all=[...parts.values()], z=(x,s)=>floor(x,-s,'C')
let rays=0
function ray(x,s,h,dx,ds,dh,meshes,range=.30){
 rays++
 const r=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dh,ds).normalize(),0,range)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
function probe(name,x,s,h,dx,ds,dh,want,tol=.001){
 const val=ray(x,s,h,dx,ds,dh,[parts.get(name)])?.distance
 assert(Math.abs(val-want)<tol,[name,x,s,h,val,want])
}
const region='room-amidships-5.',trim=region+'Return187.chalk',heater=region+'Heater187.'
const doorFaces=['shell.deck','shell.chalk','shell.buff','amidships.RoomLeaf.deck','shell.CabinHead70.deck'].map(n=>parts.get(n))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const cases=[['C-113',1,'Starboard private bath 113'],['C-120',-1,'Port private bath 120']]
for(const [id,hand,bath] of cases){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 assert.deepEqual([a,b,r-l],[92.21,95.76,3.05])
 const d=sys.leaves.find(t=>t.label===id)
 assert(d.ux===-hand&&Math.abs(d.hx-2.034*hand)<.001)
 for(const sign of [-1,1]){
   // Both handles sit inboard, away from the outboard pivot.
   probe('amidships.RoomLeaf.buff',d.x-.285*hand,d.s+.19*sign,d.z+.99,0,-sign,0,.102,.0015)
   assert.equal(ray(d.x+.285*hand,d.s+.19*sign,d.z+.99,0,-sign,0,[parts.get('amidships.RoomLeaf.buff')],.38),undefined)
 }
 const openings=nav.roomDoors.filter(([level,s,x])=>level==='C'&&(s===a||s===b)&&x>l&&x<r)
 assert.deepEqual(openings.map(t=>t[4]),[id,bath])
 for(const [,s,x,w,,axis] of openings){
   assert(axis==='s'&&x===hand*1.62&&w===.86)
   for(const sign of [-1,1])for(const offset of [-.425,-.3,0,.3,.425]){
     for(const H of [.048,.3,.99,1.15,2.032,2.048,2.12,2.166,2.18,2.26,2.4])
       assert(ray(x+offset,s-.14*sign,z(x,s)+H,0,sign,0,doorFaces,.28),[id,sign,s,offset,H])
   }
 }
 for(let i=0;i<21;i++)for(let j=0;j<21;j++){
   const x=l+.12+(r-l-.24)*i/20,s=a+.12+(b-a-.24)*j/20
   probe('shell.deck',x,s,z(x,s)+.1,0,0,-1,.1,.004)
   probe('shell.chalk',x,s,z(x,s)+2.38,0,0,1,.157,.004)
 }
 for(const side of [-1,1])for(const longitudinal of [true,false]){
   const plane=longitudinal?(side<0?l:r):(side<0?a:b)
   const dx=longitudinal?side:0,ds=longitudinal?0:side
   for(let j=1;j<40;j++){
     const t=longitudinal?a+(b-a)*j/40:l+(r-l)*j/40
     const x=longitudinal?plane:t,s=longitudinal?t:plane
     const gap=longitudinal?Infinity:Math.abs(x-hand*1.62)
     if(gap>.43){
       for(const sign of [-1,1]){
         // At T junctions the adjacent return covers this exterior face.
         if(sign===1&&((plane===-3.05&&Math.abs(s-94.9)<.051)||
              (plane===95.76&&Math.abs(Math.abs(x)-1)<.051)))continue
         for(const H of [.007,1.4,2.523])
           probe('shell.chalk',x+dx*sign*.085,s+ds*sign*.085,z(x,s)+H,-dx*sign,-ds*sign,0,.035)
       }
     }
     if(j===1||j===39)continue // Oblique mitre within crown projection
     for(const [H,D] of [[.08,.016],[.148,.023],[2.397,.018],[2.433,.033],[2.458,.049],[2.50,.065]]){
       const from=[x-.17*dx,s-.17*ds,z(x,s)+H,dx,ds,0]
       if(H<.2&&gap<.508)assert.equal(ray(...from,[parts.get(trim)],.16),undefined)
       else if(H>.2||gap>.532)probe(trim,...from,.12-D)
     }
   }
 }
 const [,,,station,,span,direction]=nav.fit28.find(t=>t[0]===id&&t[1]==='Bed'&&Math.abs(t[2])>1)
 let start=station-direction*span/2
 for(const pitch of [.545,.545,.88]){
   const mid=start+direction*pitch/2,x=2.85*hand
   start+=direction*pitch
   for(const h of [1.001,2.306])probe(trim,x,mid,z(x,mid)+h,hand,0,0,.138)
   for(const d of [-1,1])probe(trim,x,mid+d*(pitch/2-.057),z(x,mid)+1.4,hand,0,0,.138)
 }
}
const envelope=rays
assert.equal(nav.heaters187.length,2)
for(const [id,d] of cases){
 const [,x,s,w,h]=nav.heaters187.find(t=>t[0]===id)
 assert.deepEqual([x,s,w,h],[d*.175,94.575,.154,.30])
 assert(!clear(x,-s,'C')&&clear(d*1.25,-s,'C'))
 const fixtures=nav.fit28.filter(t=>t[0]===id)
 const [,,,bed,,length]=fixtures.find(t=>t[1]==='Bed')
 const [,,,after,,width]=fixtures.find(t=>t[1]===(d===1?'Press':'Basin'))
 assert(Math.abs(s-h/2-bed-length/2-.145)<.001)
 assert(Math.abs(after-width/2-s-h/2-(d===1?.145:.205))<.001)
 const H=z(x,s)
 // Check the projection, rounded base, split louvres and top vent pitch on
 // both hands independently. A reversed front must fail before rendering.
 for(const end of [-1,1])for(const sign of [-1,1]){
   const X=x+.048*sign,S=s+.094*end
   probe(heater+'iron',X,S,z(X,S)-.08,0,0,1,.078)
 }
 for(const side of [-1,1]){
   for(let i=0;i<11;i++)probe(heater+'chalk',x+.17*d,s+side*.056,H+.169+.017*i,-d,0,0,.104)
   probe(heater+'buff',x+.17*d,s+side*.12,H+.385,-d,0,0,.094)
 }
 for(let i=0;i<4;i++)probe(heater+'buff',x+.17*d,s,H+.0675+.023*i,-d,0,0,.1035)
 for(let i=-12;i<=12;i++)probe(heater+'buff',x,s+i*.009,H+.5,0,0,-1,.1015)
 for(let i=-8;i<=8;i++)probe(heater+'buff',x+.17*d,s+i*.013,H+.154,-d,0,0,.099)
 const eye=d*1.25,Y=z(eye,s)+1.60
 for(const level of [.0675,.09,.18,.25,.32,.396])for(const ds of [-.1,-.05,0,.05,.1]){
   const object=ray(eye,s,Y,x+d*.06-eye,ds,H+level-Y,all,2.2)?.object
   assert(object?.userData.name?.startsWith(heater),[id,level,ds,object?.userData.name])
 }
}
useDoorCollision(sys.blocks)
try{
 for(const [id,d,bath] of cases)for(const speed of [1,3,6]){
   const entry=sys.leaves.find(t=>t.label===id)
   const inner=sys.leaves.find(t=>t.label===bath)
   const fixtures=nav.fit28.filter(t=>t[0]===id)
   const doors=[entry,inner,...sys.leaves.filter(t=>t.label===id+' wardrobe')]
   assert.equal(doors.length,4)
   const [,X,S,W,L]=nav.heaters187.find(t=>t[0]===id)
   const x=d*1.62,p={x:0,y:-91.71,level:'C'}
   function go(u,v){
     const dx=u-p.x,dy=-v-p.y,duration=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(duration*30)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),duration/steps,speed)
     assert(p.level==='C'&&clear(p.x,p.y,p.level)&&Math.hypot(p.x-u,p.y+v)<.001,[id,speed,u,v,p.x,-p.y])
   }
   function swing(door,open){
     const eye={x:p.x,z:-p.y,y:z(p.x,-p.y)+1.6}
     const dx=door.x-eye.x,ds=door.s-eye.z,n=Math.hypot(dx,ds)
     const picked=sys.target(eye,{x:dx/n,z:ds/n},'C')
     assert(picked?.label===door.label,[id,door.label,picked?.label,open,p.x,p.y])
     assert(sys.set(door,open,eye))
     for(let i=0;i<22;i++){
       sys.advance(1/60,eye)
       assert(clear(p.x,p.y,'C'))
       for(const leaf of doors)for(let j=0;j<=24;j++){
         const u=leaf.hx+leaf.dx*leaf.w*j/24,v=leaf.hs+leaf.ds*leaf.w*j/24
         assert(Math.abs(u-X)>W/2+.04||Math.abs(v-S)>L/2+.04)
         if(leaf===entry||leaf===inner)for(const [,type,bx,bs,bw,bh] of fixtures)
           assert(Math.abs(u-bx)>bw/2+.04||Math.abs(v-bs)>bh/2+.04,[id,type,leaf.label])

       }
     }
     assert.equal(door.progress,Number(open))
   }
   go(x,91.71)
   swing(entry,true)
   assert(Math.abs(entry.ds-1)<.0001)
   go(x,93.40)
   swing(entry,false)
   go(x,S)
   go(d*1.25,S)
   go(x,S)
   go(x,94.70)
   swing(doors[2],true)
   swing(doors[2],false)
   swing(inner,true)
   go(x,96.10)
   swing(inner,false)
   swing(inner,true)
   go(x,94.70)
   swing(inner,false)
   go(x,93.40)
   swing(entry,true)
   go(x,91.71)
   swing(entry,false)
   go(0,91.71)
 }
}finally{useDoorCollision(null)}
console.log(envelope,'enclosure and trim rays,',rays-envelope,'heater probes, six bedroom and bath returns')
