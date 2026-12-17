import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map()
for(const zone of ['bridge','amidships','after','stern']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.match(/\.(Rack|SternBerth)181\./))return
   o.material.side=DoubleSide
   parts.set(o.userData.name,o)
 })
}

import {inspectBank} from './bank116.mjs'
await inspectBank('E',[305,306,307,308,309,310,311],['bridge','amidships','after','stern'])
assert.equal(nav.services181.length,7)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const [i,[k,x,s,w,h,name]] of nav.services181.entries()){
   const [level,a,b,l,r,label]=nav.lowerRooms[304+i]
   assert.equal(level,k)
   const tier=i===6
   assert.equal(name,tier?'SternBerth':'Rack')
   assert(x-w/2>l+.04&&x+w/2<r-.04&&s-h/2>a+.04&&s+h/2<b-.04)
   assert(!clear(x,-s,k))
   const key=(s<65?'bridge.':s<128?'amidships.':s<184?'after.':'stern.')+name+'181.'
   for(const u of [-1,1])for(const v of [-1,1]){
     const X=x+u*(tier?.288:(w-.06)/2),S=s+v*(tier?.944:.155)
     const z=floor(X,-S,k)
     const hit=new Raycaster(new Vector3(X+(tier?.026:.033),z+.1,S),new Vector3(0,-1,0),0,.15).intersectObject(parts.get(key+'iron'),false)[0]
     assert(hit&&Math.abs(hit.point.y-z-(tier?.024:.039))<.003,[i,X,S,z,hit?.point.y])
   }
   const door=sys.leaves.find(d=>d.level===k&&d.label===label)
   assert(door&&!clear(door.x,-door.s,k),label)
   assert(sys.set(door,true))
   sys.advance(1)
   assert(clear(door.x,-door.s,k)&&clear(x,-door.s,k),label)
   sys.set(door,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('Six service racks and one stern tier, 28 feet and seven thresholds passed')
