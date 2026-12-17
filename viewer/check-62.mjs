import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,clear,floor} from './walk.js'
const names=[]
for(const part of ['shell','bow','stern','well','fine-bridge','fine-amidships','fine-after']){
 const b=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 names.push(...scene.children.map(o=>o.userData.name))
 function bounds(name){
   const o=scene.children.find(o=>o.userData.name===part+'.'+name)
   assert(o,name)
   return new Box3().setFromObject(o,true)
 }
 if(part==='shell'){
   const mast=bounds('Wireless.deck'),p=mast.getCenter(new Vector3())
   assert(p.x> -3.04&&p.x<-.99&&p.z>45.98&&p.z<48)
   assert(Math.abs(mast.min.y-floor(p.x,-p.z,'T')-2.975)<.005)
   assert(Math.abs(mast.max.y-mast.min.y-1.539)<.002)
   const wire=bounds('Aerial.deck')
   assert(Math.abs(wire.max.z-q.aerial[0]-1.524)<.08&&wire.min.z<10)
   const reel=bounds('HawserReel.port')
   assert(Math.abs(reel.getCenter(new Vector3()).z-q.hawser62[0])<.005)
   assert(!clear(0,-q.hawser62[0],'L')&&clear(1.42,-q.hawser62[0],'L'))
 }
 if(part==='bow')assert(bounds('HawseLiner.iron').max.z> -33.12)
 if(part==='well'||part==='stern'){
   const span=bounds('Ratlines.iron')
   assert(span.min.x< -11&&span.max.x>11&&span.max.y>20)
 }
}
assert.equal(names.filter(n=>n.includes('.Detail.Whistle.')&&n.endsWith('.iron')).length,4)
assert.equal(names.filter(n=>n.includes('.Detail.Tackle.')&&n.endsWith('.port')).length,32)
console.log('Wireless roof position, spreaders, reel aisle, liner, ratlines, four whistle groups and 32 tackles passed')
