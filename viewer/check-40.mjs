import assert from 'node:assert/strict'
import {doorSystem} from './doors.js'
import {views,shortcuts,forwardCode,forwardRoom,nav,walk,clear,useDoorCollision,travelSpeed} from './walk.js'
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>['ForwardLeaf','B.FrontDoor'].includes(d.family))
assert.equal(doors.length,20)
useDoorCollision(sys.blocks)
assert.equal(nav.forwardCabins.length,18)
for(const [name] of nav.forwardCabins){
 const [,x,y,,,level]=views[shortcuts.indexOf(forwardCode(name))]
 assert.equal(level,'B')
 assert(clear(x,y,level),name)
 assert.equal(forwardRoom(x,-y)?.[0],name)
}
for(const side of [-1,1]){
 assert.equal(forwardRoom(side*8.96,26.53),undefined)
 assert.equal(forwardRoom(side*8,22.2)[0],side<0?'B-10':'B-9')
}
// A sofa can fit against a wall but still leave no place for a sitter.
for(const [name,type,x,s,w,h,sign,axis] of nav.forwardFit){
 if(type!=='Sofa')continue
 const approach=[-.4,0,.4].some(offset=>{
   const px=x+(axis?offset:sign*(w/2+.35))
   const ps=s+(axis?-sign*(h/2+.35):offset)
   return forwardRoom(px,ps)?.[0]===name&&clear(px,-ps,'B')
 })
 assert(approach,name+' sofa has no clear approach')
}
for(const d of doors){
 assert(!clear(d.x,-d.s,'B'),d.label)
 for(const sign of [-1,1]){
   const dx=d.us*sign,dz=-d.ux*sign
   const eye={x:d.x-dx*.39,z:d.s-dz*.39,y:d.z+1.5}
   assert.equal(sys.target(eye,{x:dx,z:dz},'B')?.label,d.label)
 }
 sys.set(d,true)
}
sys.advance(1)
let failed=0,count=0
for(const path of nav.forwardWalks)for(const seq of [path,[...path].reverse()])for(const pace of [1,3,6]){
 const pos={x:seq[0][0],y:-seq[0][1],level:'B'}
 for(const [x,s] of seq){
   const dx=x-pos.x,dy=-s-pos.y,time=Math.hypot(dx,dy)/travelSpeed(pace),n=Math.ceil(time*24)
   for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,dy),time/n,pace)
   if(Math.hypot(pos.x-x,pos.y+s)>.0001||!clear(x,-s,'B')||pos.level!=='B'){
     if(pace===1)console.log('blocked',pos,x,s)
     failed++
     break
   }
 }
 count++
}
assert.equal(failed,0)
useDoorCollision(null)
console.log(doors.length,'forward doors,',count,'two-way walks at 1×, 3× and 6×')
