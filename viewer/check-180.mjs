import {portEnvelope} from './envelope244.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,ladder,walk,useDoorCollision,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map()
for(const region of ['shell','amidships','after']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  const key=o.parent?.userData.name==='Hull | station loft'?'loft'+o.id:o.userData.name
  if(!o.isMesh||!/(^loft[0-9]+$|^shell\.(Lights\.glass|deck|chalk|LowerLeaf\.deck)$|FixedJamb\.LowerLeaf\.(chalk|iron)$|180\.|CabinBunk63\.buff)/.test(key))return
  o.material.side=DoubleSide
  o.geometry.boundsTree=new MeshBVH(o.geometry)
  o.raycast=acceleratedRaycast
  parts.set(key,o)
 })
}
let count=0,margin=Infinity
const hull=[...parts].filter(([name])=>name.startsWith('loft')).map(([,mesh])=>mesh)
assert(hull.length)
function cast(key,x,s,z,dx=0,ds=0,dh=0,limit=.35,datum=floor(x,-s,'E')){
 count++
 const ray=new Raycaster(new Vector3(x,datum+z,s),new Vector3(dx,dh,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObject(parts.get(key),false)[0]?.distance
}
for(const [i,[name,hand,a,b,l,r,s]] of nav.casing50.entries()){
 const id=298+i
 const bounds=nav.lowerRooms[id-1]
 assert.equal(bounds[5],'E Deck · '+name)
 for(let j=0;j<21;j++)for(const side of (l<0?[1,-1]:[hand])){
   const edge=(side===hand?r:-l)+.051
   const S=a-.037+(b-a+.074)*j/20
   for(const h of [-.085,.01,.5,1,1.5,2.396,2.44]){
     const ray=new Raycaster(new Vector3(0,floor(side*edge,-S,'E')+h,S),new Vector3(side,0,0),0,15)
     ray.firstHitOnly=true
     count++
     const distance=ray.intersectObjects(hull,false)[0]?.distance??portEnvelope(ray,parts.get('shell.Lights.glass'))
     assert(distance>edge+.2,[id,S,h,distance])
     margin=Math.min(margin,distance-edge)
   }
 }
 function test(tag,d,exp,tol=.001){
   assert(Number.isFinite(d)&&Math.abs(d-exp)<=tol,[id,tag,d,exp])
 }
 for(let j=0;j<18;j++)for(let k=0;k<12;k++){
   const X=hand*(l+.06+(r-l-.12)*(j+.5)/18),S=a+.07+(b-a-.14)*(k+.5)/12
   test('floor',cast('shell.deck',X,S,.12,0,0,-1),.12,.003)
   test('soffit',cast('shell.deck',X,S,-.13,0,0,1),.045,.003)
   test('ceiling',cast('shell.chalk',X,S,2.18,0,0,1),.22,.003)
   test('cap',cast('shell.chalk',X,S,2.47,0,0,-1),.03,.003)
 }
 for(const side of ['low','high','fore','aft']){
   const across=side==='low'||side==='high'
   if(id===299&&side==='low')continue
   for(let j=0;j<39;j++){
     const X=hand*(across?(side==='low'?l:r):l+.10+(r-l-.20)*j/38)
     const S=across?a+.065+(b-a-.13)*j/38:side==='fore'?a:b
     if(side==='high'&&Math.abs(S-s)<.46)continue
       if(id===304&&side==='fore'&&Math.abs(X+2.13)<.46)continue
     const half=side==='high'?.041:.037
     for(const sign of [-1,1]){
       const dx=across?sign:0,ds=across?0:sign
       // The aft end of 301 and fore end of 304 are 80 mm apart.
       // Start in the 6 mm gap for the two rays from the outside.
       const paired=(id===301&&side==='aft'&&sign<0)||(id===304&&side==='fore'&&sign>0)
       // The L slide pocket begins at 140.884. Probe the landing
       // from the 7 mm gap behind its aft face at 140.877.
       const pocket=id===299&&side==='aft'&&sign<0
       // Study 569 leaves 3.8 mm between the two 74 mm end walls.
       // Cast from the gap so the ray reaches the electrical store first.
       const fan=id===304&&side==='aft'&&sign<0
       const gap=fan?(nav.lowerRooms[370][1]-b)/2:side==='high'?.122:paired||pocket?.04:.057
       if(fan)assert(gap>half+.001&&gap<.04)
       for(const h of [.004,1.54,2.396]){
         const d=cast('shell.chalk',X-dx*gap,S-ds*gap,h,dx,ds,0,.18)
         test(side+':'+h+':'+sign,d,gap-half)
       }
     }
   }
 }
 const jamb=(s<128?'amidships':'after')+'.FixedJamb.LowerLeaf.'
 for(const u of [-.454,-.444,-.422,-.30,0,.30,.422,.444,.454])for(const h of [.008,.18,1.35,1.97,1.99,2.005])for(const sign of [-1,1]){
   const key=h<.015?jamb+'iron':h>1.975||Math.abs(u)>.4425?jamb+'chalk':'shell.LowerLeaf.deck'
   const d=cast(key,hand*r-sign*.19,s+u,h,sign,0,0,.38,floor(hand*r,-s,'E'))
   assert(d!==undefined,[id,'jamb',u,h,sign])
 }
 for(const u of [-.40,-.13,0,.13,.40])for(const h of [2.02,2.28,2.39]){
   const X=hand*r
   const hit=cast('shell.chalk',X-.12,s+u,h,1,0,0,.28)
   assert(hit!==undefined,[id,'lintel',u,h])
 }

}
console.log(count,'enclosure and threshold probes, minimum sampled hull margin',margin.toFixed(3),'m')
const [foot,head,station]=nav.escape51
const sys=doorSystem(nav.leaves,[],nav.obstacles)
let returns=0,minGap=Infinity
useDoorCollision(sys.blocks)
try{
 for(const [i,[name,hand,a,b,l,r,s]] of nav.casing50.entries()){
  const id=i+298
  const gate=sys.leaves.find(d=>d.level==='E'&&d.label==='E Deck · '+name)
  const path=nav.lowerPaths.find(p=>{
    const [x,t,k]=p.at(-1)
    return k==='E'&&x*hand>l&&x*hand<r&&t>a&&t<b
  })
  assert(gate&&path,id)
  // Sweep each inward leaf against all the registered furniture.
  const [L,R]=[hand*l,hand*r].sort((u,v)=>u-v)
  const fittings=nav.obstacles.filter(([k,A,B,X,Y])=>
    k==='E'&&A>a+.04&&B<b-.04&&X>L+.04&&Y<R-.04)
  assert.equal(fittings.length,[1,0,2,2,3,3,1][i])
  for(const [,A,B,X,Y] of fittings)for(let j=0;j<=32;j++)for(let k=0;k<=64;k++){
    const angle=gate.turn*j*Math.PI/64
    const x=gate.hx+gate.w*k/64*(gate.ux*Math.cos(angle)+gate.us*Math.sin(angle))
    const t=gate.hs+gate.w*k/64*(gate.us*Math.cos(angle)-gate.ux*Math.sin(angle))
    minGap=Math.min(minGap,Math.max(X-x,x-Y,A-t,t-B))
  }
  for(const speed of [1,3,6]){
    // Study 512 separately verifies the closed stop, targeting and
    // movement at L. Keep the approach on this side open for the room test.
    for(const d of sys.leaves.filter(d=>d.gate512))sys.set(d,Math.sign(d.x)===hand)
    sys.advance(1)
    const p={level:'E',x:path[0][0],y:-path[0][1]}
    function eye(){
      return {x:p.x,y:floor(p.x,p.y,'E')+1.55,z:-p.y}
    }
    function step(x,t){
      const dx=x-p.x,dy=-t-p.y
      const dt=Math.hypot(dx,dy)/travelSpeed(speed)
      const n=Math.ceil(dt*60)
      for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),dt/n,speed)
      assert(p.level==='E'&&Math.hypot(p.x-x,p.y+t)<.001,[id,speed,x,t,p.x,-p.y])
    }
    const inspection=[
      [[4.35,s]],
      [[head,station]],
      [[-4.48,s],[-4.48,(a+b)/2]],
      [[-4.83,s],[-4.83,144.70],[-4.83,146.25]],
      [[4.72,(a+b)/2],[5.83,(a+b)/2]],
      [[4.72,(a+b)/2],[5.83,(a+b)/2]],
      [[-2.33,148.65],[-2.33,147.98]]
    ][i]
    const route=[...path,...inspection]
    for(const [x,t] of [...route.slice(1),...route.slice(0,-1).reverse()]){
      const crossing=(x-gate.x)*(p.x-gate.x)<0
      if(crossing){
        assert(!clear(gate.x,-gate.s,'E'))
        assert(sys.target(eye(),{x:Math.sign(x-p.x),z:0},'E')===gate,[id,'target',p.x,-p.y])
        assert(sys.set(gate,true,eye()))
        sys.advance(1)
      }
      step(x,t)
      if(crossing){
        assert(sys.set(gate,false,eye()))
        sys.advance(1)
        assert(!clear(gate.x,-gate.s,'E'))
      }
    }
    returns++
  }
 }
}finally{useDoorCollision(null)}
assert(minGap>.15)
console.log(returns,'casing room returns at 1x, 3x, 6x, sampled leaf to furniture margin',minGap.toFixed(3),'m')
// The guarded landing has an open inboard side. Do not credit enclosure
// there even when all three walls, the door and the bridge pass.
const upper={level:'E',x:head,y:-station},lower={level:'ER',x:foot,y:-station}
assert.deepEqual(ladder(upper),lower)
assert.deepEqual(ladder(lower),upper)
for(const s of [138.79,140.47])assert(!clear(-3.14,-s,'E'))
for(const k of [-1,1]){
 const z=floor(head,-station,'E')
 const t=station+.55*k
 const toe=cast('after.Landing180.iron',-2.34,t,.22,0,0,-1,.25,z)
 assert(Math.abs(toe-.106)<.001)
 for(const x of [-3.14,-1.51]){
   const cap=cast('after.Landing180.port',x+.043,t,.10,0,0,-1,.13,z)
   assert(Math.abs(cap-.056)<.001)
 }
}
const near=(a,b)=>Math.abs(a-b)<.0002
const geometry=new Map()
function points(name){
 if(geometry.has(name))return geometry.get(name)
 const obj=parts.get(name)
 assert(obj,name)
 const pos=obj.geometry.attributes.position
 const pts=Array.from({length:pos.count},(_,i)=>new Vector3().fromBufferAttribute(pos,i).applyMatrix4(obj.matrixWorld))
 geometry.set(name,pts)
 return pts
}
function circle(name,x,s,y,r,n){
 const ring=points(name).filter(v=>near(v.y,y)&&near(Math.hypot(v.x-x,v.z-s),r))
 assert(ring.length>=n,[name,x,s,y,r,ring.length])
}
for(const [zone,group,x,s,L,n] of [
 ['amidships','Pantry180',4.35,117.82,3.40,3],
 ['after','Shelf180',.135,147.16,2.59,5]
]){
 const key=zone+'.'+group
 for(let i=0;i<=n;i++){
   const X=x+(i/n-.5)*(L-.066)
   const f=cast(key+'.iron',X,s,-.035,0,0,1,.055)
   assert(near(f,.026),[key,i,f])
 }
 for(const h of [.12,.68,1.24,1.8]){
   const z=floor(x,-s,'E')
   const face=cast(key+'.deck',x+.13,s,h+.10,0,0,-1,.11,z)
   assert(near(face,.055),[key,h,face])
 }
}
for(let i=-4;i<4;i++){
 const z=floor(4.35,-117.82,'E')+.85
 const X=4.35+(i+.5)*.093
 assert(points('amidships.Pantry180.chalk').filter(v=>near(v.x,X+.012)&&near(Math.hypot(v.y-z,v.z-117.82),.125)).length>=24)
}
for(const s of [144.70,146.25]){
 const z=floor(-3.80,-s,'E')
 const rim=points('after.CasingBasin180.chalk').filter(v=>near(v.y,z+.934)&&near(Math.hypot((v.x+3.782)/.90,v.z-s),.209))
 assert(rim.length>=24,[s,rim.length])
 for(const d of [-1,1])circle('after.CasingBasin180.buff',-3.503,s+d*.122,z+1.086,.012,8)
}
for(const s of [141.70,143.73]){
 const x=-4.48,sign=s<143?-1:1
 const z=floor(x,-s,'E')
 for(const a of [-1,1])for(const b of [-1,1]){
   const X=x+a*.944,S=s+b*.288
   circle('after.Cooks180.iron',X,S,floor(X,-S,'E')-.01,.031,8)
 }
 for(const h of [.33,1.23]){
   const cap=cast('after.CookEdge180.deck',x,s-sign*.296,h+.31,0,0,-1,.25,z)
   assert(near(cap,h<1?.137:.08),[s,h,cap])
   const grip=points('after.Cooks180.buff').some(v=>near(v.x,x+.694)&&near(Math.hypot(v.z-s+sign*.317,v.y-z-h-.067),.012))
   assert(grip,[s,h])
 }
}
for(const [,,a,b] of nav.casing50.slice(4,6)){
 const mid=(a+b)/2
 const z=floor(3.63,-mid,'E')
 const back=cast('after.CasingMount180.deck',3.30,mid,.9,1,0,0,.23,z)
 assert(near(back,.056),[mid,back])
 for(const [s,d] of [[a+.364,-1],[b-.364,1]]){
   const base=floor(4.42,-s,'E')
   for(const h of [.33,1.23]){
     const cap=cast('after.CabinEdge180.deck',4.42,s-d*.296,h+.31,0,0,-1,.13,base)
     assert(near(cap,.072),[s,h,cap])
     // On both stacks the raised pipe should end toward the casing.
     const grip=cast('after.CabinBunk63.buff',4.42-.47,s-d*.31,h+.321,0,0,-1,.10,base)
     assert(grip>.037&&grip<.048,[s,h,grip])
   }
 }
}
assert(clear(5.99,-145.46,'E'))
console.log('Six fitted rooms, guarded ladder landing, ten rack feet, eight plates, two wash bowls, twelve tiers and two cabin backboards')
