// Independent fit checks. The experimental station is not a wall control.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clear,floor,q} from './walk.js'

const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const ports=rows.filter(r=>r[0]==='D'&&r[8]==='shell.Lights.glass')
const rx=[697,730,760,798.5,846,881,915,952.5]
for(const side of ['port','starboard']){
 const pairs=ports.filter(r=>r[1]===side&&+r[2]>=59.2&&+r[2]<=107.55)
 const lower=pairs.filter(r=>r[7]>.48).sort((a,b)=>b[2]-a[2])
 assert.equal(lower.length,30)
 for(const r of lower){
   const match=pairs.filter(p=>Math.abs(p[2]-r[2])<.06&&[.71,.72].some(h=>Math.abs(p[4]-r[4]-h)<.002))
   assert.equal(match.length,1,r[2])
 }
 const reception=lower.slice(22)
 for(const [feet,target] of [[112,108.096],[114,108.847]]){
   const fit=rx.reduce((v,x,i)=>v+Number(reception[i][2])+(x-34)*feet*.3048/640,0)/rx.length
   assert(Math.abs(fit-target-(side==='port'?0:.025))<.001)
 }
}
function margins(end){
 return [-195,-112,0,56,101,155,225,313].map(ft=>{
   const s=end+ft*.3048
   return Math.min(...ports.map(p=>Math.abs(s-p[2])-p[7]/2))
 })
}
assert(margins(q.passenger.dining[1])[2]<0)
assert(margins(108.743)[5]<0&&margins(108.743)[7]<0)
assert(Math.min(...margins(108.32))>.17)
console.log('60 paired light stations and three D Deck trial registrations compared')

const details=[]
for(const n of [4,6]){
 const b=readFileSync('dist/form/room-amidships-'+n+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!m.userData.name?.includes('.Sideboard258.'))return
   m.material.side=DoubleSide
   details.push(m)
 })
}
let count=0
for(const side of [-1,1])for(const s of [76.7,101.9]){
 const x=side*3.36,z=floor(x,-s,'d')
 assert(clear(side*5.85,-s,'d'))
 function probe(m,u,h,y){
   const ray=new Raycaster(new Vector3(x+side*(y+.005),z+h,s+u),new Vector3(-side,0,0),0,.01)
   assert(ray.intersectObjects(details.filter(o=>o.userData.name.endsWith('.'+m)),false).length,[s,x,m,u,h,y])
   count++
 }
 for(const u of [-.6,0,.6]){
   probe('deck',u,.38,.295)
   probe('buff',u+.04,.745,.286)
 }
 for(const hand of [-1,1]){
   probe('chalk',hand*.36,1.365,-.1715)
   for(let i=-2;i<=2;i++)probe('chalk',hand*.79+i*.017,1.42,-.131)
   probe('chalk',hand*.79,1.81,-.075)
 }
 probe('chalk',0,1.91,-.13)
 for(const [r,y] of [[.738,-.158],[.815,-.146]])for(const i of [4,8,12,16,20]){
   const t=Math.PI*i/24
   probe('chalk',r*Math.cos(t),1.84+r*Math.sin(t),y)
 }
}
console.log(count,'saloon tablet, fluting, hub, arch and drawer collar probes')
