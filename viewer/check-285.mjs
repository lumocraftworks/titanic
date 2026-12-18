import assert from 'node:assert/strict'
import {guidance,nav,forwardRoom,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const byName=n=>sys.leaves.find(d=>d.family==='ForwardLeaf'&&d.label===n)
const near=(x,y)=>assert(Math.abs(x-y)<.001,[x,y])
const length=47.6666,width=48.681
const cross=(length+width)/2
let walks=0
function exercise(line,labels){
 const leaves=labels.map(byName)
 for(const d of leaves){
   assert(!clear(d.x,-d.s,'B'))
   sys.set(d,true)
 }
 sys.advance(1)
 for(const speed of [1,3,6])for(const route of [line,[...line].reverse()]){
   const pos={x:route[0][0],y:-route[0][1],level:'B'}
   assert(clear(pos.x,pos.y,pos.level))
   for(const [x,s] of route.slice(1)){
     const dx=x-pos.x,dy=-s-pos.y,d=Math.hypot(dx,dy),time=d/travelSpeed(speed)
     for(let j=0,n=Math.ceil(time*30);j<n;j++)walk(pos,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(pos.level==='B'&&Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s,speed,labels}))
   }
   walks++
 }
 for(const d of leaves)sys.set(d,false)
 sys.advance(1)
}
useDoorCollision(sys.blocks)
try{
 for(const sign of [-1,1]){
   const side=sign<0?'port':'starboard'
   const bedroom=sign<0?'B-42':'B-43',closet='Wardrobe room · '+side
   assert(guidance({x:sign*4.85,y:-49.18,level:'B'}).includes(bedroom))
   assert(guidance({x:sign*6.45,y:-49.18,level:'B'}).includes('wardrobe'))
   const d=byName(closet)
   near(d.s,49.18)
   near(d.x,5.65*sign)
   assert.equal(d.turn*d.us,-sign)
   assert(!clear(sign*4.36,-d.s,'B'))
   assert.equal(forwardRoom(sign*4.85,d.s)[0],closet)
   assert.equal(forwardRoom(sign*6.45,d.s)[0],bedroom)
   const aisle=(52.2836+53.198)/2
   exercise([[3.71,aisle],[7.59,aisle],[7.59,d.s],[4.85,d.s],[4.85,49.85]].map(([x,s])=>[x*sign,s]),[bedroom,closet])
   exercise([[sign*3.71,cross],[sign*1.53,cross],[sign*1.53,49.73]],['Lift lobby bath · '+side])
 }
 exercise([[-3.71,cross],[-1.93,cross],[-1.93,45.95]],['B-50'])
 exercise([[3.71,cross],[-.43,cross],[-.43,46.29],[1.47,46.29],[1.47,45]],['Ladies’ lavatory · starboard'])
}finally{useDoorCollision()}
console.log(walks,'directed B accommodation walks opening only the required leaves')
