// F forward third class. Cross-check physical mounts, door axes and the two
// independent returns at the cabin partition and the D bulkhead alley.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {doorSystem} from './doors.js'
import {nav,clear,walk,travelSpeed,useDoorCollision,floor,views,shortcuts} from './walk.js'

const near=(a,b,tol=.0001)=>assert(Math.abs(a-b)<tol,[a,b])
const parts=new Map()
for(const pack of ['shell','well','bridge']){
 const bytes=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   m.material.side=DoubleSide
   parts.set(m.userData.name,m)
 })
}
const height=(x,s)=>floor(x,-s,'f')
function ray(part,x,s,z,dx,ds,dz,expected){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,.45)
 const hit=r.intersectObject(parts.get(part),false)[0]
 if(expected===null)assert(!hit,[part,x,s,hit?.distance])
 else near(hit?.distance,expected,.002)
}
for(const [start,x,s] of [['FSTAND466',-6.93,8.32],['FCABIN466',8.54,8.04]]){
 const [,X,Y,,,k]=views[shortcuts.indexOf(start)]
 near(x,X);near(-s,Y);assert.equal(k,'f');assert(clear(X,Y,k))
}
assert.deepEqual(nav.transverse466,['f',-6.93,6.75])
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const rows=[
 // room, door station, door x, fitting x / s, facing x / s, minimum clearance in mm
 [174,5.3366667,4.95,7.28,5.16,-1,0,35],
 [175,8.095,4.95,9.49,8.48,-1,0,23],
 [176,11.005,4.95,9.49,11.20,-1,0,213],
 [184,5.33,-5.05,-7.19,5.17,1,0,18],
 [185,7.84,-5.05,-6.93,6.75,0,1,223],
 [187,18.66,-5.05,-10.78,18.595,1,0,28],
 [188,20.94,-5.05,-10.78,20.875,1,0,158]
]
// Only the outboard divider moves, leaving the D return and the old door axes.
for(const [X,T] of [[-5.62,19.67],[-7.92,19.67],[-3.49,19.80]]){
 for(const z of [.25,1,1.9]){
   for(const d of [-1,1])ray('shell.chalk',X,T-.2*d,height(X,T)+z,0,d,0,.163)
 }
}
// Both heads point inboard on the aft stack. The previous ends expose mattress.
for(const z of [.33,1.23]){
 const H=height(-9.825,21.68)+z
 for(const d of [-1,1])ray('bridge.ThirdBerth59.chalk',-9.825+d*.69,21.68,H+.32,0,0,-1,d===1?.058:.15)
}
let n=0
useDoorCollision(sys.blocks)
try{
 for(const [num,S,x,u,t,dx,ds,margin] of rows){
  const [level,a,b,l,r]=nav.lowerRooms[num-1]
  // Study 488 tests the gated connection between the two transverse lanes.
  const h=Math.sign(x),lane=h>0?4.23:-4.43
  const landing=h>0?(S<6.6316?-1.41:7.02):S<6.6316?-.30:num>=187?14.32:9.55
  const door=sys.leaves.find(d=>d.level===level&&Math.abs(d.x-x)+Math.abs(d.s-S)<1e-4)
  const insideRoom=([k,X,T])=>k===level&&l<X&&X<r&&a<T&&T<b
  const beds=nav.thirdBerths59.filter(insideRoom),narrow=num===174||num===184
  assert.equal(level,'f');assert(door);assert.equal(beds.length,narrow?1:2)
  if(narrow){
    const [[,X,T,,L]]=beds
    near(X,u);near(T,t)
    assert.equal(Math.round(1000*(T-L/2-a-.037)),margin)
  }else{
    const [[,X,T]]=nav.thirdWash59.filter(insideRoom)
    near(X,u);near(T,t)
    const w=dx?.25:.327,d=ds?.25:.327,U=u+.15*dx,V=t+.15*ds
    assert(nav.obstacles.some(([k,A,B,L,R])=>k===level&&
      Math.abs(U-w-L)+Math.abs(U+w-R)+Math.abs(V-d-A)+Math.abs(V+d-B)<.0001))
    assert.equal(Math.round(1000*Math.min(...beds.map(([,P,Q,W,L])=>
      Math.hypot(Math.max(0,Math.abs(U-P)-W/2-w),Math.max(0,Math.abs(V-Q)-L/2-d))))),margin)
    const pack=t<15.24?'well.':'bridge.'
    const H=height(u,t)
    const mirror=nav.mirrors220.filter(m=>m.owner===pack+'ThirdWash59.glass'&&insideRoom([level,m.center[0],m.center[2]]))
    assert.equal(mirror.length,1)
    assert.deepEqual(mirror[0].normal.map(v=>v+0),[dx,0,ds])
    near(mirror[0].center[0],u+dx*.0275);near(mirror[0].center[2],t+ds*.0275)
    for(const offset of [-.305,.305]){
      const X=u+ds*offset,T=t-dx*offset
      ray('shell.chalk',X,T,H+1.68,-dx,-ds,0,.113)
      ray(pack+'WashMount139.deck',X-.15*dx,T-.15*ds,H+1.68,dx,ds,0,.036)
    }
  }
  for(const hz of [20,30,60])for(const speed of [1,3,6]){
    const p={level,x:lane,y:-landing}
    function go(A,B=S){
      const i=A-p.x,j=-B-p.y,time=Math.hypot(i,j)/travelSpeed(speed),steps=Math.ceil(time*hz)
      for(let m=0;m<steps;m++)walk(p,1,0,Math.atan2(i,j),time/steps,speed)
      assert(p.level===level&&Math.hypot(p.x-A,p.y+B)<.001&&clear(p.x,p.y,level),[num,A,B,p.x,-p.y])
    }
    function swing(open){
      assert.equal(sys.target({x:p.x,y:floor(p.x,p.y,level)+1.52,z:S},{x:Math.sign(x-p.x),z:0},level),door)
      assert(sys.set(door,open));sys.advance(1);assert.equal(clear(x,-S,level),open)
    }
    const inside=x+h*1.18
    go(lane);swing(true);go(inside);swing(false)
    if(narrow){
      for(const q of [t-.68,t+.68,S-.64,S+.64])go(inside,q)
      go(inside)
    }else for(const [,P,Q] of beds){
      go(P);go(P,Q+Math.sign(S-Q)*.65);go(P)
    }
    const eye=u+.81*dx
    go(eye);go(eye,t+.81*ds);go(eye)
    go(inside);swing(true);go(lane);swing(false);go(lane,landing);n++
  }
 }
}finally{useDoorCollision(null)}
assert.equal(n,63)
console.log('466 · seven rooms, five mounted tanks, two reversed pillows and 63 live returns passed')
