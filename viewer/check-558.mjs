// E Deck starboard. Recheck the stepped shell, full service recess and
// the individual doors. The room schedule is a reading of Plate IV.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,nav,useDoorCollision,clear,travelSpeed,walk} from './walk.js'
import {doorSystem} from './doors.js'

const expected=[['A1',160,2],['A4',161,4],['B4',162,4],['B2',163,2],['C3',164,4],['C1',165,4],
 ['A2',366,2],['A3',367,4],['B1',368,2],['B3',369,4],['C2',370,4]]
assert.deepEqual(nav.bays558,expected)
assert.equal(nav.frames558.length,18)
assert.equal(nav.stands558.length,6)
// An append in routes.json can still reorder the separate assembly audit.
const audit=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').slice(1)
const row=n=>audit.find(line=>line.startsWith(n+',')).split(',')
assert.deepEqual([1628,1629,1630].map(i=>row(i)[6]),['X176','X179','X177'])
for(const [key,id] of expected){
 const n=id<366?920+id-160:1631+id-366
 const leaf=nav.leaves.find(d=>d.bay558===key)
 assert.deepEqual(row(n).slice(1,5),['LowerLeaf',leaf.label,leaf.x.toFixed(3),leaf.s.toFixed(3)])
}
assert.equal(row(920)[6],'X864')
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
scene.updateMatrixWorld(true)
const loft=[],deck=[],walls=[]
let glass
scene.traverse(o=>{
 if(!o.isMesh)return
 if(o.parent?.userData.name==='Hull | station loft')loft.push(o)
 else if(o.userData.name==='shell.Lights.glass')glass=o
 else if(o.userData.name==='shell.deck')deck.push(o)
 else if(o.userData.name==='shell.chalk')walls.push(o)
 else return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
})
assert(loft.length&&glass&&deck.length&&walls.length)
let margin=Infinity,n=0,paces=0,probes=0
for(const [a,b,x] of [[165.80,169.49,12.94],[169.49,170.55,12.94],[170.55,174.60,12.77],[178.01,181.35,11.98],[181.35,182.30,11.87]]){
 for(let i=0;i<=200;i++){
  const s=a-.037+(b-a+.074)*i/200
  for(const h of [-.085,.01,.50,1,1.5,2.38,2.43]){
   const ray=new Raycaster(new Vector3(0,floor(x+.051,-s,'E')+h,s),new Vector3(1,0,0),0,15)
   ray.firstHitOnly=true
   const beyond=(ray.intersectObjects(loft,false)[0]?.distance||ray.intersectObject(glass,false)[0]?.distance-.032)-(x+.051)
   assert(beyond>.2,[a,b,x,s,h,beyond])
   margin=Math.min(margin,beyond)
   n++
  }
 }
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const [key,id,count] of expected){
  const [,a,b,l,r]=nav.lowerRooms[id-1]
  const matches=nav.frames558.filter(([k])=>k===key)
  assert.equal(matches.length*2,count)
  const door=sys.leaves.find(d=>d.bay558===key)
  assert(door&&door.level==='E'&&door.family==='LowerLeaf')
  const path=nav.lowerPaths.find(row=>{
   const [x,s,k]=row.at(-1)
   return k==='E'&&x>l&&x<r&&s>a&&s<b
  })
  assert(path,key)
  assert.deepEqual(path[0],[3.74,181.42,'E'])
  assert(!clear(door.x,-door.s,'E')&&sys.set(door,true))
  const slide=sys.leaves.find(d=>d.gate553)
  assert(sys.set(slide,true))
  sys.advance(1)
  for(const rev of [true,false])for(const speed of [1,3,6]){
   const [[u,t],...rest]=rev?[...path].reverse():path
   const p={level:'E',x:u,y:-t}
   assert(clear(u,-t,'E'))
   for(const [x,s] of rest){
    const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
    for(let j=0;j<steps;j++){
     walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     if(speed!==1||!rev)continue
     const z=floor(p.x,p.y,'E')
     const eye=new Vector3(p.x,z+.09,-p.y)
     const ray=new Raycaster(eye,new Vector3(0,-1,0),0,.12)
     assert(ray.intersectObjects(deck,false).length,[id,p.x,-p.y])
     ray.ray.direction.set(0,1,0)
     ray.far=1.73
     assert(!ray.intersectObjects(walls,false).length,[id,p.x,-p.y])
     probes++
    }
    assert(p.level==='E'&&Math.hypot(x-p.x,s+p.y)<.001&&clear(p.x,p.y,'E'),[key,x,s])
   }
   paces++
  }
  sys.set(door,false)
  sys.advance(1)
 }
 for(const s of [175.92,176.89,177.86])for(const x of [6.14,7.49,8.84])assert(!clear(x,-s,'E'))
}finally{useDoorCollision(null)}
assert.equal(paces,66)
console.log('Plate IV trial, eleven E rooms and 36 places',{n,margin,paces,probes})
