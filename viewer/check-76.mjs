import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'
const meshes=[]
for(const region of ['bridge','amidships']){
 const b=readFileSync('dist/form/'+region+'-deck-hold.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('76.'))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
assert.equal(nav.stoke76.length,12)
for(const [n,a,b,mid,length,xs] of nav.boilerBanks){
 const outlets=nav.stoke76.filter(r=>r[0]===n)
 assert.deepEqual(outlets.map(r=>r[1]),[-4.83,4.83])
 for(const [,x,s,t] of outlets){
   assert(!clear(x,-(s+Math.sign(t-s)*.32),'ER'))
   assert(clear(x,-t,'ER'))
   assert(meshes.some(([name,u,v,h])=>name.includes('AirOutlet76.chalk')&&Math.abs(u-x)<.36&&Math.abs(v-s)<.55&&h<1.4))
   const pos={x:x-.74,y:-t,level:'ER'}
   for(const sign of [1,-1])for(let i=0;i<37;i++)move(pos,.04*sign,0)
   assert(Math.abs(pos.x-x+.74)<.001)
 }
 for(const x of xs)assert(meshes.some(([name,u,v,h])=>name.includes('SteamRange76.iron')&&Math.abs(u-x)<.15&&Math.abs(v-mid+length/2+.38)<.16&&Math.abs(h-4.08)<.01))
}
for(const x of [-1.38,1.38])assert(meshes.some(([name,u,v,h])=>name.includes('EmergencyStop76.buff')&&Math.abs(x-u)<.05&&Math.abs(v-119.4572)<.05&&h>5.17))
console.log('12 ventilation stations, 29 branch flanges and both stop stems passed')
