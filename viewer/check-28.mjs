import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,shortcuts,views,walk} from './walk.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const doors=atlas.links.filter(o=>o.id==='X573'||['model · 14b · inferred','14b · inferred lobby threshold'].includes(o.grade))
assert.equal(doors.length,nav.roomDoors.length)
const failures=[]
for(const [level,s,x,width,label,axis] of nav.roomDoors){
 const gate=doors.find(o=>o.name===label&&o.points[0][1]===s&&o.points[0][2]===x)
 assert.equal(gate?.spaces.length,2,label)
 assert.equal(gate.width,width)
 const dx=+(axis==='x'),ds=1-dx
 for(const speed of [1,3,6])for(const dir of [-1,1]){
  const pos={x:x-dx*.37*dir,y:-s+ds*.37*dir,level}
  for(let i=0;i<8;i++)walk(pos,dir,0,dx?Math.PI/2:Math.PI,.0925/(1.4*speed),speed)
  if(Math.abs((pos.x-x)*dx-(pos.y+s)*ds-dir*.37)>.003)failures.push([label,s,x,dir])
 }
}
const objects=[]
for(const file of ['shell','bridge','fine-bridge','amidships','fine-amidships','after','fine-after']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh)return
  const box=new Box3().setFromObject(o)
  if(box.max.z<15||box.min.z>158||box.min.y>1||box.max.y< -5)return
  o.material.side=DoubleSide
  o.geometry.boundsTree??=new MeshBVH(o.geometry)
  o.raycast=acceleratedRaycast
  objects.push(o)
 })
}
assert.equal(nav.cabinLights.length,170)
const ray=new Raycaster()
for(const {s,z,width,height,hand,room} of nav.cabinLights){
 const inner=s<34.25?12.6:s<59.75?13.19:13.52
 ray.far=2
 for(const [u,v] of [[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34],[.55,0],[-.55,0],[0,.55],[0,-.55]]){
  ray.set(new Vector3(hand*(inner-.135),z+v*height,s+u*width),new Vector3(hand,0,0))
  const hits=ray.intersectObjects(objects,false)
  const through=Math.max(Math.abs(u),Math.abs(v))<.5
  const ok=through?hits.length&&hits.every(({object:o})=>o.userData.name==='shell.CabinReveal.pane'&&o.material.transparent):hits.some(({object:o})=>!o.material.transparent)
  if(!ok)failures.push([room,s,u,v,...hits.map(h=>h.object.userData.name)])
 }
}
console.log(failures.length,'exceptions',failures.slice(0,12))
assert.equal(failures.length,0)
console.log(doors.length,'paired thresholds both ways at 1, 3 and 6×, 850 sightlines and 680 edges passed')
assert.equal(new Set(shortcuts).size,views.length)
assert.equal(nav.pullman.length,28)
const fit=nav.fit28
for(const [name,a,b,l,r,kind] of nav.accommodation){
 if(['V','R'].includes(kind))continue
 const list=fit.filter(row=>row[0]===name)
 assert(list.length,name)
 for(const [i,[,style,x,s,w,h]] of list.entries()){
  // Studies 486 and 494 measure the actual lining at these wall faces.
  const press=style==='Press'&&/^(Port wardrobe (64|68|80)|Starboard wardrobe (57|61|67|73)) (fore|aft)$/.test(name)
  const left=press&&name.startsWith('Starboard')?.065:name==='C-38'&&style==='Bed'?.070:.080
  const right=press&&name.startsWith('Port')?.065:.080
  assert(x-w/2>=l+left-1e-9&&x+w/2<=r-right+1e-9&&s-h/2>=a+.08&&s+h/2<=b-.08,name)
  assert(!clear(x,-s,'C'),name+' '+style)
  for(const [,,u,v,W,H] of list.slice(i+1)){
   assert(Math.abs(x-u)>=(w+W)/2||Math.abs(s-v)>=(h+H)/2,name+' '+style)
  }
 }
}
console.log(fit.length,'fixture bounds passed')
