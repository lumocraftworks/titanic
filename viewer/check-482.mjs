// G Deck by No. 2. Independently recover the arrangement, the heads and
// the aisle side of both tiers in each of the nineteen paired frames.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,views,shortcuts} from './walk.js'

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const [,X,Y,yaw,,,]=views[shortcuts.indexOf('BUNK482')]
near(X,7.45);near(-Y,5);near(yaw,Math.PI);assert(clear(X,Y,'g'))
const bytes=readFileSync('dist/form/well.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts={}
scene.traverse(o=>{
 if(!o.isMesh||!/^well\.Hatch(Berth482|Edge482)\./.test(o.userData.name))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
 parts[o.userData.name.split('.').slice(1).join('.')]=o
})
const controls={
 A:[[3.517,2.75],[4.773,2.75]],
 B:[[6.337,1.64],[7.703,1.64],[7.02,.285]],
 C:[[6.647,4.865],[8.253,4.865],[7.45,6.205]],
 D:[[4.22,4.167],[4.22,6.213]]
}
const groups=[['A',216,178],['B',215,177],['C',217,179],['D',354,353]]
let tiers=0
for(const [key,port,starboard] of groups)for(const j of [-1,1]){
 const [k,a,b,l,r]=nav.lowerRooms[(j<0?port:starboard)-1]
 assert.equal(k,'g')
 const frames=nav.fit482.filter(([,x,s])=>x>l&&x<r&&s>a&&s<b)
 const expected=j<0&&key==='B'?[[6.337,1.05],[7.680,1.05]]:controls[key]
 assert.equal(frames.length,expected.length)
 for(const [i,[u,t]] of expected.entries()){
   const [,x,s,w,h]=frames.find(([,x,s])=>Math.hypot(x-j*u,s-t)<.001)
   const transverse=i===2||key==='D'
   assert.deepEqual([w,h],transverse?[1.95,.59]:[.59,1.95])
   const z=floor(x,-s,k)
   const head=transverse?[-j,0]:[0,key==='B'&&j>0?-1:1]
   const guard=transverse?[0,s<(a+b)/2?1:-1]:[x<(l+r)/2?1:-1,0]
   const hit=(name,v,d,top,depth)=>{
     const ray=new Raycaster(new Vector3(x+v[0]*d,z+top+.35,s+v[1]*d),new Vector3(0,-1,0),0,.36)
     ray.firstHitOnly=true
     near(ray.intersectObject(parts[name],false)[0]?.distance,depth,.001)
   }
   for(const top of [.33,1.23]){
     hit('HatchBerth482.chalk',head,.715,top,.075)
     hit('HatchBerth482.chalk',head,-.715,top,.172)
     hit('HatchEdge482.deck',guard,.271,top,.112)
     hit('HatchBerth482.buff',guard.map((v,i)=>v*.285+head[i]*.55),1,top,.070)
     tiers++
   }
 }
}
assert.equal(tiers,38)
assert.equal(nav.fit478.length+nav.fit474.length+nav.fit482.length+nav.fit484.length,45)
assert.equal(nav.lowerRooms.filter(([k,a,b,,,label])=>k==='g'&&a> -8.91&&b<6.60&&/third-class cabin/i.test(label)).length,23)
console.log('482 · G Deck, 19 stacks / 38 tiers, heads, guards and rails. 23 rooms / 90 places total.')
