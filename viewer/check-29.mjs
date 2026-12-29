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
assert.equal(rooms.length,282)
assert.equal(leaves.length,766+leaves.filter(d=>d.gate55||d.gate325||d.gate488||d.gate500||d.gate504||d.gate508||d.gate512||d.gate544||d.gate551||d.gate553||d.gate519||d.gate520||d.gate521||d.gate530||d.gate565||d.gate593||d.gate608||d.gate613||d.gate618||d.study===316||d.study===326||d.study===331||d.study===346||d.study===353||d.study===357||d.study===360||d.study===361||[363,364,365,367,368,369,370,374,378,392,401,408,410,411,412,415,417,419,421,423,431,432,434].includes(d.study)).length+nav.midRooms.length+nav.forwardCabins.length+nav.lowerRooms.length+5+leaves.filter(d=>d.secondary).length+nav.leisureDoors.filter(d=>d[4]).length+nav.quarterDoors.filter(([,,,,id,outer])=>id&&!outer).length)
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
const bound=new Set(),rails=new Map()
const grips=new Set(),hinges=new Set(),pulls=new Set()
const paired=['ThirdSide','GrandEntry','GrandLobby','LobbyLeaf','ChartLocker']
const groups=Object.groupBy(leaves.filter(d=>paired.includes(d.family)||d.kind==='press'),
 d=>d.kind==='press'?d.label:d.family+Math.sign(d.x)+(d.entrance54??""))
assert.equal(Object.keys(groups).length,160)
for(const pair of Object.values(groups)){
 assert.equal(pair.length,2)
 const [a,b]=pair.sort((a,b)=>a.s-b.s||a.x-b.x)
 const gap=Math.hypot(a.s-b.s,a.x-b.x)-(a.w+b.w)/2
 assert.equal(a.ux+b.ux,0)
 assert.equal(a.us+b.us,0)
 assert.equal(a.turn,-b.turn)
 assert((b.x-a.x)*a.ux+(b.s-a.s)*a.us>0)
 assert(Math.abs(a.z-b.z)<.001)
 if(a.kind!=='press'&&a.family!=='ChartLocker')assert(Math.abs(gap-.004)<.00001,a.family)
}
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
       if(d.roundLight!==undefined&&d.kind!=='front'&&Math.abs(original[i+1]-d.z-.75)<.0001){
         const depth=Math.abs((original[i]-d.x)*d.us-(original[i+2]-d.s)*d.ux)
         // Study 478 keeps both applied rails on a thinner core with the pivot at one face.
         const compact=d.label==='G Deck · Third-class room by court'&&Math.abs(d.s-14.685)<.0001
         const [front,back]=compact?[.010,.038]:[.099,.032]
         const face=Math.abs(depth-front)<.0001?1:Math.abs(depth-back)<.0001?2:0
         rails.set(d,(rails.get(d)||0)|face)
       }
       if(paired.includes(d.family)||d.kind==='press'){
         const x=original[i]-d.x,s=original[i+2]-d.s,h=original[i+1]-d.z
         const along=x*d.ux+s*d.us
         if(d.kind==='press'){
           if(Math.abs(x*d.us-s*d.ux)>.056&&h>.74&&h<.89){
             assert(along>0,d.label)
             pulls.add(d)
           }
         }else{
           const depth=d.family==='ChartLocker'?-s:x*Math.sign(d.x)
           if((depth>.12||depth<-.06)&&h>.97&&h<1.03){
             assert(along>.025,d.family+' grip on hinge edge')
             grips.add(d)
           }
           const pin=d.family==='LobbyLeaf'||d.family==='GrandLobby'
             ?Math.abs(Math.hypot(depth-.065,along+d.w/2)-.017)<.00001
             :depth>.1&&Math.abs(along)>d.w/2-.025
           if(pin&&h>.27&&h<.39){
             assert(along<0,d.family+' hinge at meeting edge')
             hinges.add(d)
           }
         }
       }
       const radius=a=>{
         const shift=a===p?(d.slide||0):0
         return Math.hypot(a[i]-d.hx+shift*d.ux,a[i+2]-d.hs+shift*d.us)
       }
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
for(const d of leaves)if(d.roundLight!==undefined&&d.kind!=='front')assert.equal(rails.get(d),3,d.family+' '+d.label)
console.log(rails.size,'joinery leaves with rails on both faces')
assert.equal(grips.size,18)
assert.equal(hinges.size,18)
assert.equal(pulls.size,302)
console.log('160 hinge and cupboard pairs passed (Study 55 pairs checked separately)')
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
assert.equal(cupboards.size,151)
for(const d of rooms)for(const side of [-1,1]){
 const dx=d.us*side,ds=-d.ux*side
 const eye={x:d.x+.37*dx,z:d.s+.37*ds,y:d.z+1.5}
 const dir={x:-dx,z:-ds}
 assert.equal(system.target(eye,dir,'C')?.label,d.label)
}
console.log('151 paired cupboards and room targeting from both sides passed')
