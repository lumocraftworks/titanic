import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map(),region='room-bridge-1.'
for(const file of ['shell','bridge','room-bridge-0','room-bridge-1']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   if(!['shell.chalk','shell.deck','shell.CabinHead70.deck','shell.buff'].includes(name)&&!name.startsWith('bridge.RoomLeaf.')&&!name.startsWith('room-bridge-'))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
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
for(let n=1;n<=6;n++){
 const id='C-'+n
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 const entry=doors.leaves.find(t=>t.label===id)
 for(let i=0;i<=14;i++)for(let j=0;j<=14;j++){
   const x=l+.14+(r-l-.28)*i/14,s=a+.14+(b-a-.28)*j/14
   probe('shell.deck',x,s,.095,0,0,-1,.095,.004)
   probe('shell.chalk',x,s,2.4,0,0,1,.137,.004)
 }
 for(const longitudinal of [true,false])for(const side of [-1,1]){
   const dx=longitudinal?side:0,ds=longitudinal?0:side
   for(let j=1;j<20;j++){
     const x=longitudinal?(side<0?l:r):l+(r-l)*j/20
     const s=longitudinal?a+(b-a)*j/20:(side<0?a:b)
     if(s===b&&Math.abs(x-entry.x)<=.43)continue
     for(const h of [.015,1.35,2.52])
       probe('shell.chalk',x-dx*.11,s-ds*.11,h,dx,ds,0,.06,.001)
   }
 }
}
console.log(rays,'deck, ceiling and partition probes')
const ledger=readFileSync('docs/spaces/cabins28.csv','utf8').split('\n')
const desk='room-bridge-0.Dresser195.'
const endFaces=['shell.deck','shell.chalk','shell.buff','bridge.RoomLeaf.deck','shell.CabinHead70.deck'].map(t=>parts.get(t))
for(let n=1;n<=6;n++){
 const id='C-'+n,side=n%2?1:-1,stagger=n===3||n===4?-side:side
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id),mid=(l+r)/2
 const door=doors.leaves.find(t=>t.label===id)
 const [,,,,,,,places,extra,schedule]=ledger.find(t=>t.startsWith(id+',')).split(',')
 assert(places==='2'&&extra==='1'&&schedule.includes('Bed(2)')&&schedule.includes('Desk(1)'))
 assert(nav.pullman.includes(id)&&!nav.upper29.includes(id))
 assert(door.ux===stagger&&Math.abs(door.x-mid+.23125*stagger)<.001)
 for(const sign of [-1,1]){
   probe('bridge.RoomLeaf.buff',door.x+stagger*.285,b+.19*sign,door.z+.99-Z(door.x+stagger*.285,b+.19*sign),0,-sign,0,.102)
   for(const u of [-.425,-.3,0,.30,.425])for(const h of [.05,.99,2.028,2.06,2.15,2.18,2.35]){
     const ray=new Raycaster(new Vector3(door.x+u,door.z+h,b+sign*.18),new Vector3(0,0,-sign),0,.36)
     rays++
     assert(ray.intersectObjects(endFaces,false).length,[id,sign,u,h])
   }
 }
 const fit=nav.fit28.filter(row=>row[0]===id)
 assert.deepEqual(fit.map(row=>row[1]),['Bed','Bed','Desk','Basin','Press'])
 const suffix=side>0?'S.':'P.',bed=region+'Cabin.2.'+suffix,basin='room-bridge-0.Cabin.1.'+suffix
 for(const [i,[,,x,s,w,len,d,axis]] of fit.slice(0,2).entries()){
   assert(w===.84&&len===1.97&&!axis&&d===(i?side:-side))
   assert(Math.abs(s-(d===-stagger?b-1.085:a+1.085))<.001)
   const local=(X,S)=>Z(x,s)-Z(X,S)
   for(const end of [-1,1]){
     const T=s+end*d*(len/2-.28)
     probe(bed+'chalk',x,T,1+local(x,T),0,0,-1,end===1?.374:.453)
     for(const sign of [-1,1]){
       const X=x+sign*(w/2-.04),S=s+end*d*(len/2-.04)
       probe(bed+'deck',X,S,-.09,0,0,1,.088,.001)
       probe(bed+'buff',X,S,1.12+local(X,S),0,0,-1,end===1?.119:.379)
     }
   }
   if(i===0){
     probe(bed+'deck',x,s,1.43,side,0,0,.318)
     probe(bed+'chalk',x,s,1.43,side,0,0,.303)
     probe(bed+'iron',x,s,1.255,side,0,0,.28)
     probe(bed+'buff',x,s,1.82,side,0,0,.268)
   }else{
     for(const [name,offset,h,depth] of [['Call199.chalk',.234,1.145,.044],['Lamp199.buff',.234,1.45,.203],['Basket199.buff',.59,1.12,.13]]){
       const T=s+d*(len/2-offset)
       probe('shell.chalk',x,T,h,-d,0,0,.47)
       probe(region+name,x,T,h,-d,0,0,.47-depth,.004)
     }
   }
 }
 const [,,x,s]=fit[2],[,,bx,bs]=fit[3],[,,px,ps]=fit[4]
 assert((x-mid)*stagger>1&&(px-mid)*stagger< -1&&Math.abs(bx-mid)<.001)
 assert(nav.washstands67.some(t=>t[0]===id&&t[1]===bx&&t[2]===bs))
 probe(desk+'deck',x,s+.08,1+Z(x,s)-Z(x,s+.08),0,0,-1,.171)
 probe(desk+'iron',x,s+.31,1.45,0,-1,0,.467)
 for(const sign of [-1,1]){
   for(const end of [-1,1])probe(desk+'deck',x+sign*.395,s+end*.177,-.09,0,0,1,.087)
   // Pick the middle of the first sloping facet instead of a rim vertex.
   const angle=Math.PI/20,R=.152*Math.cos(angle)
   const X=bx+sign*R*Math.cos(angle),S=bs+.024+R*Math.sin(angle)
   probe(basin+'chalk',X,S,1.12+Z(bx,bs)-Z(X,S),0,0,-1,.193,.001)
   const u=bx+sign*.12,v=bs-.173
   probe(basin+'buff',u,v,1.20+Z(bx,bs)-Z(u,v),0,0,-1,.10,.004)
 }
 const panels=doors.leaves.filter(t=>t.label===id+' wardrobe')
 assert(panels.length===2&&panels.every(t=>t.s<ps&&t.us===0))
}
console.log(rays,'rays including twelve lower beds, six folded uppers, dressing tables, lamps and basin fittings')
const entries=readFileSync('docs/spaces/returns82.csv','utf8').trim().split('\n').slice(1)
useDoorCollision(doors.blocks)
try{
 for(let n=1;n<=6;n++){
   const id='C-'+n
   const [,,b,l,r]=nav.accommodation.find(row=>row[0]===id)
   const mid=(l+r)/2
   const door=doors.leaves.find(t=>t.label===id)
   const hinges=doors.leaves.filter(t=>t.label===id+' wardrobe')
   assert.equal(hinges.length,2)
   const fixtures=nav.fit28.filter(t=>t[0]===id)
   const points=entries.filter(t=>t.startsWith(id+',')).map(t=>t.split(','))
   assert.equal(points.length,5)
   assert(points.every(row=>row[2]&&row[3]))
   const [, ,px,ps]=fixtures.find(t=>t[1]==='Press')
   for(const speed of [1,3,6]){
     const p={x:0,y:-18.99,level:'C'}
     const go=(x,s)=>{
       const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(t*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),t/steps,speed)
       assert(p.level==='C'&&Math.hypot(p.x-x,p.y+s)<.001&&clear(p.x,p.y,'C'),[id,speed,x,s,p.x,-p.y])
     }
     const swing=(entry,open)=>{
       const d=entry?door:hinges[0],eye={x:p.x,y:Z(p.x,-p.y)+1.60,z:-p.y}
       const dx=(entry?door.x:px)-p.x,ds=(entry?b:ps)+p.y,t=Math.hypot(dx,ds)
       const target=doors.target(eye,{x:dx/t,z:ds/t},'C')
       assert.equal(target?.label,d.label,[id,p.x,p.y,open])
       assert(doors.set(target,open,eye))
       for(let i=0;i<22;i++){
         doors.advance(1/60,eye)
         assert(clear(p.x,p.y,'C'),[id,'clear sweep'])
         for(const leaf of entry?[door]:hinges)for(let j=0;j<=32;j++){
           const x=leaf.hx+leaf.dx*leaf.w*j/32,s=leaf.hs+leaf.ds*leaf.w*j/32
           for(const [,kind,X,S,W,H] of fixtures){
             if(!entry&&kind==='Press')continue
             assert(Math.abs(x-X)>W/2+.04||Math.abs(s-S)>H/2+.04,[id,entry,kind,x,s])
           }
         }
       }
       assert.equal(d.progress,Number(open))
     }
     go(door.x,18.99)
     swing(true,true)
     go(door.x,17.26)
     swing(true,false)
     go(mid,17.26)
     for(const [,,x,s] of points){
       go(mid,+s)
       go(+x,+s)
       go(mid,+s)
     }
     go(mid,17.55)
     swing(false,true)
     swing(false,false)
     go(mid,17.26)
     go(door.x,17.26)
     swing(true,true)
     go(door.x,18.99)
     swing(true,false)
     go(0,18.99)
   }
 }
}finally{useDoorCollision(null)}
console.log('Six staggered pairs, six presses, 18 crossing returns and 90 fixture approaches')
