// Study 284. B Deck side lights, L-shaped recesses and unassigned strips.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,forwardOutline,forwardCode,forwardRoom,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const pair=sys.leaves.filter(d=>d.label?.startsWith('Forward strip'))
assert.equal(pair.length,2)
const group=new Group(),shell={}
for(const zone of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const label=o.userData.name
   if(label?.includes('ForwardLeaf'))sys.bind(group,label,o.geometry,o.material)
   if(!['shell.chalk','shell.deck','shell.B.Window.pane'].includes(label))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   shell[label]=o
 })
}
function hit(x,s,h,dx,ds,dh,name='shell.chalk',limit=.8){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'B')+h,s),new Vector3(dx,dh,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObject(shell[name],false)[0]?.distance
}
const abs=Math.abs
const near=(x,y,e=.001)=>assert(abs(x-y)<e,[x,y,e])
const frame=n=>q.frameZero-(n-.5)*.9144
const a=frame(49)-.045,b=frame(48)+.055,s=(a+b)/2+.02
const windows=readFileSync('docs/spaces/windows233.csv','utf8').trim().split('\n').map(r=>r.split(','))
const paper=[8285,8396,8434.5,8541.5,8580.5,8617.5,8652.5]
const readings=[[8285,8396,8431,8547,8583.5,8619,8656],[8280,8393.5,8422.5,8541,8577.5,8615.5,8648.5]]
const lights=[45.5,47.3,49.1,51,52.8,54.6]
let clearances=0,trips=0
useDoorCollision(sys.blocks)
try{
 for(const d of pair){
   const hand=Math.sign(d.x),tag=hand<0?'port':'starboard'
   const name='Forward strip · '+tag
   assert.equal(d.label,name)
   assert.equal(forwardCode(name),hand<0?'FSTRIPP':'FSTRIPS')
   assert.equal(d.family,'ForwardLeaf')
   near(d.x,hand*4.36)
   near(d.s,s)
   near(d.w,.700)
   near(d.hs,s-.350)
   const gates=atlas.links.filter(g=>g.name===name&&g.kind==='door')
   assert.equal(gates.length,1)
   const [deck,station,x,k]=gates[0].points[0]
   assert(deck==='B'&&k==='B')
   near(station,s)
   near(x,d.x)
   assert(gates[0].spaces.includes(hand<0?'B006':'B007'))
   const parity=hand>0?1:0
   assert(!nav.forwardFit.some(([n])=>n===name))
   assert(readings[parity].every((x,i)=>abs(x-paper[i])<=12))
   const walls=nav.obstacles.filter(([k,u,v,l,r])=>k==='B'&&u>46&&v<55.8&&
     Math.min(hand*l,hand*r)<13.20&&Math.max(hand*l,hand*r)>13.30).sort((l,r)=>l[1]-r[1])
   const actual=walls.map(([,u,v])=>(u+v)/2)
   assert.equal(actual.length,7)
   ;[frame(50),a,b,frame(47),frame(44),frame(43),55.70].forEach((t,i)=>near(t,actual[i]))
   const margin=t=>Math.min(...actual.map(u=>abs(t-u)))-.042-.25-.06
   for(const [i,t] of lights.entries()){
     const owner=[40,38,42,44,null,48][i]
     assert.equal(forwardRoom(hand*13.12,t)?.[0],owner?'B-'+(owner+parity):undefined)
     const read=q.frameZero+((hand<0?1971.95-2889:3060.5-3977.4)+36*i)/19.685
     assert(abs(t-read)<.05&&margin(t)>0&&margin(read)>0,[t,read,margin(t),margin(read)])
     assert(clear(hand*11.3,-t,'B'))
   }
   for(const [n,t] of [[38,47.3],[42,49.1]]){
     const room=forwardRoom(hand*13.12,t)
     assert.equal(forwardOutline(room).length,6)
     for(let x=9.30;x<13;x+=.08){
       assert.equal(forwardRoom(hand*x,t)?.[0],room[0])
       assert(clear(hand*x,-t,'B'))
     }
   }
   for(const id of [[547,548,597],[550,549,598]][parity]){
     const row=windows.find(([n])=>+n===id)
     assert.equal(row[2],tag)
     assert.equal(row[5],id===548||id===549?'Retired frame':'Through opening tested')
   }
   const cross=atlas.links.find(l=>l.id==='X'+(1041+parity))
   near(cross.points[0][1],(frame(43)+frame(44))/2)
   near(cross.width,.9144)
   const door=atlas.links.find(l=>l.id==='X'+(1222+parity))
   near(door.points[0][1],50.68)
   for(const t of [a+.11,s,b-.11])assert(!clear(hand*13.36,-t,'B'))
   assert(!clear(d.x,-s,'B'))
   for(const dir of [-1,1]){
     const eye={x:d.x-dir*.52,y:d.z+1.5,z:s}
     assert.equal(sys.target(eye,{x:dir,z:0},'B'),d)
   }
   sys.set(d,true)
   // Sample the actual transformed panels, grips and hinge barrels.
   const records=group.userData.doors.flatMap(({ranges,p})=>ranges.filter(r=>r.leaf===d).map(r=>[r,p]))
   assert(records.length>=4)
   for(let frame=0;frame<=30;frame++){
     sys.advance(frame===0?0:1/90)
     sys.sync(group)
     for(const [{start,end},p] of records)for(let j=start;j<end;j+=3){
       assert(p[j+2]>a+.042&&p[j+2]<b-.042,[tag,frame,p[j+2]])
       if(frame===30)assert(abs(p[j+2]-s)>.21,[tag,p[j+2]])
       clearances++
     }
   }
   near(d.dx,hand)
   for(const speed of [1,3,6]){
     const pos={x:hand*3.71,y:-s,level:'B'}
     for(const target of [12.70,3.71]){
       const dx=hand*target-pos.x,dt=abs(dx)/travelSpeed(speed),n=Math.ceil(dt*30)
       for(let i=0;i<n;i++)walk(pos,1,0,Math.sign(dx)*Math.PI/2,dt/n,speed)
       near(pos.x,hand*target)
       near(pos.y,-s)
       assert.equal(pos.level,'B')
     }
     trips++
   }
   sys.set(d,false)
   sys.advance(1)
   assert(!clear(d.x,-s,'B'))
 }
}finally{useDoorCollision(null)}
console.log('Two unassigned B compartments,',clearances,'moving vertex checks,',trips,'return walks')
