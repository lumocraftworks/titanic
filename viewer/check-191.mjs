import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map(),region='room-amidships-5.'
for(const file of ['shell','amidships','room-amidships-5']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   if(name!=='shell.chalk'&&!name.startsWith('amidships.RoomLeaf.')&&!name.startsWith(region))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const Z=(x,s)=>floor(x,-s,'C')
let rays=0
function probe(part,x,s,h,dx,ds,dy,target,tol=.002){
 const ray=new Raycaster(new Vector3(x,Z(x,s)+h,s),new Vector3(dx,dy,ds),0,1)
 rays++
 const dist=ray.intersectObject(parts.get(part),false)[0]?.distance
 assert(Math.abs(dist-target)<tol,[part,x,s,h,dist,target])
}
const ledger=readFileSync('docs/spaces/cabins28.csv','utf8').split('\n')
useDoorCollision(doors.blocks)
try{
 for(const [id,hand,study] of [['C-113',1,98],['C-120',-1,106]]){
   const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
   const rows=nav.fit28.filter(t=>t[0]===id),entry=doors.leaves.find(t=>t.label===id)
   const [,,,,,,,places,optional,inventory]=ledger.find(r=>r.startsWith(id+',')).split(',')
   assert(places==='2'&&optional==='0'&&inventory.includes('Bed(2)')&&!inventory.includes('Sofa'))
   assert(!nav.pullman.includes(id)&&!nav.upper29.includes(id))
   const beds=rows.filter(t=>t[1]==='Bed').sort((u,v)=>Math.abs(u[2])-Math.abs(v[2]))
   assert.equal(beds.length,2)
   const material=region+'Cabin.11.'+(hand>0?'S':'P')+'.'
   for(const [i,[,,x,s,w,h,d,axis]] of beds.entries()){
     assert(!axis&&h===1.97&&d===(i?-hand:hand))
     assert(!clear(x,-s,'C')&&x-w/2>l+.05&&x+w/2<r-.05)
     assert(Math.abs(s-h/2-a-.10)<.001)
     const head=s+d*h/2
     probe(material+'chalk',x,head-.28*d,1,0,0,-1,.374,.006)
     probe(material+'chalk',x,s-d*(h/2-.28),1,0,0,-1,.453,.006)
     for(const end of [-1,1])for(const side of [-1,1]){
       const X=x+side*(w/2-.04),S=s+end*d*(h/2-.04)
       probe(material+'buff',X,S,1.12,0,0,-1,end===1?.119:.379,.007)
     }
     const reach=Math.abs(x-(d===1?l+.05:r-.05))
     for(const [part,offset,z,depth] of [['Call',.234,1.145,.044],['Lamp',.234,1.45,.203],['Basket',.59,1.12,.13]]){
       const station=head-d*offset
       probe('shell.chalk',x,station,z,-d,0,0,reach)
       probe(region+part+(i?'191':'117')+(part==='Call'?'.chalk':'.buff'),x,station,z,-d,0,0,reach-depth,.004)
     }
   }
   const [,,X,S,W,H]=beds[1]
   const seat=rows.find(t=>t[1]==='Seat')
   assert(Math.abs(seat[3]-seat[5]/2-S-H/2-.04)<.001)
   // Project every exported leaf and handle vertex through the quarter
   // turn. The handle projects farther than the door slab.
   let gap=Infinity,n=0
   for(const [name,part] of parts){
     if(!name.startsWith('amidships.RoomLeaf.'))continue
     const p=part.geometry.attributes.position
     for(let i=0;i<p.count;i++){
       const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(part.matrixWorld)
       if(Math.abs(v.x-entry.x)>.42||Math.abs(v.z-entry.s)>.1||v.y<entry.z||v.y>entry.z+2.05)continue
       n++
       const dx=v.x-entry.hx,ds=v.z-entry.hs
       for(let j=0;j<=90;j++){
         const t=hand*j*Math.PI/180,c=Math.cos(t),m=Math.sin(t)
         const x=entry.hx+dx*c+ds*m,s=entry.hs+ds*c-dx*m
         if(Math.abs(s-S)<H/2)gap=Math.min(gap,Math.abs(X-x)-W/2)
       }
     }
   }
   assert(n>60&&gap>.037&&gap<.039,[id,n,gap])
   console.log(id,n,'leaf vertices, minimum projected gap',gap.toFixed(3),'m')
   const [,,bx,bs]=rows.find(t=>t[1]==='Basin')
   assert(nav.washstands67.some(([k,x,s])=>k===id&&bx===x&&bs===s))
   for(const side of [-1,1]){
     probe(material+'chalk',bx-.024,bs+side*.159,1.12,0,0,-1,.177,.004)
     probe(material+'buff',bx+.173,bs+side*.12,1.20,0,0,-1,.10,.004)
   }
   // Repeat the independently computed standing points as walks from
   // the central lane with both bedroom doors shut.
   const returns=readFileSync('docs/spaces/returns'+study+'.csv','utf8').split('\n').filter(r=>r.startsWith(id+',')).map(r=>r.split(','))
   assert.equal(returns.length,5)
   assert.deepEqual(returns.filter(t=>t[1]==='Bed').map(t=>t[12]).sort(),['aft','forward'])
   for(const speed of [1,3,6]){
     const p={x:hand*1.5,y:-94.575,level:'C'}
     function go(x,s){
       const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(t*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),t/steps,speed)
       assert(p.level==='C'&&clear(p.x,p.y,p.level)&&Math.hypot(p.x-x,p.y+s)<.001,[id,speed,x,s,p.x,p.y])
     }
     for(const [,,x,s] of returns){
       go(hand*1.5,+s)
       go(+x,+s)
       go(hand*1.5,+s)
       go(hand*1.5,94.575)
     }
   }
 }
}finally{useDoorCollision(null)}
console.log('Four lower beds, two washstands,',rays,'mesh rays, 30 fixture returns')

// Feasibility of reusing the 1.78 × .66 sofa opposite the existing lower.
// Rerun the comparison when the fore wing is registered again.
for(const id of ['C-40','C-42','C-44','C-46']){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 const [,,x,s,w,h,,axis]=nav.fit28.find(t=>t[0]===id&&t[1]==='Bed')
 if(axis||nav.fit28.some(t=>t[0]===id&&t[1]==='Sofa'))continue
 const parallel=r-.10-.66-(x+w/2),end=Math.max(s-h/2-a-.05,b-.05-s-h/2)
 if(parallel<.42&&end<.66)
   console.log(id,'repeated sofa excluded, aisle',parallel.toFixed(3),'m, longest end gap',end.toFixed(3),'m')
}
