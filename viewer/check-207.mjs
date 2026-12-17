import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map(),region='room-bridge-1.'
for(const file of ['shell','bridge','room-bridge-1']){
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
for(let n=9;n<=10;n++){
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
     if(s===a&&Math.abs(x-entry.x)<=.43)continue
     for(const h of [.015,1.35,2.52]){
       probe('shell.chalk',x-dx*.11,s-ds*.11,h,dx,ds,0,.06,.001)
     }
   }
 }
 // Seal the former opening on the branch side, including its head.
 for(const j of [-1,1])for(let k=-8;k<=8;k++)for(let i=0;i<=24;i++){
   const x=entry.x+k*.05
   probe('shell.chalk',x,b+j*.12,.06+i*.1,0,-j,0,.07,.001)
   assert(!clear(x,-b,'C'))
 }
}
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
console.log(rays,'deck, ceiling and partition probes')
const ledger=readFileSync('docs/spaces/cabins28.csv','utf8').split('\n')
const endFaces=['shell.deck','shell.chalk','shell.buff','bridge.RoomLeaf.deck','shell.CabinHead70.deck'].map(t=>parts.get(t))
for(let n=9;n<=10;n++){
 const id='C-'+n,side=n%2?1:-1
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id),mid=(l+r)/2
 const door=doors.leaves.find(t=>t.label===id)
 const room=n===9?'C134':'C092',link=n===9?'X432':'X431',former=n===9?'C138':'C096'
 const gate=atlas.links.find(t=>t.id===link)
 assert.equal(gate.name,id)
 assert.deepEqual(gate.points,[['C',19.53,side*7.915]])
 assert.deepEqual(gate.spaces.slice().sort(),['C086',room])
 assert.deepEqual(atlas.spaces.find(o=>o.id===room).access,[link])
 assert(atlas.spaces.find(o=>o.id==='C086').access.includes(link))
 assert(!atlas.spaces.find(o=>o.id===former).access.includes(link))
 assert.deepEqual(nav.roomDoors.filter(o=>o[4]===id),[['C',19.53,side*7.915,.86,id,'s']])
 assert(!nav.cabinLights.some(o=>o.room===id))
 const [,,,,,,,places,extra,schedule]=ledger.find(t=>t.startsWith(id+',')).split(',')
 assert(places==='3'&&extra==='0'&&schedule.includes('Bed(2)')&&schedule.includes('Desk(1)'))
 assert(!nav.pullman.includes(id)&&nav.upper29.includes(id))
 assert(door.ux===side&&Math.abs(door.x-mid)<.001&&Math.abs(door.s-a)<.001)
 for(const sign of [-1,1]){
   probe('bridge.RoomLeaf.buff',door.x+side*.285,a+.19*sign,door.z+.99-Z(door.x+side*.285,a+.19*sign),0,-sign,0,.102)
   for(const u of [-.425,-.3,0,.30,.425])for(const h of [.05,.99,2.028,2.06,2.15,2.18,2.35]){
     const ray=new Raycaster(new Vector3(door.x+u,door.z+h,a+sign*.18),new Vector3(0,0,-sign),0,.36)
     rays++
     assert(ray.intersectObjects(endFaces,false).length,[id,sign,u,h])
   }
 }
 const fit=nav.fit28.filter(row=>row[0]===id)
 assert.deepEqual(fit.map(row=>row[1]),['Bed','Bed','Desk','Basin','Press','Seat'])
 const suffix=side>0?'S.':'P.',bed=region+'Cabin.2.'+suffix,basin=bed
 for(const [i,[,,x,s,w,len,d,axis]] of fit.slice(0,2).entries()){
   assert(w===.84&&len===1.97&&!axis&&d===(i?-side:side))
   assert(Math.abs(s-(i?a+1.085:b-1.085))<.001)
   assert(Math.abs(x-side*(i?8.86:6.97))<.001)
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
     probe(bed+'deck',x,s,1.43,-side,0,0,.318)
     probe(bed+'chalk',x,s,1.43,-side,0,0,.303)
     probe(bed+'iron',x,s,1.255,-side,0,0,.28)
     probe(bed+'buff',x,s,1.82,-side,0,0,.268)
     const T=s+d*(len/2-.59)
     probe('shell.chalk',x,T,1.12,-d,0,0,.47)
     probe(region+'Basket207.buff',x,T,1.12,-d,0,0,.34,.004)
   }
 }
 const [,,x,s]=fit[2],[,,bx,bs]=fit[3],[,,px,ps]=fit[4]
 assert((x-mid)*side< -1&&(px-mid)*side< -1&&Math.abs(bx-mid)<.001)
 assert(nav.washstands67.some(t=>t[0]===id&&t[1]===bx&&t[2]===bs))
 probe(bed+'deck',x,s,1,0,0,-1,.171)
 probe(bed+'iron',x+side*.31,s,1.45,-side,0,0,.4635)
 for(const sign of [-1,1]){
   // Pick the middle of the first sloping facet instead of a rim vertex.
   const angle=Math.PI/20,R=.152*Math.cos(angle)
   const X=bx+sign*R*Math.cos(angle),S=bs-.024-R*Math.sin(angle)
   probe(basin+'chalk',X,S,1.12+Z(bx,bs)-Z(X,S),0,0,-1,.193,.001)
   const u=bx+sign*.12,v=bs+.173
   probe(basin+'buff',u,v,1.20+Z(bx,bs)-Z(u,v),0,0,-1,.10,.004)
 }
 const [,,seatX,seatS]=fit[5]
 probe(basin+'deck',seatX,seatS,1,0,0,-1,.475)
 for(const [,,x,s,w,h,,axis] of fit.slice(2).filter(t=>t[1]!=='Press')){
   for(const i of [-1,1])for(const j of [-1,1]){
     probe(bed+'deck',x+i*(w/2-(axis?.06:.055)),s+j*(h/2-(axis?.055:.06)),-.09,0,0,1,.088)
   }
 }
 const panels=doors.leaves.filter(t=>t.label===id+' wardrobe')
 assert(panels.length===2&&panels.every(t=>(t.x-px)*side>0&&t.ux===0))
}
console.log(rays,'rays including four lower beds, two folded uppers, dressing tables, wire baskets and basin fittings')
const entries=readFileSync('docs/spaces/returns82.csv','utf8').trim().split('\n').slice(1)
useDoorCollision(doors.blocks)
try{
 for(let n=9;n<=10;n++){
   const id='C-'+n
   const [,a,b,l,r]=nav.accommodation.find(row=>row[0]===id)
   const mid=(l+r)/2
   const door=doors.leaves.find(t=>t.label===id)
   const hinges=doors.leaves.filter(t=>t.label===id+' wardrobe')
   assert.equal(hinges.length,2)
   const fixtures=nav.fit28.filter(t=>t[0]===id)
   const points=entries.filter(t=>t.startsWith(id+',')).map(t=>t.split(','))
   assert.equal(points.length,6)
   assert(points.every(row=>row[2]&&row[3]))
   const [, ,px,ps]=fixtures.find(t=>t[1]==='Press')
   for(const speed of [1,3,6]){
     const hand=Math.sign(door.x),p={x:hand*4.1,y:-53.2,level:'C'}
     const go=(x,s)=>{
       const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(t*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),t/steps,speed)
       assert(p.level==='C'&&Math.hypot(p.x-x,p.y+s)<.001&&clear(p.x,p.y,'C'),[id,speed,x,s,p.x,-p.y])
     }
     const swing=(entry,open)=>{
       const d=entry?door:hinges[0],eye={x:p.x,y:Z(p.x,-p.y)+1.60,z:-p.y}
       const dx=(entry?door.x:px)-p.x,ds=(entry?a:ps)+p.y,t=Math.hypot(dx,ds)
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
     go(hand*5.8,53.2)
     go(hand*5.8,18.99)
     go(door.x,18.99)
     swing(true,true)
     go(door.x,20.70)
     swing(true,false)
     go(mid,20.70)
     for(const [,,x,s] of points){
       go(mid,+s)
       go(+x,+s)
       go(mid,+s)
     }
     go(mid,20.00)
     swing(false,true)
     swing(false,false)
     go(mid,20.70)
     go(door.x,20.70)
     swing(true,true)
     go(door.x,18.99)
     swing(true,false)
     go(hand*5.8,18.99)
     go(hand*5.8,53.2)
     go(hand*4.1,53.2)
   }
 }
}finally{useDoorCollision(null)}
console.log('Two inboard triples, two presses, six Grand returns and 36 fixture approaches')
