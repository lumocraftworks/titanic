import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {doorSystem} from './doors.js'
import {nav,walk,useDoorCollision,views,clear} from './walk.js'
import {assets} from './sections.js'
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const {leaves,advance,blocks,set,bind,sync}=system
const rooms=leaves.filter(d=>d.kind==='room')
assert.equal(rooms.length,269)
assert.equal(leaves.length,740+nav.midRooms.length+nav.forwardCabins.length+nav.lowerRooms.length+5+nav.leisureDoors.filter(d=>d[4]).length+nav.quarterDoors.filter(([,,,,id,outer])=>id&&!outer).length)
useDoorCollision(blocks)
// Some B and C doorways share a footprint. Only a B leaf may stop a B walk.
const withoutC=doorSystem(nav.leaves.filter(d=>d.kind!=='room'),[],nav.obstacles)
const onlyC=doorSystem(nav.leaves.filter(d=>d.kind==='room'),[],nav.obstacles)
for(const d of rooms){
 assert(blocks(d.x,d.s,'C'),d.label)
 assert(!onlyC.blocks(d.x,d.s,'B'))
 assert.equal(blocks(d.x,d.s,'B'),withoutC.blocks(d.x,d.s,'B'))
}
for(const [label,x,y,,,level] of views)if(level==='C')assert(clear(x,y,level),label)
const bound=new Set()
const lobbyGrips=new Set(),lobbyHinges=new Set()
for(const file of assets){
 const buf=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 const group=new Group()
 scene.traverse(o=>{
   if(o.isMesh)bind(group,o.userData.name,o.geometry,o.material)
 })
 sync(group)
 for(const d of leaves)set(d,true)
 advance(.5)
 sync(group)
 for(const {ranges,p,original} of group.userData.doors??[]){
   for(const {leaf:d,start,end} of ranges){
     bound.add(d)
     for(let i=start;i<end;i+=3){
       if(d.family==='LobbyLeaf'){
         const depth=(original[i]-d.x)*Math.sign(d.x)
         const along=(original[i+2]-d.s)*d.us
         const h=original[i+1]-d.z
         // Inspect actual exported hardware, independent of the animated pivot.
         if(depth<-.06&&h>.97&&h<1.03){
           assert(along>.14,'Reverse grip on hinge edge')
           lobbyGrips.add(d)
         }
         if(depth>.1&&h>.27&&h<.39&&Math.abs(along)>.39){
           assert(along<0,'Hinge barrel at meeting edge')
           lobbyHinges.add(d)
         }
       }
       const radius=a=>Math.hypot(a[i]-d.hx,a[i+2]-d.hs)
       assert(Math.abs(radius(p)-radius(original))<.00003,d.label)
       assert(Math.abs(p[i+1]-original[i+1]-(d.lift||0))<.00001)
       assert(radius(p)<d.w+.22,d.label)
     }
   }
 }
 for(const d of leaves)set(d,false)
 advance(.5)
 sync(group)
 for(const {p,original} of group.userData.doors??[])assert(p.every((x,i)=>Math.abs(x-original[i])<.00001))
}
assert.equal(lobbyGrips.size,4)
assert.equal(lobbyHinges.size,4)
assert.deepEqual(leaves.filter(d=>!bound.has(d)).map(d=>d.label),[])
console.log(bound.size,'registered leaves recovered from GLBs, moved rigidly and restored')
for(const d of rooms){
 for(const speed of [1,3,6])for(const dir of [-1,1]){
   const dx=Math.abs(d.us),ds=Math.abs(d.ux)
   const start=()=>({level:'C',x:d.x-dir*.37*dx,y:-d.s+dir*.37*ds})
   const go=p=>{
     for(let i=0;i<8;i++)walk(p,dir,0,dx?Math.PI/2:Math.PI,.0925/(1.4*speed),speed)
     return dir*((p.x-d.x)*dx+(-p.y-d.s)*ds)
   }
   assert(go(start())<0,d.label)
   set(d,true)
   advance(1)
   assert(!set(d,false,{x:d.x,z:d.s}))
   assert(go(start())>.36,d.label)
   set(d,false)
   advance(1)
 }
}
console.log(rooms.length,'closed and open thresholds in both directions at 1×, 3× and 6×')

for(const d of rooms)set(d,true)
advance(1)
for(const d of rooms){
 for(let i=-4;i<=4;i++)assert(!blocks(d.x+d.us*i*.0925,d.s-d.ux*i*.0925,'C'),d.label)
 for(const [room,type,x,s,w,h] of nav.fit28){
   if(Math.abs(d.x-x)>2||Math.abs(d.s-s)>2)continue
   for(let i=1;i<=12;i++){
     const a=Math.abs(d.hx+d.dx*d.w*i/12-x),b=Math.abs(d.hs+d.ds*d.w*i/12-s)
     assert(a>=w/2+.027||b>=h/2+.027,d.label+' hits '+room+' '+type)
   }
 }
}
assert.equal(nav.upper29.length,60)
for(const key of ['C-9','C-15','C-117']){
 assert(nav.upper29.includes(key))
 assert.equal(nav.fit28.filter(([name,type])=>name===key&&type==='Bed').length,2)
}
console.log('All-open room approaches, fitted footprints and three documented triple examples passed')

const cupboards=new Set()
for(const d of leaves.filter(d=>d.kind==='press')){
 const pair=leaves.filter(o=>o.kind==='press'&&o.label===d.label)
 assert.equal(pair.length,2)
 set(d,true)
 assert(pair.every(o=>o.open))
 set(d,false)
 cupboards.add(d.label)
}
assert.equal(cupboards.size,152)
for(const d of rooms)for(const side of [-1,1]){
 const dx=d.us*side,ds=-d.ux*side
 const eye={x:d.x+.37*dx,z:d.s+.37*ds,y:d.z+1.5}
 const dir={x:-dx,z:-ds}
 assert.equal(system.target(eye,dir,'C')?.label,d.label)
}
console.log('152 paired cupboards and room targeting from both sides passed')
