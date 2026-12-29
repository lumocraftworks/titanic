// E after cabins. Test both the changed equipment and each visitor's
// route from the door to the window, the basin and both berth stacks.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {nav,clear,floor,p as eyes,shortcuts,views,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {marks485} from './marks485.mjs'
import {meshes,name} from './sightlines457.mjs'

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const rows=readFileSync('docs/spaces/windows28.csv','utf8').split('\n')
const rooms=[[160,165.26,[1740]],[161,167.89,[1755,1764]],[162,170.52,[1776]],[164,178.01,[1828]]]
const cast=await meshes(['after','fine-after'],183)
const start=views[shortcuts.indexOf('EPORT501')]
let returns=0,targets=0,steps=0,lights=0,former=0
assert.equal(nav.transverse501.length,4)
useDoorCollision(doors.blocks)
try{
for(const [n,a,ids] of rooms){
 const [k,A,b,l,r]=nav.lowerRooms[n-1],s=(a+b)/2
 assert.equal(k,'E')
 near(a,A);near(l,4.41);near(r,n===164?11.40:12.18)
 const inside=([level,x,t])=>level===k&&x>l&&x<r&&t>a&&t<b
 const beds=nav.thirdBerths59.filter(inside)
 assert.equal(beds.length,2)
 const stands=nav.thirdWash59.filter(inside)
 assert.deepEqual(stands,nav.transverse501.filter(inside))
 assert.equal(stands.length,1)
 const [[,u,v]]=stands,z=floor(u,-v,k)
 near(u,8.80);near(v,a+.15)
 const stand=nav.obstacles.filter(([K,P,Q,L,R])=>K===k&&Math.abs(L-u+.327)+Math.abs(R-u-.327)+Math.abs(P-a-.05)+Math.abs(Q-a-.55)<.001)
 assert.equal(stand.length,1)
 const mirror=nav.mirrors220.filter(m=>m.owner==='after.ThirdWash59.glass'&&inside([k,m.center[0],m.center[2]]))
 assert.equal(mirror.length,1)
 assert.deepEqual(mirror[0].normal.map(q=>q+0),[0,0,1])
 near(mirror[0].center[0],u);near(mirror[0].center[2],v+.0275)
 for(const x of [u-.305,u+.305]){
   const contacts=cast(new Vector3(x,z+1.68,v-.15),new Vector3(x,z+1.68,v))
   near(contacts.find(h=>name(h)==='shell.chalk')?.point.z,a+.037,.001)
   near(contacts.find(h=>name(h)==='after.WashMount135.deck')?.point.z,a+.036,.001)
 }
 const door=doors.leaves.find(d=>d.level===k&&Math.abs(d.x-l)+Math.abs(d.s-s)<.001)
 assert(door&&door.us===1&&door.turn===1)
 // Conservative plan checks. The full hardware sweep is in check-474.
 near(u-.327-door.hx-door.w,3.238)
 for(const [,x,t,w,d] of beds){
   near(w,1.95);near(d,.64)
   near(x-w/2-u-.327,n===164?.193:.973)
   near(Math.min(t-a,b-t),.40)
 }
 for(const id of ids){
   const [deck,side,T,X,Z,,,D]=rows[id].split(','),t=+T
   const [,,,,face,atlas,room,shift,high,low]=marks485.find(row=>row[0]===id)
   assert.deepEqual([deck,side,+D,atlas,room,shift],['E','starboard',.39,'E074',n,0])
   near(r-face,.037)
   const gap=Math.abs(s-t)-.327-1.14*.383*D
   if(id===1764)near(gap,.04772)
   else{assert(gap<0);former++}
   const sees=(eye,point)=>{
     const hits=cast(eye,point)
     assert(hits.some(h=>name(h)==='shell.Lights.glass'&&Math.abs(h.point.z-t)<.002)&&hits.every(h=>h.object.material.transparent),[id,eye.toArray(),hits.map(name)])
   }
   if(id===1776){
     const [,x,y,yaw,pitch,level]=start
     assert.deepEqual([x,y,level],[high[0],-t,k])
     const eye=new Vector3(x,floor(x,y,level)+eyes.standing,-y)
     const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
     sees(eye,eye.clone().addScaledVector(dir,(+X+.12-x)/dir.x))
   }
   for(const [pose,height] of [[high,eyes.standing],[low,eyes.seated]]){
     const [x,q,aim,rise]=pose
     near(q,t);near(aim,0)
     const eye=new Vector3(x,floor(x,-q,k)+height,q)
     sees(eye,new Vector3(+X,+Z+rise/1000,t).lerp(eye,-.04))
     for(const hz of [20,30,60])for(const speed of [1,3,6]){
       const p={level:k,x:3.74,y:-s}
       function go(X,S=s){
         const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(time*hz)
         for(let i=0;i<count;i++)walk(p,1,0,Math.atan2(dx,dy),time/count,speed)
         assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[id,X,S,p.x,-p.y])
       }
       function swing(open){
         const e={x:p.x,y:floor(p.x,p.y,k)+height,z:-p.y}
         assert(doors.target(e,{x:Math.sign(l-p.x),z:0},k)===door,id)
         assert(doors.set(door,open,e))
         targets++
         for(let i=0;i<40;i++){
           doors.advance(1/90,e)
           assert(clear(p.x,p.y,k));steps++
         }
         assert.equal(door.progress,+open)
       }
       swing(true);go(5.39);swing(false)
       go(x);go(x,q);go(x)
       go(u);go(u,v+.80);go(u)
       for(const [,X,S] of beds){go(X);go(X,S+Math.sign(s-S)*.65);go(X)}
       go(5.39);swing(true);go(3.74);swing(false)
       returns++
     }
   }
   lights++
 }
}
assert.deepEqual([lights,former,returns,targets,steps],[5,4,90,360,14400])
console.log('501 · Four transverse washstands, five straight openings at two heights and 90 complete room visits.')
}finally{useDoorCollision(null)}
