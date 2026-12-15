import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,Vector3,DoubleSide} from 'three'
import {readFileSync} from 'node:fs'
import {q,nav,floor} from './walk.js'
import assert from 'node:assert/strict'
const file=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld()
const named=name=>scene.children.find(o=>o.userData.name===name)
for(const [hold,level,s,x,,reach,high,angle] of q.cranes){
 for(const sign of [-1,1]){
  const crane=named('shell.Cargo.'+hold+'.'+(sign<0?'P':'S')+'.iron')
  const a=angle*Math.PI/180
  const center=new Vector3(sign*(x+reach*.3048*Math.sin(a)),floor(x,-s,level)+high*.3048,s+reach*.3048*Math.cos(a))
  const axis=new Vector3(Math.cos(a),0,-sign*Math.sin(a))
  const ray=new Raycaster(center.clone().addScaledVector(axis,.5),axis.clone().negate(),0,1)
  crane.material.side=DoubleSide
  const hits=ray.intersectObject(crane)
  assert(hits.length>=2&&hits[0].distance<.5&&hits.at(-1).distance>.5,'Missing sheave at '+hold+' '+sign)
 }
}
const cover=named('shell.Stewards.Cover.chalk')
cover.material.side=DoubleSide
const i=nav.stairs.findIndex(([name])=>name==='Stewards')
const [,,,s,left,right]=nav.stairs[i]
assert(Math.abs(right-left-8.5*.3048)<1e-6)
let clearance=Infinity
for(const offset of [-.20,0,.20])for(let n=0;n<=100;n++){
 const x=left+(right-left)*n/100
 const origin=new Vector3(x,floor(x,-s-offset,i),s+offset)
 const hit=new Raycaster(origin,new Vector3(0,1,0)).intersectObject(cover)[0]
 if(n>2&&n<98)assert(hit,'Uncovered flight at '+x)
 if(hit)clearance=Math.min(clearance,hit.distance)
}
console.log('Eight sheave centers checked. Minimum ramp to stair cover',clearance.toFixed(3),'m')
assert(Number.isFinite(clearance)&&clearance>1.9)
