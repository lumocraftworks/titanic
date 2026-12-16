import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,sheer,clear,views,shortcuts} from './walk.js'
const objects=[]
for(const file of ['shell','amidships','fine-amidships']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh)return
  const box=new Box3().setFromObject(o)
  if(box.max.x<-14.4||box.min.x>-13.3||box.max.z<92||box.min.z>109)return
  o.material.side=DoubleSide
  objects.push(o)
 })
}
const [a,,,,,f]=q.passenger.cabinBounds
const lights=JSON.parse(readFileSync('exterior/openings.json')).port.ports.filter(([s,h])=>s>a&&s<f&&h>-2&&h<0)
assert.equal(lights.length,10)
const ray=new Raycaster()
ray.far=1.1
for(const [s,h,d] of lights){
 const [w,H]=d<.3?[d*.78,d*.78]:[.4318,.5588]
 for(const [u,v] of [[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34],[.55,0],[-.55,0],[0,.55],[0,-.55]]){
  ray.set(new Vector3(-13.3,sheer(s)+h+v*H,s+u*w),new Vector3(-1,0,0))
  const hits=ray.intersectObjects(objects,false)
  const through=Math.max(Math.abs(u),Math.abs(v))<.5
  const ok=through?hits.length&&hits.every(({object:o})=>o.userData.name==='shell.CabinReveal.pane'&&o.material.transparent&&o.material.opacity<.2):hits.some(({object:o})=>!o.material.transparent)
  assert(ok,JSON.stringify([s,u,v,hits.map(o=>o.object.userData.name)]))
 }
}
console.log('50 clear sightlines and 40 opaque borders passed')
const [,x,y,,,level]=views[shortcuts.indexOf('W27')]
assert(clear(x,y,level))
