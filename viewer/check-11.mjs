import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,clear,floor,move} from './walk.js'

const b=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
scene.traverse(o=>{if(o.isMesh)o.material.side=DoubleSide})
function height(x,s,level){
 const h=floor(x,-s,level)
 const hit=new Raycaster(new Vector3(x,h+.4,s),new Vector3(0,-1,0),0,.8).intersectObject(scene)[0]
 assert(hit&&Math.abs(hit.point.y-h)<.008,JSON.stringify({x,s,level,h,hit:hit?.point.y}))
}
let count=0
for(const [lo,hi] of [['U','L'],['V','C']]){
 const group=nav.stairs.filter(([name,a])=>a===lo&&name===(lo==='U'?'Fore third':'Aft third'))
 assert.equal(group.length,4)
 for(const [,a,z,x,u,v,w] of group){
   assert.equal(hi,z)
   assert.equal(w,4*.3048)
   const d=Math.sign(u-v)
   for(const offset of [-.3,0,.3]){
     height(x+offset,u+d*.5,a)
     height(x+offset,v-d*.5,z)
   }
   count+=6
 }
}
for(const side of [-1,1]){
 // Crossing on the exposed stairs must never put the walker in the lobby.
 const pos={x:side*5.25,y:-4,level:'W'}
 move(pos,0,7)
 assert.equal(pos.level,'W')
 assert(pos.y>2.99)
 const inside={x:side*q.wellStairs.fore.doorX,y:-3,level:'W'}
 move(inside,0,4)
 assert.equal(inside.level,'L')
 assert(Math.abs(floor(inside.x,inside.y,'W')-floor(inside.x,inside.y,'L')-2.7432)<1e-6)
 assert(!clear(side*8,.02,'L')===(side>0))
 assert(clear(side*6,-199.6,'C'))
 assert(!clear(side*6,-q.thirdPublic[0],'C'))
 height(side*1.85,158.7,'M')
 height(side*11.9,161.9,'C')
}
console.log('Checked',count+4,'landing elevations, both forward entrances, overlying stairs and solid walls')

// Check the exported coamings independently of the Python dimension table.
// The two No. 4 coamings share one mesh, so split them at the centreline.
const sizes=[[14,12],[20,16.5],[20,12],[9,6.5],[18,12],[18,10]]
for(const [index,[width,length]] of sizes.entries()){
 const number=index+1
 const mesh=scene.children.find(o=>o.userData.name==='shell.Hatch'+number+'.iron')
 assert(mesh,'Missing coaming '+number)
 const vertices=mesh.geometry.attributes.position
 for(const side of number===4?[-1,1]:[0]){
   const points=[]
   for(let i=0;i<vertices.count;i++){
     const v=new Vector3().fromBufferAttribute(vertices,i).applyMatrix4(mesh.matrixWorld)
     if(!side||Math.sign(v.x)===side)points.push(v)
   }
   const bounds=axis=>{
     const values=points.map(v=>v[axis])
     return [Math.min(...values),Math.max(...values)]
   }
   const [left,right]=bounds('x'),[fore,aft]=bounds('z')
   assert(Math.abs(right-left-width*.3048)<.001)
   assert(Math.abs(aft-fore-length*.3048)<.001)
   const x=(left+right)/2,y=-(fore+aft)/2
   for(const level of number<4?['W']:side?['B','C']:['C']){
     assert(!clear(x,y,level),'Open hatch '+number+' on '+level)
   }
   if(side)assert(clear(side*10.8,y,'B')&&clear(side*11.95,y,'C'))
 }
}
assert(!clear(2.65,13.75,'W'))
console.log('Checked seven hatch footprints, twin trunks, forecastle brackets and passing room')
