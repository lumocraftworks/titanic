// Probe across both bed ends in the exported assemblies. A hidden filler
// behind a spindle must fail the adjacent gap test even if the trim exists.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor} from './walk.js'

const meshes=[]
for(const file of Object.keys(JSON.parse(readFileSync('dist/form/decks.json')).bridge).filter(n=>/-fit-b[0-9]+$/.test(n))){
 const data=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!m.name.includes('Bed'))return
   m.material.side=DoubleSide
   meshes.push(m)
 })
}
let rays=0
for(const number of [7,8,9,10,11,12,14,15,18,19,20,21,24,25,26,27,30,31,32,33,36,37,38,39]){
 const name='B-'+number,fit=nav.forwardFit.filter(row=>row[0]===name)
 const beds=fit.filter(row=>row[1]==='Bed')
 assert.equal(beds.length,1)
 const [,,x,s,w,d,sign,axis]=beds[0],h=floor(x,-s,'B')
 const u=new Vector3(axis?sign:0,0,axis?0:sign),v=new Vector3(u.z,0,-u.x)
 const scale=(Math.min(w,d)/2-.04)/.36
 const pos=(a,b,z)=>new Vector3(x,h+z,s).addScaledVector(u,a).addScaledVector(v,b*scale)
 function probe(a,b,z,along,expected){
   const start=pos(a,b,z).addScaledVector(along,-.04)
   const hits=new Raycaster(start,along,0,.08).intersectObjects(meshes,false)
   assert.equal(!!hits.length,expected,[name,a,b,z,...hits.map(o=>o.object.name)].join(' '))
   rays++
 }
 for(const [a,z,n,pitch] of [[.945,.806,6,.062],[-.945,.566,10,.065]]){
   for(let i=0;i<n;i++){
     const b=(i-(n-1)/2)*pitch
     probe(a,b,z,u,true)
     if(i>0)probe(a,b-pitch/2,z,u,false)
   }
   for(const side of [-1,1])probe(a,.358*side,(a>0?.92:.66)+.105,u,true)
 }
 const [,,sx,ss]=fit.find(row=>row[1]==='Sofa')
 const side=Math.sign((sx-x)*v.x+(ss-s)*v.z)
 probe(.019,side*.36,.128,v,true)
 probe(.019,-side*.36,.128,v,false)
}
console.log('382 · 24 occasional sofa rooms, 48 open ends, 384 spindles,',rays,'rays')
