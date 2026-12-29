// Recheck 501 on the new transverse passages. Four former stand locations
// and all seven apertures share a single explicit route and sightline test.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {nav,clear,floor,p as eyes,shortcuts,views,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {marks485} from './marks485.mjs'
import {meshes,name} from './sightlines457.mjs'
import {visit558} from './branches558.mjs'

const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const rows=readFileSync('docs/spaces/windows28.csv','utf8').split('\n')
const cast=await meshes(['after','fine-after'],183)
const start=views[shortcuts.indexOf('EPORT501')]
const expected=new Map([[1740,367],[1755,161],[1764,null],[1776,162],[1796,162],[1828,164],[1839,164]])
let returns=0,targets=0,sweep=0,lights=0
assert.equal(nav.transverse501.length,6)
for(const [key,x,s,d] of nav.stands558){
 const [,i]=nav.bays558.find(([k])=>k===key)
 const [,a,b,l,r]=nav.lowerRooms[i-1]
 assert(x-.327>l+.037&&x+.327<r-.037)
 assert(Math.abs(s-(d>0?a+.15:b-.15))<.001)
 assert(nav.transverse501.some(([k,u,t])=>k==='E'&&u===x&&t===s))
 assert(!clear(x,-s,'E'))
}
useDoorCollision(doors.blocks)
try{
 for(const [id,k,t,D,face,atlas,n,shift,high,low] of marks485.filter(row=>row[5]==='E074')){
   const [deck,side,T,X,Z,,,diameter]=rows[id].split(',')
   assert.deepEqual([deck,side,+T,D,+diameter,k,n,shift],['E','starboard',t,390,.39,1,expected.get(id),0])
   const [a,b,x]=id===1764?[169.49,170.55,12.94]:id===1740?[165.80,166.37,12.94]:
     id===1755?[166.37,169.49,12.94]:id<=1796?[170.55,173.70,12.77]:[178.49,181.35,11.98]
   assert(Math.abs(x-face-.037)<.001)
   assert(Math.min(t-a,b-t)>.037+.383*.39*1.14,id)
   const sees=(eye,point)=>{
     const hits=cast(eye,point)
     assert(hits.some(h=>name(h)==='shell.Lights.glass'&&Math.abs(h.point.z-t)<.002)&&hits.every(h=>h.object.material.transparent),[id,eye.toArray(),hits.map(name)])
   }
   if(id===1776){
     const [,u,y,yaw,pitch,level]=start
     assert.deepEqual([u,y,level],[high[0],-high[1],'E'])
     const eye=new Vector3(u,floor(u,y,level)+eyes.standing,-y)
     const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
     sees(eye,eye.clone().addScaledVector(dir,(+X+.12-u)/dir.x))
   }
   for(const pose of [high,low].filter(Boolean)){
     const [u,v,aim,rise]=pose
     const height=pose===high?eyes.standing:eyes.seated
     const eye=new Vector3(u,floor(u,-v,'E')+height,v)
     assert(clear(u,-v,'E'),id)
     sees(eye,new Vector3(+X,+Z+rise/1000,t+aim/1000).lerp(eye,-.04))
     for(const hz of [20,30,60])for(const speed of [1,3,6]){
       const trial=visit558(doors,id,pose,height,speed,hz)
       targets+=trial.targets
       sweep+=trial.sweep
       returns++
     }
   }
   lights++
 }
}finally{useDoorCollision(null)}
assert.deepEqual([lights,returns,targets,sweep],[7,117,396,15840])
console.log('E starboard, six transverse stands and seven straight openings',{lights,returns,targets,sweep})
