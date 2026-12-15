import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,DoubleSide,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import {floor} from './walk.js'
import {sections} from './sections.js'
const meshes=[]
for(const n of ['shell',...Object.keys(sections)]){
 const file=readFileSync('dist/form/'+n+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();o.material.side=DoubleSide;meshes.push(o)}})
}
const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,2.13)
const seen=new Set(),faults=new Map()
export function check(pos){
 const {x,y,level}=pos
 const key=[level,Math.round(x*8),Math.round(y*8)].join('/')
 if(seen.has(key))return
 seen.add(key)
 const h=floor(x,y,level)
 ray.ray.origin.set(x,h+1.82,-y)
 const hit=ray.intersectObjects(meshes,false)[0]
 if(!hit||hit.distance<1.55){
   const id=level+' '+(hit?.object.name??'missing support')
   if(!faults.has(id))faults.set(id,[x.toFixed(2),(-y).toFixed(2),hit?.distance])
 }
}
export function results(){
 console.log(seen.size,'sampled floor and headroom probes')
 if(faults.size)throw Error(JSON.stringify([...faults]))
}
