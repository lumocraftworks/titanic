import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav,q} from './walk.js'
const meshes=new Map()
async function load(name){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh){o.material.side=DoubleSide;meshes.set(o.userData.name,o)}})
}
await load('shell')
const mesh=name=>{const o=meshes.get('shell.'+name);assert(o,name);return o}
function glass(name,x,s,dx,ds){
 const p=new Vector3(x,floor(x,-s,'T')+1.2,s)
 const ray=new Raycaster(p,new Vector3(dx,0,ds),0,.2)
 const pane=mesh(name+(name.startsWith('Gym')?'.pane':'.glass'))
 if(name.startsWith('Gym'))assert(pane.material.transparent)
 assert(ray.intersectObject(pane).length,name+' at '+s)
}
for(const [side,stations] of Object.entries(q.entranceLights)){
 const sign=side==='port'?-1:1
 assert.equal(stations.length,sign===1?4:5)
 for(const s of stations)glass('GrandEntrance',sign*7.83,s,-sign,0)
}
for(const col of [384,337,290,243,196,149])glass('Gymnasium',8.56,q.expansion[0]+(909-col)*.9144/23.57,-1,0)
glass('GymAft',6.79,80.51,0,-1)
let n=0
for(const [id,x,s,length] of nav.boats){
 if(typeof id!=='number')continue
 const cover=mesh('Canvas.Boat.'+String(id).padStart(2,'0')+'.chalk')
 for(const t of [-.3,0,.3]){
   const z=s+t*length,h=floor(x,-z,'T')
   const ray=new Raycaster(new Vector3(x,h+5,z),new Vector3(0,-1,0),0,5)
   assert(ray.intersectObject(cover).length,'Cover '+id+' at '+t)
 }
 n++
}
assert.equal(n,16)
console.log('9 entrance panes, 7 gym panes and 48 cover probes passed')
