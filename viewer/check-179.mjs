import {portEnvelope} from './envelope244.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map()
for(const region of ['shell','bow']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.parent?.userData.name==='Hull | station loft'?'loft'+o.id:o.userData.name
   if(!o.isMesh||!/^loft\d+$|^shell\.(chalk|deck|Lights\.glass|LowerLeaf\.deck)$|^bow\.(FixedJamb\.LowerLeaf|WatchSeat179|Watch(Berth|Locker)179)\./.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
let rays=0
function probe(names,x,s,H,dx,ds,dy,limit=.4){
 rays++
 const ray=new Raycaster(new Vector3(x,H,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 const hit=ray.intersectObjects(names.map(n=>parts.get(n)),false)[0]
 if(!hit&&names===loft){
   assert(x===0&&Math.abs(dx)===1)
   return portEnvelope(ray,parts.get('shell.Lights.glass'))
 }
 return hit?.distance
}
function match(value,target,tol,context){
 assert(Math.abs(value-target)<tol,[...context,value,target])
}
const loft=[...parts.keys()].filter(n=>n.startsWith('loft'))
const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
const rooms=[]
// A fitted side watch continues forward of the schedule's doorway box.
function inRoom({id,k,a,b,l,r,x:X},level,x,s,w=0,d=0){
 if(k!==level)return false
 const boxes=[[a,b,l,r]]
 if(id===296)boxes.push([-22.6292,-16.94,-3.39,-.60],[-16.94,-16.27,-3.39,-2.15])
 if(id===297)boxes.push([-22.6292,-16.94,-.60,3.39],[-16.94,-16.27,-2.15,3.39])
 if(id===295)boxes.push([-22.6292,-16.27,-3.88,3.88])
 if(id<=293)boxes.push([-21.65,-16.45,...[.67*Math.sign(X),4.11*Math.sign(X)].sort((m,n)=>m-n)])
 return boxes.some(([u,v,L,R])=>x-w/2>L+.037&&x+w/2<R-.037&&s-d/2>u+.037&&s+d/2<v-.037)
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
for(let id=292;id<=297;id++){
 const [,,k,,...vs]=rows.find(r=>r.startsWith('R36-'+id+',')).split(',')
 const [a,b,l,r,s,x,w]=vs.map(Number),head={E:2.42,f:2.22,g:2.21}[k]
 const side=id<=293,hand=Math.sign(x)
 const door=doors.leaves.find(t=>t.level===k&&Math.hypot(t.x-x,t.s-s)<.001)
 assert(door&&Math.abs(w-door.w)<.001)
 rooms.push({id,k,a,b,l,r,x,s,door})
 let min=Infinity
 for(const sign of l<0&&r>0?[-1,1]:[hand]){
   const edge=(sign<0?-l:r)+.051
   for(let i=0;i<=48;i++){
     const S=a-.037+(b-a+.074)*i/48
     for(const h of [-.085,0,.1,.4,.8,1.2,1.6,2,head,head+.04]){
       const d=probe(loft,0,S,floor(sign*edge,-S,k)+h,sign,0,0,15)
       assert(d,[id,'hull',sign,S,h])
       min=Math.min(min,d-edge)
     }
   }
 }
 if(id>=295){
   const edge=(id===295?3.88:3.39)+.051
   for(const j of id===295?[-1,1]:[hand])for(let i=0;i<=80;i++){
     const S=-22.6662+(6.3592+.074)*i/80
     for(const h of [-.085,0,.1,.4,.8,1.2,1.6,2,head,head+.04]){
       const d=probe(loft,0,S,floor(j*edge,-S,k)+h,j,0,0,15)
       assert(d,[id,'fore loft',j,S,h])
       min=Math.min(min,d-edge)
     }
   }
 }
 console.log('R36-'+id,'minimum sampled loft margin',min.toFixed(3))
 assert(min>.15)
 function surfaces(X,S){
   const H=floor(X,-S,k)
   for(const [name,h,dy,target] of [['deck',.10,-1,.10],['deck',-.15,1,.065],
     ['chalk',2,1,head-2],['chalk',head+.09,-1,.05]]){
     match(probe(['shell.'+name],X,S,H+h,0,0,dy,.50),target,.004,[id,name,X,S,h])
   }
 }
 for(let i=0;i<18;i++)for(let j=0;j<18;j++)
   surfaces(l+(r-l)*(i+.5)/18,a+(b-a)*(j+.5)/18)
 for(const cross of [false,true])for(const sign of [-1,1]){
   const line=cross?(sign<0?l:r):(sign<0?a:b)
   const dx=cross?sign:0,ds=cross?0:sign
   const entry=cross===side&&sign===(side?-hand:1)
   for(let j=0;j<=40;j++){
     const along=cross?a+.085+(b-a-.17)*j/40:l+.085+(r-l-.17)*j/40
     const X=cross?line:along,S=cross?along:line
     surfaces(X-.055*dx,S-.055*ds)
     // These edges are interior to the stepped return. Check its
     // actual walls separately below, including both faces of the stem.
     if(side&&((entry&&S< -14.35)||(!cross&&sign<0&&Math.abs(X)<4.11)))continue
     if(id===295&&!cross&&sign<0&&X> -3.88)continue
     if(id>=296&&!cross&&sign<0&&Math.abs(X)<3.39)continue
     if(entry&&Math.abs(along-(side?s:x))<=.43)continue
     for(const offset of [-.075,.075]){
       const d=offset
       const u=X+dx*d,v=S+ds*d,dir=-Math.sign(d)
       for(const h of [.006,1.40,head-.006]){
         match(probe(['shell.chalk'],u,v,floor(u,-v,k)+h,dx*dir,ds*dir,0),
           Math.abs(d)-.037,.001,[id,'wall',X,S,h,d])
       }
     }
   }
 }
 if(id>=296){
   const L=id===296?-3.39:-.60,R=id===296?-.60:3.39
   for(let i=0;i<40;i++){
     const f=(i+.5)/40
     // The G001 landing panel is only 101 mm forward of lower A.
     const lines=[[hand*3.39,-22.6292+6.3592*f,1,0],[L+(R-L)*f,-22.6292,0,1]]
     if(id===296)lines.push([-.60,-22.6292+5.6892*f,1,0],[-2.15,-16.94+.67*f,1,0],
       [-2.15+1.55*f,-16.94,0,1],[-2.25+4.50*f,-16.27,0,1])
     for(const [u,v,dx,ds] of lines){
       for(const offset of [v===-22.6292?-.055:-.075,.075])for(const h of [.006,1.40,head-.006]){
         const X=u+offset*dx,S=v+offset*ds,dir=-Math.sign(offset)
         match(probe(['shell.chalk'],X,S,floor(X,-S,k)+h,dx*dir,ds*dir,0),Math.abs(offset)-.037,.001,[id,'G return',X,S,h])
       }
     }
     for(let j=0;j<20;j++)surfaces(L+(R-L)*f,-22.6292+5.6892*(j+.5)/20)
   }
 }
 if(id===295){
   for(let i=0;i<40;i++){
     const f=(i+.5)/40
     for(const [u,v,dx,ds] of [[-3.88,-22.6292+6.3592*f,1,0],[3.88,-22.6292+6.3592*f,1,0],
         [-2.25+6.13*f,-16.27,0,1],[-3.88+7.76*f,-22.6292,0,1]]){
       for(const offset of [-.075,.075])for(const h of [.006,1.40,head-.006]){
         const X=u+offset*dx,S=v+offset*ds,dir=-Math.sign(offset)
         match(probe(['shell.chalk'],X,S,floor(X,-S,k)+h,dx*dir,ds*dir,0),.038,.001,[id,'third watch',X,S,h])
       }
     }
     for(let j=0;j<20;j++)surfaces(-3.88+7.76*f,-22.6292+6.3592*(j+.5)/20)
   }
 }
 if(side){
   for(let i=0;i<24;i++){
     const f=(i+.5)/24
     for(const [u,v,dx,ds] of [[.67,-21.65+5.20*f,1,0],[4.11,-21.65+5.38*f,1,0],
         [3.28,-16.45+2.10*f,1,0],[.67+2.61*f,-16.45,0,1],[3.28+.41*f,-14.35,0,1],
         [.67+3.44*f,-21.65,0,1]]){
       for(const offset of [-.075,.075])for(const h of [.006,1.40,head-.006]){
         const X=hand*(u+offset*dx),S=v+offset*ds,dir=-Math.sign(offset)
         match(probe(['shell.chalk'],X,S,floor(X,-S,k)+h,hand*dx*dir,ds*dir,0),.038,.001,[id,'return',X,S,h])
       }
     }
     for(let j=0;j<16;j++)surfaces(hand*(.67+3.44*f),-21.65+5.20*(j+.5)/16)
     for(const h of [-.085,0,.1,.4,.8,1.2,1.6,2,head,head+.04]){
       const S=-21.65+5.38*f
       const d=probe(loft,0,S,floor(hand*4.161,-S,k)+h,hand,0,0,15)
       assert(d>4.311,[id,'hull return',S,h,d])
     }
   }
   const sill=floor(x,-s,k)
   for(const offset of [-.485,-.23,0,.23,.485]){
     const X=x+.075,S=s+offset
     match(probe(['bow.WatchSeat179.iron'],X,S,sill-.10,0,0,1),.074,.001,[id,'sill seat',offset])
     assert(sill-.026<floor(X,-S,k))
   }
 }
 // Sample jambs, sills and the single closed leaf from both compartments.
 for(const sign of [-1,1])for(const offset of [-.422,-.30,0,.30,.422]){
   const dx=side?sign:0,ds=side?0:sign
   for(const h of [.008,.18,1.35,1.97,1.99,2.005]){
     const jamb='bow.FixedJamb.LowerLeaf.'
     const target=h<.015?jamb+'iron':h>1.975||Math.abs(offset)>w/2?jamb+'chalk':'shell.LowerLeaf.deck'
     const X=x+offset*Math.abs(ds)-.19*dx,S=s+offset*Math.abs(dx)-.19*ds
     assert(probe([target],X,S,floor(x,-s,k)+h,dx,ds,0,.38)!==undefined,[id,target,offset,h])
   }
 }
}
console.log(rays,'watch enclosure probes')
const inventory=nav.watch179
assert.equal(inventory.length,66)
const bed='bow.WatchBerth179.',locker='bow.WatchLocker179.'
for(const [k,x,s,w,l,kind,facing] of inventory){
 const h=floor(x,-s,k)
 assert(!clear(x,-s,k))
 const room=rooms.find(t=>inRoom(t,k,x,s,w,l))
 assert(room,[k,x,s])
 if(kind==='tiered berth'){
   for(const i of [-1,1])for(const j of [-1,1]){
     const X=x+i*(.308+.027),S=s+j*.928
     match(probe([bed+'iron'],X,S,floor(X,-S,k)+.1,0,0,-1),.066,.001,[k,x,s,'foot',i,j])
   }
   for(const z of [.36,1.31]){
     for(const [offset,mat,depth] of [[0,'chalk',.139],[-.66,'chalk',.224],[.624,'deck',.192]])
       match(probe([bed+mat],x,s+offset,h+z+.31,0,0,-1),.31-depth,.001,[k,x,s,z,offset])
   }
   for(let i=0;i<5;i++)
     match(probe([bed+'iron'],x+.44*facing,s+.535,h+.23+i*.255,-facing,0,0),.095,.002,[k,x,s,'rung',i])
 }else{
   assert.equal(kind,'Locker')
   match(probe([locker+'deck'],x,s,h+1.69,0,0,-1),.159,.001,[k,x,s,'lid'])
   for(let i=0;i<4;i++)
     match(probe([locker+'iron'],x,s-.35,h+1.2075+i*.052,0,1,0),.103,.001,[k,x,s,'vent'])
 }
}
const beds=inventory.filter(t=>t[5]==='tiered berth')
assert.equal(beds.length,42)
console.log(rays,'combined watch probes')
useDoorCollision(doors.blocks)
try{
 for(const speed of [1,3,6])for(const {id,k,a,b,l,r,x,s,door} of rooms){
   const hand=id===294?-1:Math.sign(x),side=id<=293
   const p={level:k,x:0,y:11.29}
   function go(X,S){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[id,speed,X,S,p.x,-p.y])
   }
   function swing(open){
     assert(Math.hypot(p.x-door.hx,-p.y-door.hs)>door.w+.21)
     if(open){
       assert(!clear(x,-s,k))
       const dir=side?{x:Math.sign(x-p.x),z:0}:{x:0,z:Math.sign(s+p.y)}
       assert.equal(doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:-p.y},dir,k),door)
     }
     doors.set(door,open)
     doors.advance(1)
   }
   go(hand*2.93,-11.29)
   const roomBeds=beds.filter(([K,X,S])=>inRoom({id,k,a,b,l,r,x},K,X,S))
   assert.equal(roomBeds.length,id===295?14:id===296?6:id===297?10:l<0&&r>0?6:3)
   if(side){
     go(hand*2.93,s)
     go(hand*2.65,s)
     swing(true)
     go(hand*4.74,s)
     swing(false)
     go(hand*4.74,-15.63)
     go(hand*3.695,-15.63)
     go(hand*3.695,-17.55)
     go(hand*2.40,-17.55)
     go(hand*2.40,-20)
     go(hand*2.40,-17.55)
     go(hand*3.695,-17.55)
     go(hand*3.695,-15.63)
     go(hand*4.74,-15.63)
     go(hand*4.74,s)
     swing(true)
     go(hand*2.65,s)
     swing(false)
     go(hand*2.93,s)
   }else if(id===294){
     go(-2.93,-16.09)
     go(0,-16.09)
     go(0,-20.54)
     swing(true)
     go(0,-22.88)
     swing(false)
     for(const sign of [-1,1]){
       const half=roomBeds.filter(t=>Math.sign(t[1])===sign).sort((a,b)=>Math.abs(a[1])-Math.abs(b[1]))
       assert.deepEqual(half.map(t=>t[6]),[sign,-sign,-sign])
       for(const lane of [.99,2.20]){
         go(sign*lane,-22.88)
         go(sign*lane,-25.82)
         go(sign*lane,-22.88)
       }
     }
     go(0,-22.88)
     swing(true)
     go(0,-20.54)
     swing(false)
     go(0,-16.09)
     go(-2.93,-16.09)
   }else if(id===295){
     go(x,-10.78)
     swing(true)
     go(x,-12.94)
     swing(false)
     go(x,-17.24)
     for(const sign of [-1,1]){
       for(const row of [-20.72,-18.60]){
         const half=roomBeds.filter(t=>Math.sign(t[1])===sign&&t[2]===row).sort((a,b)=>Math.abs(a[1])-Math.abs(b[1]))
         assert.deepEqual(half.map(t=>t[6]),[sign,-sign,-sign])
       }
       for(const lane of [1.285,2.66]){
         go(sign*lane,-17.24)
         go(sign*lane,-21.38)
         go(sign*lane,-17.24)
       }
     }
     go(x,-17.24)
     go(x,-12.94)
     swing(true)
     go(x,-10.78)
     swing(false)
   }else{
     const turn=hand<0?-17.88:-17.24
     go(x,-10.78)
     swing(true)
     go(x,-12.94)
     swing(false)
     go(x,turn)
     for(const lane of hand<0?[-2.05]:[.4325,2.365]){
       go(lane,turn)
       go(lane,-21.38)
       go(lane,turn)
     }
     go(x,turn)
     go(x,-12.94)
     swing(true)
     go(x,-10.78)
     swing(false)
   }
   go(hand*2.93,-11.29)
   go(0,-11.29)
 }
}finally{useDoorCollision(null)}
console.log('Six forward watches, 42 stacks, 24 lockers and 18 landing returns')
