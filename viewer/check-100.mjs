import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'
import {deckPieces} from './sections.js'
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const meshes=[]
for(const region of ['bridge','amidships','after'])for(const file of deckPieces(decks,region,q.levels.ER+1.65)){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!/(100|BoilerFeed64|Order96)\./.test(o.userData.name))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
const near=(x,y,t=.002)=>Math.abs(x-y)<t
const plant=nav.aux49.filter(([name])=>['MainFeed','Hotwell'].includes(name))
assert.equal(plant.length,12)
for(const [name,x,s] of plant){
 const inward=-Math.sign(x)
 const h=name==='MainFeed'?1.805:1.675
 assert(meshes.some(([n,u,v,z])=>n.includes('Chest100.buff')&&near(u,x+inward*.381,.02)&&near(Math.hypot(v-s,z-h),.115,.02)),name+' valve rim')
 if(name==='MainFeed')for(const hand of [-1,1])
   assert(meshes.some(([n,u,v,z])=>n.includes('Chest100.buff')&&near(u,x+inward*.392)&&near(v,s+hand*.156,.02)&&near(z,.462,.02)),'chest bolts')
 assert(meshes.some(([n,u,v,z])=>n.includes('SteamPair100.iron')&&near(v,s+.209)&&near(Math.hypot(u-x-inward*.287,z-h-.465),.047)))
 const pos={x:-inward*11.32,y:-s,level:'ER'}
 // 595 includes the projecting feed handwheel in the collision volume.
 const approach=name==='MainFeed'?11.43:11.45
 if(name==='MainFeed')assert(!clear(-inward*11.45,-s,'ER'))
 const dx=(-inward*approach-pos.x)/40
 assert(clear(pos.x,pos.y,pos.level))
 for(const dir of [1,-1]){
   for(let j=0;j<40;j++)move(pos,dir*dx,0)
   assert(near(pos.x,dir>0?-inward*approach:-inward*11.32))
 }
}
// Study 581 moves this sample onto the forward flight. The floor
// remains traversable in the neighbouring machinery aisle.
const flight=nav.stairs.findIndex(([name])=>name==='Engine gallery')
assert(flight>=0&&clear(-1.18,-127.27,flight))
assert(!clear(-1.18,-127.27,'ER')&&clear(.45,-127.27,'ER'))
assert(!clear(-12.68,-124.30,'ER'))
const s=q.plant.turbine
for(const hand of [-1,1])for(const side of [-1,1]){
 const steam=meshes.filter(([name])=>name.includes('Eduction100.port'))
 for(const i of [-1,1])for(const j of [-1,1])
   assert(steam.some(([,x,v,h])=>near(x,hand*4.44)&&near(v,s+side*1.67+i*.768)&&near(h+q.levels.ER-q.keel,9.66+j*.61)),'rectangular exhaust')
 assert(steam.some(([,x,v,h])=>near(v,s+side*3.859)&&near(Math.hypot(x-hand*7.31,h-4.3),.476)),'water box collar')
}
const orderTop=Math.max(...meshes.filter(([n])=>n.includes('Order96')).map(row=>row[3]))
assert(near(orderTop,3.653,.004))
for(const [,a,b,mid] of nav.boilerBanks){
 const feed=meshes.filter(([n,,s])=>n.includes('BoilerFeed64')&&s>a&&s<b)
 assert(feed.length&&feed.every(([,,,h])=>h>orderTop+.065),'clear receiver at '+mid)
}
console.log('12 controls and return walks, 8 bolted chests, 4 exhaust sections, 4 collars and 6 bank clearances passed')
