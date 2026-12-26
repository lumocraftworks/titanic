import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear} from './walk.js'
import {deckPieces} from './sections.js'
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const meshes=[]
for(const region of ['bridge','amidships'])for(const file of deckPieces(decks,region,q.levels.ER+1.65)){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('92.'))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
const near=(a,b)=>Math.abs(a-b)<.001
let faces=0,fireboxes=0
for(const [n,,,mid,length,xs] of nav.boilerBanks){
 for(const sign of [1,-1]){
   const s=mid-sign*length/2
   const end=meshes.filter(([,u,v])=>Math.abs(v-s)<.24)
   if(n===1&&sign<0){
     assert.equal(end.length,0,'No firing fittings on the engine side of No. 1')
     continue
   }
   for(const x of xs){
     faces++
     const door=end.filter(([name,u])=>name.includes('Furnace92')&&Math.abs(u-x)<1.9)
     for(const k of [-1,0,1]){
       const u=x+k*1.27
       fireboxes++
       for(const hand of [1,-1]){
         assert(door.some(([name,X,v,h])=>name.includes('.iron')&&near(X,u+hand*.5715)&&near(v,s-sign*.153)&&near(h,.82)),'45-inch bore')
         assert(door.some(([name,X,v,h])=>name.includes('.buff')&&near(X,u+sign*.349)&&near(v,s-sign*.2375)&&near(h,.835+hand*.217)),'separate door pulls')
       }
       assert(end.some(([name,X,v,h])=>name.includes('Smokebox92.port')&&near(X,x+k*1.097+sign*.5315)&&near(v,s-sign*.187)&&near(h,3.035)),'tube access')
     }
   }
 }
}
assert.equal(faces,53)
assert.equal(fireboxes,159)
assert(clear(0,-43.5,'ER'))
console.log('53 firing ends, 159 furnace bores, 318 door pulls and 159 smokebox panels passed')
