import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {Group,Vector3,Raycaster} from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export async function checkLink(study,id,rooms,cabins,centre,station,route,hinge=-1){
 const gate=atlas.links.find(g=>g.id===id)
 const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
 const leaf=system.leaves.find(d=>d.study===study&&d.label===gate.name)
 assert.deepEqual(gate.spaces,rooms)
 assert.equal(leaf.label,gate.name)
 assert.equal(leaf.ux,hinge)
 assert.equal(gate.width,.76)
 assert.equal(leaf.turn,-hinge)
 assert(Math.abs(leaf.x-centre)<.025)
 assert(Math.abs(leaf.s-station)<.0001)
 useDoorCollision(system.blocks)
 let walks=0
 for(const speed of [1,3,6])for(const line of [route,route.toReversed()]){
  const [[x,t,level],...steps]=line,pos={x,y:-t,level}
  assert(!clear(leaf.x,-leaf.s,'C'))
  assert(system.set(leaf,true))
  system.advance(1)
  for(let j=0;steps.length&&j<1500;j++){
    const move=stepRoute(pos,steps,j%2?.016:.08,speed,system)
    assert(!move.blocked,JSON.stringify({pos,next:steps[0],speed}))
  }
  assert.equal(steps.length,0)
  assert(leaf.open)
  assert(system.leaves.every(d=>d===leaf||!d.open))
  assert(!system.set(leaf,false,{x:leaf.x,y:leaf.z+1.15,z:leaf.s}))
  assert(system.set(leaf,false))
  system.advance(1)
  walks++
 }
 useDoorCollision(null)
 console.log(walks,leaf.label,'walks with both corridor doors closed')

 // The hinges differ but all three doors swing aft. Check the actual
 // exported panel, handles and trim against the nearest furniture footprints.
 const group=new Group()
 for(const section of ['amidships','after']){
  const file=readFileSync('dist/form/'+section+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(m=>{
   if(m.isMesh&&m.userData.name?.includes('.RoomLeaf.'))
    system.bind(group,m.userData.name,m.geometry.clone().applyMatrix4(m.matrixWorld),m.material)
  })
 }
 const spans=group.userData.doors.flatMap(({ranges,p})=>ranges.filter(r=>r.leaf===leaf).map(r=>({...r,p})))
 assert(spans.length>=3)
 const fittings=nav.fit28.filter(([name])=>cabins.includes(name))
 let min=Infinity
 for(let i=0;i<=180;i++){
  leaf.angle=leaf.turn*i*Math.PI/360
  // Reconstruct the swing from the closed geometry rather than sampling
  // the eased animation at arbitrary frame times.
  const c=Math.cos(leaf.angle),r=Math.sin(leaf.angle)
  for(const {start,end,p} of spans)for(let j=start;j<end;j+=3){
   const u=p[j]-leaf.hx,v=p[j+2]-leaf.hs
   const x=leaf.hx+c*u+r*v,s=leaf.hs+c*v-r*u
   for(const [,,a,b,w,h] of fittings){
    const gap=Math.max(Math.abs(a-x)-w/2,Math.abs(b-s)-h/2)
    min=Math.min(min,gap)
   }
  }
 }
 assert(min>.06,min)
 leaf.angle=0
 for(const open of [false,true]){
  system.set(leaf,open)
  system.advance(1)
  system.sync(group)
  for(const side of [-1,1])for(const height of [1.15,1.65]){
   const z=leaf.s+side*.88,eye={x:leaf.x,y:leaf.z+height,z}
   assert.equal(system.target(eye,{x:0,z:-side},'C'),leaf)
   const ray=new Raycaster(new Vector3(eye.x,eye.y,z),new Vector3(0,0,-side),0,1.76)
   assert.equal(ray.intersectObjects(group.children,false).length===0,open)
  }
 }
 console.log(181,'C link swing samples, least furniture separation',min)
 return {system,group}
}
