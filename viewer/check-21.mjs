import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav,q,clear,shortcuts,views} from './walk.js'

const meshes=new Map()
for(const region of ['shell','after']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
function hits(name,x,s,h,dx,ds,length,level='A'){
 const mesh=meshes.get(name)
 assert(mesh,name)
 const ray=new Raycaster(new Vector3(x,floor(x,-s,level)+h,s),new Vector3(dx,0,ds),0,length)
 return ray.intersectObject(mesh)
}
const [fore,aft]=q.smoking
const [drum,courtEnd]=q.court
assert.equal(q.publicA.afterHall[1],fore)
assert.equal(drum,aft)
assert(Math.abs(aft-fore-22*.9144)<.025)
assert(Math.abs(courtEnd-drum-9*.9144)<.1)
const windowName='after.Salon.PictureWindow.glass'
// Measure the exported wall faces along the starboard aisle and both
// pairs of projecting windows. Trim and fittings are separate meshes.
const wall=ds=>hits('shell.chalk',5.39,150.62,1.71,0,ds,20)[0].point.z
const span=wall(1)-wall(-1)
assert(Math.abs(span-(aft-fore-.104))<.001,span)
for(const s of [140.33,152.35]){
 const reach=hand=>hits(windowName,hand*7,s,1.43,hand,0,3)[0].point.x
 assert(Math.abs(reach(1)-reach(-1)-18.94)<.15)
}
assert.equal(meshes.get(windowName).geometry.index.count,16*2*36)
for(const x of q.smokeBar.lights){
 assert(hits('shell.glass',x,drum+.18,.20,0,-1,.33,'T').length)
 assert(!hits('shell.chalk',x,drum+.18,.20,0,-1,.33,'T').length)
 assert(hits('shell.chalk',x+.24,drum+.18,.20,0,-1,.33,'T').length)
}
assert(meshes.has('after.Eaves.chalk'))
for(const [name,m] of meshes){
 if(!name?.includes('.Eaves.'))continue
 const v=new Vector3(),pos=m.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld)
   if(v.z>fore&&v.z<aft&&Math.abs(v.x)<4)assert(v.y>=floor(v.x,-v.z,'S'),name)
 }
}
assert.equal(nav.barService.length,3)
for(const [level,s,x,w,label] of nav.barService){
 assert(clear(x,-s,level),label)
 assert(!clear(x,-s-w/2,level)&&!clear(x,-s+w/2,level),label)
}
for(let s=drum+.15;s<157.7;s+=.05)assert(!clear(3.15,-s,'A'))
for(let x=-2.9;x<3;x+=.1)assert(!clear(x,-157.8,'A'))
for(let i=11;i<=15;i++){
 const [name,x,y,,,level]=views[shortcuts.indexOf('A'+i)]
 assert(clear(x,y,level),name)
}
console.log('Smoking room wall faces',span.toFixed(3),'m · 16 sashes · 2 bar lights · raised drains · 3 staff thresholds · 5 starts passed')
