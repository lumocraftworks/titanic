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
   if(name!=='shell.chalk'&&name!=='shell.CabinLining.chalk'&&!name.startsWith('shell.CabinReveal.')&&!name.startsWith('amidships.RoomLeaf.')&&!name.startsWith(region))return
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
const trims=nav.cabinLights.filter(o=>o.trimEnds)
assert(!trims.some(o=>o.room==='C-38')&&trims.some(o=>o.room==='Port single cabin passage'))
const reveals=[...parts.entries()].filter(([n])=>n.startsWith('shell.CabinReveal.')||n==='shell.chalk'||n==='shell.CabinLining.chalk').map(([,p])=>p)
let caps=0
for(const o of trims){
 const {room,hand,s,w,h,z,width,height}=o
 const [,a,b]=nav.accommodation.find(([label,start,end])=>label===room&&s>start&&s<end)
 const X=hand*(s<34.25?12.60:s<59.75?13.19:13.52)
 for(const d of [-1,1]){
   const u=d===-1?a+.05:b-.05
   if(Math.abs(s-u)>=w+.084)continue
   const local=(s-u)*hand
   assert(o.trimEnds.some(t=>Math.abs(local-t)<.0001))
   const t=u-.1*d
   probe('shell.chalk',X-hand*.10,t,z-Z(X-hand*.10,t),0,d,0,.10,.0005)
   // Cast from outside the cabin independently of the partition mesh.
   for(const [m,offset,depth,rise] of [['chalk',.084,.105,-h-.032],
       ['deck',.073,.042,h+.024],['deck',.073,.042,-h-.024],['chalk',.052,.034,0]]){
     const end=s+d*Math.min(Math.abs(s-u),w+offset)
     const x=X-hand*depth,T=end+d*.08
     probe('shell.CabinReveal.'+m,x,T,z+rise-Z(x,T),0,-d,0,.08,.0005)
     caps++
   }
 }
 for(const dir of [-1,1])for(let j=0;j<24;j++){
   const alpha=j*Math.PI/12,c=Math.cos(alpha),radius=.78*Math.min(height/2,width/2/Math.abs(c))
   const R=new Raycaster(new Vector3(X+hand*.75-dir*1.75,z+radius*Math.sin(alpha),s+radius*c),new Vector3(dir,0,0),0,3.5)
   R.firstHitOnly=true
   const hits=R.intersectObjects(reveals,false)
   rays++
   assert(hits.length&&hits.every(o=>o.object.userData.name==='shell.CabinReveal.pane'),[room,s,dir,j,hits.map(o=>o.object.userData.name)])
 }
}
assert(caps>=4*trims.length)
console.log(trims.length,'trimmed lights,',caps,'end faces and',48*trims.length,'glazing paths')
const ledger=readFileSync('docs/spaces/cabins28.csv','utf8').split('\n')
const desk=region+'Dresser195.'
for(const [id,h] of [['C-111',1],['C-118',-1]]){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 const fit=nav.fit28.filter(t=>t[0]===id)
 assert.deepEqual(fit.map(t=>t[1]),['Bed','Bed','Basin','Press','Desk'])
 const [,,,,,,,places,optional,inventory]=ledger.find(t=>t.startsWith(id+',')).split(',')
 assert(places==='2'&&optional==='1'&&inventory.includes('Bed(2)')&&inventory.includes('Desk(1)'))
 assert.equal(nav.pullman.filter(t=>t===id).length,1)
 assert(!nav.upper29.includes(id))
 const mat=region+'Cabin.11.'+(h>0?'S':'P')+'.'
 const [outer,inner,stand,,table]=fit
 assert(Math.abs(outer[2])>2&&Math.abs(inner[2])<1)
 for(const [,,x,s,w,len,d,axis] of [outer,inner]){
   assert(len===1.97&&w===.84&&!axis&&!clear(x,-s,'C'))
   assert(x-w/2>l+.05&&x+w/2<r-.05&&s-len/2>a+.05)
   const head=s+d*len/2
   // The frame remains level on a sloping deck.
   const local=(X,S)=>Z(x,s)-Z(X,S)
   probe(mat+'chalk',x,head-d*.28,1+local(x,head-d*.28),0,0,-1,.374)
   const foot=s-d*(len/2-.28)
   probe(mat+'chalk',x,foot,1+local(x,foot),0,0,-1,.453)
   for(const end of [-1,1])for(const side of [-1,1]){
     const X=x+side*(w/2-.04),S=s+end*d*(len/2-.04)
     probe(mat+'buff',X,S,1.12+local(X,S),0,0,-1,end===1?.119:.379)
     probe(mat+'deck',X,S,-.09,0,0,1,.088,.001)
   }
   if(Math.abs(x)>2){
     assert.equal(d,-h)
     probe(mat+'deck',x,s,1.43,h,0,0,.318)
     probe(mat+'chalk',x,s,1.43,h,0,0,.303)
     probe(mat+'iron',x,s,1.255,h,0,0,.28)
     probe(mat+'buff',x,s,1.82,h,0,0,.268)
     for(const j of [-1,1]){
       probe(mat+'buff',x,s+j*.72,1.78,h,0,0,.2755)
       probe(mat+'buff',x,s+j*.805,1.26+local(x,s+j*.805),h,0,0,.284)
     }
   }else{
     assert.equal(d,h)
     for(const [name,offset,z,depth] of [['Call195.chalk',.234,1.145,.044],['Lamp195.buff',.234,1.45,.203],['Basket195.buff',.59,1.12,.13]]){
       probe('shell.chalk',x,head-d*offset,z,-h,0,0,.47)
       probe(region+name,x,head-d*offset,z,-h,0,0,.47-depth,.004)
     }
   }
 }
 const [,,bx,bs]=stand
 assert(nav.washstands67.some(t=>t[0]===id&&t[1]===bx&&t[2]===bs))
 for(const side of [-1,1]){
   probe(mat+'chalk',bx-.024,bs+side*.159,1.12,0,0,-1,.177,.004)
   probe(mat+'buff',bx+.173,bs+side*.12,1.20,0,0,-1,.1,.004)
 }
 const [,,x,s,w,depth,d,axis]=table
 assert(x===1.525*h&&w===.89&&depth===.47&&d===-1&&axis===1)
 assert(!clear(x,-s,'C'))
 probe(desk+'deck',x,s+.08,1,0,0,-1,.171,.003)
 probe(desk+'iron',x,s+.31,1.45,0,-1,0,.467)
 for(const side of [-1,1]){
   for(const end of [-1,1]){
     const X=x+side*.395,S=s+end*.177
     probe(desk+'deck',X,S,-.09,0,0,1,.087)
   }
   probe(desk+'deck',x+side*.328,s-.089,1.22,0,0,-1,.179)
   probe(desk+'buff',x+side*.328,s+.15,.923,0,-1,0,.077)
 }
 for(const i of [-1,0,1])
   probe(desk+'buff',x+i*.276,s+.34,.708,0,-1,0,.105)
 const entry=doors.leaves.find(t=>t.label===id)
 assert(entry.ux===h&&Math.abs(entry.hx-1.206*h)<.001)
 for(const side of [-1,1])
   probe('amidships.RoomLeaf.buff',entry.x+.285*h,b+.19*side,.99,0,-side,0,.102)
}
useDoorCollision(doors.blocks)
try{
 for(const [id,h,study] of [['C-111',1,98],['C-118',-1,106]]){
   const entry=doors.leaves.find(t=>t.label===id)
   const pts=readFileSync('docs/spaces/returns'+study+'.csv','utf8').split('\n').filter(t=>t.startsWith(id+',')).map(t=>t.split(','))
   assert.deepEqual(pts.map(t=>t[1]),['Bed','Bed','Basin','Press','Desk'])
   for(const speed of [1,3,6]){
     const p={x:0,y:-91.71,level:'C'},lane=1.525*h,x=1.62*h
     function go(u,v){
       const dx=u-p.x,dy=-v-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*30)
       for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dx,dy),t/n,speed)
       assert(p.level==='C'&&clear(p.x,p.y,'C')&&Math.hypot(p.x-u,p.y+v)<.001,[id,speed,u,v,p.x,p.y])
     }
     function swing(open){
       const eye={x:p.x,y:Z(p.x,-p.y)+1.6,z:-p.y}
       assert.equal(doors.target(eye,{x:0,z:Math.sign(entry.s+p.y)},'C')?.label,id)
       assert(doors.set(entry,open,eye))
       for(let i=0;i<22;i++){
         doors.advance(1/60,eye)
         assert(clear(p.x,p.y,'C'))
       }
       assert.equal(entry.progress,Number(open))
     }
     go(x,91.71)
     swing(true)
     assert(Math.abs(entry.ds+1)<.001)
     go(x,90.06)
     swing(false)
     go(lane,90.06)
     for(const [,,X,S] of pts){
       go(lane,+S)
       go(+X,+S)
       go(lane,+S)
     }
     go(lane,90.06)
     go(x,90.06)
     swing(true)
     go(x,91.71)
     swing(false)
     go(0,91.71)
   }
 }
}finally{useDoorCollision(null)}
console.log('Four lower berths, two stowed uppers, two dressing tables,',rays,'rays, six entries and 30 fixture approaches')
