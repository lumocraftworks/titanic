import archived from './branch439-baseline.json' with {type:'json'}
// Compare the former R36-128 fit to the two branches, then probe the exported
// zigzag rooms independently of the rectangular bank116 sampler.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor} from './walk.js'

const old=[
 [10.70,21.984,1.95,.64], [10.70,24.556,1.95,.64],
 [11.49,23.270,.50,.66], [7.89,24.540,.49,.56]
]
const conflicts=frames=>old.map(([x,s,w,h])=>frames.filter(([,,X,S,W,H])=>
 Math.abs(x-X)<(w+W)/2&&Math.abs(s-S)<(h+H)/2).map(([r,n])=>r+'/'+n))
assert.deepEqual(conflicts(archived.fit416),[['E-4/1','E-4/3'],['E-6/3'],['E-4/3'],['E-5/1']])
// E-4's relocated third berth now clears the retired washstand.
assert.deepEqual(conflicts(nav.fit416),[['E-4/1','E-4/3'],['E-6/3'],[],['E-5/1']])
const branch=(x,s)=>x>=7.52&&x<=12.35&&s>=15.7656&&s<=32.225
assert(!nav.fittings63.some(([k,x,s])=>k==='E'&&branch(x,s)))
const frames=nav.fit416.filter(([room])=>/^E-[5-8]$/.test(room))
assert.equal(frames.length,8)
assert.equal(frames.filter(r=>r[7]).length,4)
const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n').map(r=>r.split(','))
const next=rows[132].slice(4,10).map(Number)
assert.deepEqual(next,[32.225,35.95,7.52,9.62,35.95,8.4])
const parts=new Map()
for(const region of ['shell','bridge']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(/\.(CabinBunk|BasinMirrorWash|CabinLocker)63\./.test(name)){
     const p=new Vector3(),v=o.geometry.attributes.position
     for(let i=0;i<v.count;i++){
       p.fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
       if(branch(p.x,p.z)){
         const height=p.y-floor(p.x,-p.z,'E')
         assert(height<-.05||height>2.38,[name,p.x,p.z,height])
       }
     }
   }
   if(!/^shell\.(chalk|deck|LowerLeaf\.deck)$|^bridge\.FixedJamb\.LowerLeaf\.(chalk|iron)$/.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
let probes=0
function ray(name,x,s,h,dx,dy,ds,expected,epsilon=.002){
 const r=new Raycaster(new Vector3(x,floor(x,-s,'E')+h,s),new Vector3(dx,dy,ds),0,.50)
 r.firstHitOnly=true
 const d=r.intersectObject(parts.get(name),false)[0]?.distance
 assert(d!==undefined&&(expected===undefined||Math.abs(d-expected)<epsilon),[name,x,s,h,d,expected])
 probes++
}
const wall='shell.chalk'
for(const s of [23.27,26.4325,29.2975,32.1625]){
 assert(!clear(7.52,-s,'E'))
 for(const h of [.35,1.20,1.90])ray(wall,7.72,s,h,-1,0,0,.159)
}
for(const [s,dir] of [[24.72,-1],[31.48,1]]){
 const end=dir<0?24:32.225
 for(let i=0;i<20;i++){
   const x=10.12+i*.10,t=(s+end)/2
   assert(clear(x,-t,'E'),[x,t])
   for(const h of [.22,1.15,2.09])for(const v of [-1,1])ray(wall,x,t,h,0,0,v,Math.abs(t-s)-.037)
 }
}
const gates=[]
for(let i=0;i<4;i++){
 const [id,,,room,...fields]=rows[128+i]
 const [a,b,l,r,s,x,w]=fields.map(Number)
 assert.equal(id,'R36-'+(128+i))
 assert.equal(room,'E-'+(5+i))
 assert.equal(s,i<2?27.7:28.5)
 gates.push([s,x,w+.035])
 for(const dir of [-1,1])for(const offset of [-w/2-.015,-.25,0,.25,w/2+.015]){
   for(const h of [.008,.18,1.35,1.97,1.99,2.005]){
     const name=h<.015?'bridge.FixedJamb.LowerLeaf.iron':h>1.975||Math.abs(offset)>w/2?'bridge.FixedJamb.LowerLeaf.chalk':'shell.LowerLeaf.deck'
     ray(name,x+offset,s-.19*dir,h+floor(x,-s,'E')-floor(x+offset,.19*dir-s,'E'),0,0,dir)
   }
 }
}
// Include the projections and passage in the same continuous floor test.
for(let i=0;i<28;i++)for(let j=0;j<48;j++){
 const x=7.52+(i+.5)*4.83/28,s=24+(j+.5)*8.225/48
 ray('shell.deck',x,s,.12,0,-1,0,.12,.012)
 if(gates.some(([t,u,gap])=>Math.abs(s-t)<.045&&Math.abs(x-u)<gap/2)){
   ray(wall,x,s,2,0,1,0,.013,.012)
   for(const ds of [-.1,.1])ray(wall,x,s+ds,2,0,1,0,.38,.012)
 }else ray(wall,x,s,2,0,1,0,.38,.012)
}
console.log(probes,'E branch probes, five retired fixture overlaps and eight replacement frames passed')
