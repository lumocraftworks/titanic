import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import q from '../exterior/controls.json' with {type:'json'}
const file=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
const hull=scene.children.find(o=>o.userData.name==='Hull | station loft')
assert(hull)
hull.updateMatrixWorld()
const halves=[0,0]
let area=0
// The loft has a row at the draft. Integrate x nx dA over the submerged
// triangles. A horizontal cap contributes zero, even at the waterline.
hull.traverse(o=>{
 if(!o.isMesh)return
 const {index,attributes}=o.geometry
 const pt=i=>new Vector3().fromBufferAttribute(attributes.position,index.getX(i)).applyMatrix4(o.matrixWorld)
 for(let i=0;i<index.count;i+=3){
   const a=pt(i),b=pt(i+1),c=pt(i+2)
   const max=Math.max(a.y,b.y,c.y),min=Math.min(a.y,b.y,c.y)
   assert(min>=q.keel-.001)
   assert(Math.abs(a.x)<=q.beam/2+.001)
   assert(min>=q.water-.001||max<=q.water+.001)
   if(max>q.water+.001)continue
   const x=(a.x+b.x+c.x)/3
   const nx=(b.y-a.y)*(c.z-a.z)-(c.y-a.y)*(b.z-a.z)
   assert(x*nx>=-1e-6)
   halves[Number(x>0)]+=x*nx/2
   for(const [u,v] of [[a,b],[b,c],[c,a]]){
     if(Math.abs(u.y-q.water)<.001&&Math.abs(v.y-q.water)<.001)
       area+=Math.abs((u.x+v.x)*(v.z-u.z)/2)
   }
 }
})
const volume=halves[0]+halves[1],tons=volume/(35*.3048**3),tpi=area*.0254/(35*.3048**3)
console.log({volume,tons,area,tpi,halves})
assert(Math.abs(halves[0]-halves[1])<1)
assert(Math.abs(tons/52310-1)<.02&&Math.abs(tpi/143.8-1)<.02)
