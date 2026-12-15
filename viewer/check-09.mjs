import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {q,floor,clear} from './walk.js'
import {assets,fine} from './sections.js'

const names=new Map()
let heads=0,rivets=0
for(const name of assets){
 const b=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 for(const mesh of scene.children){
   const id=mesh.userData.name
   names.set(id,mesh)
   if(id.includes('.FunnelStuds.')){
     assert(name.startsWith('caps-'))
     heads+=mesh.geometry.index.count/12
   }else if(id.includes('.Rivets.')){
     assert(name.startsWith('fine-'))
     rivets+=mesh.geometry.index.count/54
   }
   if(name in fine){
     const g=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld)
     g.computeBoundingBox()
     const {min,max}=g.boundingBox
     assert(fine[name].some(([a,b])=>a.every((x,i)=>Math.abs(x-min.getComponent(i))<.001)&&
        b.every((x,i)=>Math.abs(x-max.getComponent(i))<.001)),id)
   }
 }
}
assert(heads>24000&&rivets>8000)
for(const [key,sign] of [['P',-1],['C',0],['S',1]]){
 const [s,x,z,D]=q.screws[sign?'wing':'centre']
 const mesh=names.get('shell.Screw.'+key+'.buff')
 const v=mesh.geometry.attributes.position
 const tips=[]
 for(let i=0;i<v.count;i++){
   const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(mesh.matrixWorld)
   const r=Math.hypot(p.x-sign*x,p.y-z-q.keel)
   assert(r<=D*.1524+.001)
   if(r>=D*.1524-.0001){
     assert(Math.abs(p.z-s)<.3)
     const angle=Math.atan2(p.x-sign*x,p.y-z-q.keel)
     if(!tips.some(t=>Math.cos(t-angle)>.995))tips.push(angle)
   }
 }
 assert.equal(tips.length,3)
}
function elevation(id,x,s){
 const mesh=names.get(id)
 mesh.material.side=DoubleSide
 const ray=new Raycaster(new Vector3(x,5,s),new Vector3(0,-1,0))
 return ray.intersectObject(mesh)[0]?.point.y
}
for(const [x,s] of [[0,-34.3],[-1.62,-31.73],[1.62,-31.73]]){
 assert.equal(elevation('B.Forecastle',x,s),undefined)
 const drop=floor(x,-s)-elevation('shell.Recess.port',x,s)
 assert(Math.abs(drop-(x===0?q.anchorDrop:.83))<.03)
}
assert(Number.isFinite(elevation('B.Forecastle',0,-30)))
for(const row of q.shroudFeet)assert.equal(row.length,6)
assert.equal(q.shroudFeet.length,4)
for(const [s,n,w] of q.chairRuns)for(const side of [-1,1]){
 for(let j=0;j<n;j++){
    assert(!clear((w+.5)*side,-s-j*.7315,'A'))
    assert(clear(11.9*side,-s-j*.7315,'A'))
 }
}
for(const id of ['amidships','after'])assert(names.has(id+'.ChairFrames.deck'))
assert.equal([...names.keys()].filter(n=>n.includes('.Detail.Controls.Cargo.')&&n.endsWith('.iron')).length,8)
assert.equal([...names.keys()].filter(n=>n.includes('.Detail.Oars.Boat.')&&n.endsWith('.deck')).length,16)
console.log('Checked screws, anchor openings, crane and boat gear, promenade, streaming bounds,',heads,'funnel and',rivets,'other fasteners')
