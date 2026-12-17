import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'
const meshes=[]
for(const region of ['bridge','amidships']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('84.'))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
function sample(part,x,s,h,eps=.024){
 assert(meshes.some(([name,u,v,y])=>name.includes(part)&&Math.hypot(u-x,v-s,y-h)<eps),
        'missing '+[part,x,s,h])
}
assert.equal(nav.drops80.length,12)
assert.equal(nav.stoke76.length,12)
for(const [n,x,s,t] of nav.stoke76){
 const [,u,v,h]=nav.drops80.find(([k,X])=>k===n&&X*x>0)
 const side=Math.sign(s-t)
 const a=x+side*.49,b=u+side*.49
 sample('Drive84.iron',a,s-side*.26,5.63)
 sample('Drive84.iron',b,v,6.48)
 sample('Drive84.iron',b,v,h-q.levels.ER)
 sample('Drive84.buff',a,s-side*.26,1.545,.06)
 if(n!==3)continue
 const floor=h-q.levels.ER
 sample('Controller84.iron',b,v,floor)
 for(const H of [.974,1.218])sample('Controller84.buff',b-.362,v+.141,floor+H,.037)
 sample('Controller84.deck',b-.105,v+.295,floor+1.24)
 assert(!clear(b-.105,-v,'m'))
 const pos={x:b-.105,y:-77.66,level:'m'}
 for(let i=0;i<12;i++)move(pos,0,.04)
 assert(Math.abs(pos.y+77.18)<.001)
 for(let i=0;i<12;i++)move(pos,0,-.04)
 assert(Math.abs(pos.y+77.66)<.001)
}
console.log('12 crank extensions, two controller shafts, four plug seats and both approach walks passed')
