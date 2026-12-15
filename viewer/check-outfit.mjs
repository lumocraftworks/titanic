import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {nav,clear} from './walk.js'

const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
const meshes=new Map(scene.children.map(o=>[o.userData.name,o]))
const count=re=>[...meshes.keys()].filter(k=>re.test(k)).length
assert.equal(count(/^shell\.Davit\..*\.chalk$/),32)
assert.equal(count(/^shell\.Funnel\..*\.buff$/),4)
assert.equal(count(/^shell\.Boat\..*\.chalk$/),20)
assert.equal(new Set(nav.boats.map(([n])=>n)).size,20)
for(const [id,x,s] of nav.boats){
 const key=typeof id==='string'?id:String(id).padStart(2,'0')
 const obj=meshes.get('shell.Boat.'+key+'.chalk')
 assert(obj,key)
 const box=new Box3().setFromObject(obj,true)
 const size=box.getSize(new Vector3())
 const center=box.getCenter(new Vector3())
 const folded=typeof id==='string'
 const [l,b]=folded?[329,96]:id<=2?[302,id===1?86:85]:[360,109]
 assert(Math.abs(size.x-b*.0254)<.001&&Math.abs(size.z-l*.0254)<.001,key)
 assert(Math.hypot(center.x-x,center.z-s)<.001,key)
 assert.equal(x>0,folded?['A','C'].includes(id):id%2===1)
 if(!folded){
   // Test actual depth at the middle station, excluding the raised ends.
   const z=[]
   obj.traverse(o=>{
     if(!o.isMesh)return
     const v=o.geometry.attributes.position
     for(let i=0;i<v.count;i++){
       const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
       if(Math.abs(p.z-s)<.001)z.push(p.y)
     }
   })
   assert(Math.abs(Math.max(...z)-Math.min(...z)-(id<=2?36:48)*.0254)<.001,key)
 }
}
for(const x of [-1,1]){
 assert(!clear(x*1.31,26.6,'W'))
 assert(!clear(x*1.4,21.4,'W'))
}
assert(!clear(0,34,'W'))
console.log('Checked 20 hulls, 32 davits, four funnels and forecastle collision limits')
