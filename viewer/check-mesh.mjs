import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Ray,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import {floor} from './walk.js'
import {assets} from './sections.js'
// Vertical rays can only hit triangles overlapping their horizontal metre cell.
const grid=new Map()
function index(o){
 const {position}=o.geometry.attributes,ids=o.geometry.index
 const vertices=Array.from({length:position.count},(_,i)=>
   new Vector3().fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld))
 for(let i=0;i<(ids?.count??position.count);i+=3){
   const a=vertices[ids?ids.getX(i):i],b=vertices[ids?ids.getX(i+1):i+1],c=vertices[ids?ids.getX(i+2):i+2]
   const left=Math.floor(Math.min(a.x,b.x,c.x)),right=Math.floor(Math.max(a.x,b.x,c.x))
   const fore=Math.floor(Math.min(a.z,b.z,c.z)),aft=Math.floor(Math.max(a.z,b.z,c.z))
   for(let x=left;x<=right;x++)for(let z=fore;z<=aft;z++){
     const key=x*1024+z
     if(!grid.has(key))grid.set(key,[])
     grid.get(key).push(a,b,c,o.name)
   }
 }
}
for(const n of assets){
 const file=readFileSync('dist/form/'+n+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh)index(o)})
}
const ray=new Ray(new Vector3(),new Vector3(0,-1,0)),point=new Vector3()
const seen=new Set(),faults=new Map()
export function check(pos){
 const {x,y,level}=pos
 const key=[level,Math.round(x*8),Math.round(y*8)].join('/')
 if(seen.has(key))return
 seen.add(key)
 const h=floor(x,y,level)
 ray.origin.set(x,h+1.82,-y)
 let hit
 const cell=grid.get(Math.floor(x)*1024+Math.floor(-y))??[]
 for(let i=0;i<cell.length;i+=4){
   if(!ray.intersectTriangle(cell[i],cell[i+1],cell[i+2],false,point))continue
   const distance=ray.origin.y-point.y
   if(distance<=2.13&&(!hit||distance<hit.distance))hit={distance,name:cell[i+3]}
 }
 if(!hit||hit.distance<1.55){
   const id=level+' '+(hit?.name??'missing support')
   if(!faults.has(id))faults.set(id,[x.toFixed(2),(-y).toFixed(2),hit?.distance])
 }
}
export function results(){
 console.log(seen.size,'sampled floor and headroom probes')
 if(faults.size)throw Error(JSON.stringify([...faults]))
}
