// Study 388. Inspect the delivered panel profiles from the cabin side.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,nav} from './walk.js'

const walls=[],jambs=[],parts=new Map()
let triangles=0,probes=0,fields=0
for(const key of ['shell','bridge-deck-upper',...Object.keys(JSON.parse(readFileSync('dist/form/fine.json'))).filter(n=>n.startsWith('room-bridge-388-'))]){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   if(key==='bridge-deck-upper'){
     if(o.userData.name==='bridge.FixedJamb.ForwardLeaf.chalk'){
       o.material.side=DoubleSide
       jambs.push(o)
     }
     return
   }
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   if(key==='shell'){o.material.side=DoubleSide;walls.push(o);return}
   if(!parts.has(key))parts.set(key,[])
   parts.get(key).push(o)
   triangles+=o.geometry.index.count/3
 })
}
assert.equal(parts.size,3)
assert(triangles>0&&triangles<20000)
const round=n=>Math.round(n*1000)||0
let shallow=0,tight=0,clashes=0
for(const n of [11,12,14,15,18,19,20,21,24,25,26,27,30,31,32,33,36,37]){
 const name='B-'+n
 const fixture=t=>nav.forwardFit.find(([k,kind])=>k===name&&kind===t)
 const [,,x,s,,,sign,across]=fixture('Bed')
 const [,a,b,l,r]=nav.forwardCabins.find(([k])=>k===name)
 const lo=across?l:n===14||n===15?27.12:a
 const hi=across?r:b
 const mid=(hi+lo)/2,width=hi-lo-.084
 const meshes=parts.get('room-bridge-388-'+Math.floor(s/10))
 const side=across?Math.sign((a+b)/2-s):Math.sign(-x)
 const at=across?(side>0?a+.042:b-.042):(side>0?l+.042:r-.042)
 const face=across?new Vector3(0,0,-side):new Vector3(-side,0,0)
 function probe(u,z,depth,test=meshes){
   const X=across?u:at,S=across?at:u
   const start=new Vector3(X,floor(X,-S,'B')+z,S).addScaledVector(face,-.080)
   const hit=new Raycaster(start,face,0,.086).intersectObjects(test,false)[0]
   const observed=hit?round(.08-hit.distance):null
   assert.equal(observed,depth,[name,u,z,observed,depth].join(' '))
   probes++
 }
 const count=Math.round(width/.44),pitch=width/count
 const margin=width<2.5?.070:width>3?.063:.042
 for(let i=0;i<count;i++){
   const center=mid+(i+.5-count*.5)*pitch
   for(const h of [1.3,2.2]){
     probe(center,h,null)
     probe(center,h,0,walls)
     for(const j of [-1,1])probe(center+j*(pitch/2-margin-.0095),h,14)
   }
   probe(center,.06,18)
   probe(center,2.52,48)
   for(const j of [-1,1])probe(center+j*(pitch/2-margin-.008),2.33,null)
   fields++
 }
 const bed=across?x:s
 for(const bracket of [-.68,0,.68])for(const shift of [-.020,0,.020])
   probe(bed+bracket+shift,1.585,null)
 const pocket=bed-.326*sign
 for(let i=-11;i<=11;i++)probe(pocket+i*.01,1.012,null)
 if(!across)continue
 // Across the entrance wall, the existing sofa projects into the depth
 // of a C-12 wardrobe. Measure only the width inboard of the sofa.
 const leaf=nav.leaves.find(d=>d.label===name)
 let [,,sx,ss,w,h]=fixture('Sofa')
 // Restore the pre-432 settee for the original C-12 comparison.
 if(['B-18','B-19','B-24','B-25','B-30','B-31'].includes(name)){
   assert.equal(round(Math.abs(sx)),6465)
   assert.equal(round(Math.abs(ss-leaf.s)),1560)
   sx-=Math.sign(sx)*.025
   ss-=Math.sign(ss-leaf.s)*.320
 }
 const [,,,,press,depth]=nav.fit28.find(([k,t])=>k==='C-12'&&t==='Press')
 assert(Math.abs(ss-leaf.s)-h/2-.042<depth)
 const gap=round(Math.abs(sx)-w/2-Math.abs(leaf.x)-(leaf.w+.035)/2)
 assert.equal(gap,Math.abs(x)<7?625:815)
 if(gap<round(press))shallow++
 else if(gap<round(press)+40){
   tight++
   // Even when pushed tight to the sofa, the C-12 shelf edge could
   // meet the projecting door jamb. Probe the actual closed jamb mesh.
   const dir=Math.sign(ss-leaf.s)
   const X=sx-Math.sign(sx)*(w/2+press-.005)
   const origin=new Vector3(X,floor(X,-leaf.s,'B')+.42,leaf.s+.16*dir)
   const hit=new Raycaster(origin,new Vector3(0,0,-dir),0,.10).intersectObjects(jambs,false)[0]
   assert.equal(!!hit,-leaf.ux===dir,name+' jamb')
   if(hit)clashes++
 }
}
assert.equal(shallow,8)
assert.equal(tight,6)
assert.equal(clashes,3)
console.log('388',triangles,'triangles,',fields,'panel fields,',probes,'probes,',shallow,'short and',tight,'tight wardrobe sites,',clashes,'jamb conflicts')
