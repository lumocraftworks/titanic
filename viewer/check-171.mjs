import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,floor} from './walk.js'
import {doorSystem} from './doors.js'
import {portEnvelope} from './envelope244.mjs'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import ports from '../exterior/ports244.json' with {type:'json'}
import {marks461} from './marks461.mjs'

const parts=new Map()
for(const region of ['shell','bow','well']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.parent?.userData.name==='Hull | station loft'?'loft'+o.id:o.userData.name
   if(!o.isMesh||!/^loft\d+$|^shell\.(chalk|deck|Lights\.glass|LowerLeaf\.deck)$|^(bow|well)\.(Seamen|FixedJamb\.LowerLeaf)/.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.level==='E'&&d.label==='E Deck · Seamen’s quarters')
assert.equal(leaves.length,1)
const [door]=leaves,{level:k,x,s}=door
const stacks=nav.seamen171
assert.equal(stacks.length,22)
assert.equal(stacks.filter(t=>t[2]<0).length,12)
assert(Math.hypot(s+4.20,x+2.93)<.001)
for(const aisle of [.29,2.245,4.20]){
 const facing=stacks.filter(([,X,S,W,L,d])=>Math.abs(X+7.59)<.001&&Math.abs(S+d*.645-aisle)<.001)
 assert.equal(facing.length,2)
 assert.equal(facing[0][5],-facing[1][5])
}
for(const [K,X,S,W,L,facing] of stacks){
 assert.equal(K,k)
 assert(W===1.95&&L===.64&&Math.abs(facing)===1)
 assert(S-L/2> -4.20+.051&&S+L/2<5.27-.051)
 assert(X-W/2>(S<-.78?-8.4:-8.68)+.051&&X+W/2<(S>.115?-3.42:0)-.051)
 if(S< -3)assert(X+W/2<x-.43||X-W/2>x+.43)
 assert(!clear(X,-S,k))
 for(const [,otherX,otherS,otherW,otherL] of stacks){
   if(otherS===S&&otherX===X)continue
   assert(Math.abs(otherS-S)>(L+otherL)/2||Math.abs(otherX-X)>(W+otherW)/2)
 }
 function hit(name,u,v,h,dx,dy,expected){
   const part=parts.get((S<0?'bow':'well')+'.Seamen'+name)
   assert(part,name)
   const ray=new Raycaster(new Vector3(u,h,v),new Vector3(dx,dy,0),0,.42)
   const distance=ray.intersectObject(part,false)[0]?.distance
   assert(Math.abs(distance-expected)<.005,[name,u,v,h,distance,expected])
 }
 for(const i of [-1,1])for(const j of [-1,1]){
   const u=X+i*.944,v=S+j*.288
   hit('171.iron',u+.026,v,floor(u,-v,k)+.10,0,-1,.076)
 }
 for(const tier of [.33,1.23]){
   const H=floor(X,-S,k)+tier,top=tier>1?.216:.159
   hit('171.chalk',X,S,H+.32,0,-1,.15)
   hit('171.chalk',X-.69,S,H+.32,0,-1,.058)
   hit('171.buff',X-.614,S+facing*.317,H+.14,0,-1,.061)
   hit('Edge171.deck',X,S+facing*.296,H+.33,0,-1,.33-top-.014)
   for(const i of [-1,1])for(const j of [-1,1])
     hit('Edge171.iron',X+i*.944,S+j*.288,H+.2,0,-1,.108)
 }
}
// The rectangular bank inspector cannot represent the two steps of this room.
const loft=[...parts.keys()].filter(name=>name.startsWith('loft'))
let probes=0,min=Infinity
function probe(name,u,v,h,dx,ds,dy,limit=.45){
 probes++
 const ray=new Raycaster(new Vector3(u,floor(u,-v,k)+h,v),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 if(name==='loft')return ray.intersectObjects(loft.map(n=>parts.get(n)),false)[0]?.distance??portEnvelope(ray,parts.get('shell.Lights.glass'))
 return ray.intersectObject(parts.get(name),false)[0]?.distance
}
function match(d,target,msg,e=.006){
 assert(Math.abs(d-target)<e,[...msg,d,target])
}
function surfaces(u,v){
 for(const [name,h,dy,target] of [['deck',.10,-1,.1],['deck',-.15,1,.065],['chalk',2.1,1,.28],['chalk',2.47,-1,.05]])
   match(probe('shell.'+name,u,v,h,0,0,dy),target,[name,u,v,h])
}
for(const [a,b,l,r] of [[-4.2,-.78,-8.4,0],[-.78,.115,-8.68,0],[.115,5.27,-8.68,-3.42]]){
 for(let i=0;i<=60;i++){
   const v=a-.037+(b-a+.074)*i/60
   for(const h of [-.085,0,.1,.4,.8,1.2,1.6,2,2.38,2.42]){
     const d=probe('loft',0,v,h+floor(l-.051,-v,k)-floor(0,-v,k),-1,0,0,15)
     assert(d)
     min=Math.min(min,d+l-.051)
   }
 }
 for(let i=0;i<21;i++)for(let j=0;j<16;j++)surfaces(l+(r-l)*(i+.5)/21,a+(b-a)*(j+.5)/16)
}
assert(min>.2)
const bores=marks461.filter(m=>m[6]===209).map(m=>ports.find(([j,t,,D,d])=>d==='E'&&j===-1&&t===m[2]&&D===.30))
assert.equal(bores.length,6)
for(const [u,v,U,V,dx,ds] of [
 [-8.40,-4.2,0,-4.2,0,-1],[-8.40,-4.2,-8.40,-.78,-1,0],
 [-8.68,-.78,-8.4,-.78,0,-1],[-8.68,-.78,-8.68,5.27,-1,0],
 [-8.68,5.27,-3.42,5.27,0,1],[-3.42,.115,-3.42,5.27,1,0],
 [-3.42,.115,0,.115,0,1],[0,-4.20,0,.115,1,0]
]){
 for(let i=0;i<=36;i++){
   const f=.09/Math.hypot(U-u,V-v),t=f+(1-2*f)*i/36
   const X=u+t*(U-u),S=v+t*(V-v)
   surfaces(X-.055*dx,S-.055*ds)
   if(ds<0&&Math.abs(X-x)<.43)continue
   for(const d of [-.08,v===5.27?.04:.08]){
     const A=X+dx*d,B=S+ds*d,dir=-Math.sign(d)
     const face=h=>probe('shell.chalk',A,B,h,dx*dir,ds*dir,0,.12)
     for(const h of [.004,1.48,2.376]){
       const hit=face(h)
       if(hit==null&&dx===-1){
         const z=floor(A,-B,k)+h
         const bore=bores.find(([,t,y,D])=>Math.hypot(t-S,y-z)<.383*D+.001)
         assert(bore,[X,S,z])
         assert(probe('shell.Lights.glass',X,S,h,-1,0,0,2.15))
         for(const sign of [-1,1])match(face(h+bore[2]-z+sign*.46*bore[3]),Math.abs(d)-.037,['rim',X,S],.001)
       }else match(hit,Math.abs(d)-.037,['partition',X,S,h],.001)
     }
   }
 }
}
for(const j of [-1,1])for(const off of [-.422,-.30,0,.30,.422])for(const h of [.008,.18,1.35,1.97,1.99,2.005]){
 const jamb='bow.FixedJamb.LowerLeaf.'
 const name=h<.015?jamb+'iron':h>1.975||Math.abs(off)>door.w/2?jamb+'chalk':'shell.LowerLeaf.deck'
 const X=x+off,S=s-.19*j
 assert(probe(name,X,S,h+floor(x,-s,k)-floor(X,-S,k),0,j,0,.38)!=null,[name,X,S,h])
}
console.log(stacks.length,'paired stacks,',probes,'enclosure checks, minimum hull margin',min.toFixed(3))
