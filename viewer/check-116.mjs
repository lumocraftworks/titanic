import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,zone} from './walk.js'

const parts=new Map()
for(const region of ['shell','after','stern']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.parent?.userData.name==='Hull | station loft'?'loft'+o.id:o.userData.name
   if(!o.isMesh||!/^loft\d+$|^shell\.(chalk|deck|LowerLeaf\.deck)$|^(after|stern)\.FixedJamb\.LowerLeaf\.(chalk|iron)$/.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
const loft=[...parts.keys()].filter(n=>n.startsWith('loft'))
let rays=0
function probe(names,x,s,h,dx,ds,dy,limit=.3){
 rays++
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'n')+h,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObjects(names.map(n=>parts.get(n)),false)[0]?.distance
}
const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
let min=Infinity,missing=0
for(let i=189;i<=208;i++){
 const id='R36-'+i
 const [,,k,,...values]=rows.find(row=>row.startsWith(id+',')).split(',')
 const [a,b,l,r,s,x,w]=values.map(Number),hand=Math.sign(x)
 assert.equal(k,'n')
 const side=s>a&&s<b,dir=side?0:s===a?1:-1
 for(const h of [-.085,.01,.5,1,1.5,2.2,2.25])for(let j=0;j<=20;j++){
   const z=a-.037+(b-a+.074)*j/20
   const edge=Math.max(-l,r)+.051
   const d=probe(loft,0,z,h+floor(edge,-z,k)-floor(0,-z,k),hand,0,0,15)
   if(!d)missing++
   else min=Math.min(min,d-edge)
 }
 function check(value,target,label){
   assert(Math.abs(value-target)<(label==='partition' ? .001 : .012),[id,label,value,target])
 }
 const wall=['shell.chalk']
 // Intersections, wall feet and heads. Probe back toward each room from
 // outside. Between two banks 80 mm apart start in the 6 mm nominal gap.
 for(const across of [false,true])for(const sign of [-1,1]){
   const line=across?(sign<0?l:r):(sign<0?a:b)
   const double=!across&&[183.47,183.55,188.82,188.90].includes(line)
   const entry=across===side&&sign===(side?-hand:-dir)
   for(let j=0;j<=32;j++){
     const along=across?a+.055+(b-a-.11)*j/32:l+.055+(r-l-.11)*j/32
     const X=across?line:along,S=across?along:line
     const dx=across?sign:0,ds=across?0:sign
     const u=X-.05*dx,v=S-.05*ds
     check(probe(['shell.deck'],u,v,-.15,0,0,1),.065,'soffit')
     check(probe(['shell.deck'],u,v,.1,0,0,-1),.1,'floor')
     check(probe(wall,u,v,2.1,0,0,1),.11,'overhead')
     check(probe(wall,u,v,2.30,0,0,-1),.05,'cap')
     if(entry&&Math.abs(along-(across?s:x))<=.43)continue
     for(const h of [.004,1.48,2.206]){
       for(const offset of [-.08,double ? .04 : .08]){
         const d=-Math.sign(offset)
         check(probe(wall,X+dx*offset,S+ds*offset,h,d*dx,d*ds,0),Math.abs(offset)-.037,'partition')
       }
     }
   }
 }
 const jamb=(s<184?'after':'stern')+'.FixedJamb.LowerLeaf.'
 for(const sign of [-1,1])for(const offset of [-.422,-.30,0,.30,.422]){
   const dx=side?sign:0,ds=side?0:sign
   for(const h of [.008,.18,1.35,1.97,1.99,2.005]){
     const target=h<.015?jamb+'iron':h>1.975||Math.abs(offset)>w/2?jamb+'chalk':'shell.LowerLeaf.deck'
     const d=probe([target],x+offset*Math.abs(ds)-.19*dx,s+offset*Math.abs(dx)-.19*ds,h,dx,ds,0,.38)
     assert(d!==undefined,[id,target,h,sign,offset])
   }
 }
}
assert.equal(missing,0)
assert(min>.2)
console.log('20 after G rooms',rays,'probes, minimum hull margin',min.toFixed(3))

for(const hand of [-1,1]){
 for(const [x,s] of [[3.55,181.42],[4.55,180.74],[7.45,186.185],[3.55,192.6575]])
   assert(zone(hand*x,-s,'n').includes('Third-class cabin passage'))
 assert(!zone(hand*1.8,-181.42,'n').includes('Third-class cabin passage'))
 assert(!zone(hand*5.5,-192.6575,'n').includes('passage'))
}
