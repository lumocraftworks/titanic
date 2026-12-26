import {detailGroup} from './sections.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {nav,clear,walk,floor,shortcuts,views,q} from './walk.js'

// Check the actual exported names and spatial groups, including the meshes
// absent from the shell-only overview.
const names=new Map()
assert(2*(q.grand.forward[4]-q.newelRadius)>=8*.3048,'Narrow forward centre flight')
const walls=[],rails=[]
for(const file of assets){
 const data=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(mesh=>{
   if(!mesh.isMesh)return
   if(mesh.userData.name)names.set(mesh.userData.name,file)
   if(detailGroup(file)==='fine-bridge'&&mesh.userData.name?.includes('.Detail.Stair.')){
     mesh.material.side=DoubleSide
     rails.push(mesh)
   }
   if(file==='shell'){
     mesh.material.side=DoubleSide
     walls.push(mesh)
   }
 })
}
const [a,run,,len]=q.grand.forward
const b=a+len+run
const width=[1,-1].map(side=>{
 const axis=new Vector3(side,0,0)
 const eye=new Vector3(side*.45,floor(0,-b,'A')+1.093,b)
 return new Raycaster(eye,axis,0,3).intersectObjects(rails)[0].distance+.45
}).reduce((x,y)=>x+y)
assert(width>=8*.3048&&Math.abs(width-2*(q.grand.forward[4]+q.grandCurves.forward.flare-q.newelRadius))<.01,'Check newel clearance '+width)
console.log('A Deck central flight between lower caps',width.toFixed(3),'m')
for(const part of ['Caulking','Face','Housing','Chairs']){
 assert([...names].some(([n,file])=>n.includes('.Detail.'+part+'.')&&file==='fine-amidships'),part)
}
for(const section of ['bridge','after']){
 for(const part of ['Retainers','Quadrant']){
   assert([...names].some(([n,file])=>n.includes('.Detail.'+part+'.')&&detailGroup(file)==='fine-'+section),part)
 }
}
for(const [key,[a,run,w,len]] of Object.entries(q.grand)){
 const fore=key==='forward'
 assert.equal(names.get((fore?'bridge':'after')+'.Grand.Cupola.'+key+'.glass'),fore?'bridge':'after')
 for(const l of (fore?'dCBAT':'BA')){
   assert(!clear(0,-a-len-run/2,l))
   assert(clear(w+.65,-a-len-run/2,l))
 }
}
// Sample the back wall right up to the library deck edge where the first
// render showed a gap into the sea. Ignore glass and the distant hull.
for(const side of [-1,1])for(const offset of [.02,.07,.11,.16]){
 const x=side*1.85,y=floor(x,-157.9,'C')-offset
 const hit=new Raycaster(new Vector3(x,y,158.6),new Vector3(0,0,-1),0,.9).intersectObjects(walls)
 assert(hit.length,'Library return at '+offset)
}
for(const [start,goal] of [['G1','5'],['G4','1'],['G6','o'],['G7','g']]){
 const [,x,y,yaw,,level]=views[shortcuts.indexOf(start)]
 for(const speed of [1,3,6]){
   const pos={x,y,level}
   for(let i=0;i<150;i++)walk(pos,1,0,yaw,.1,speed)
   assert.equal(pos.level,goal,start)
 }
}
assert.equal(nav.stairs.filter(([name])=>name.startsWith('Grand')).length,21)
assert.equal(nav.stairs.filter(([name])=>name==='Second class').length,14)
assert.equal(nav.stairs.filter(([name])=>name==='Third class').length,9)
console.log('Verified promenade details, stair voids, domes, library closure, 44 new flights and 12 approach walks')
