import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav,q,clear,shortcuts,views} from './walk.js'

const meshes=new Map()
for(const region of ['shell','after']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
function hits(name,x,s,h,dx,ds,length,level='A'){
 const mesh=meshes.get(name)
 assert(mesh,name)
 const ray=new Raycaster(new Vector3(x,floor(x,-s,level)+h,s),new Vector3(dx,0,ds),0,length)
 return ray.intersectObject(mesh)
}
const p=q.passenger
const gates=[...nav.restaurantService,...nav.passenger.filter(([level,s])=>level==='B'&&s>=136.2&&s<154.6)]
assert.equal(gates.length,7)
for(const [l,s,x,w,label,axis] of gates){
 const dx=+(axis==='x'),ds=1-dx
 for(const k of [-1,0,1]){
  const u=x+ds*k*(w/2-.36),v=s+dx*k*(w/2-.36)
  assert(clear(u,-v,l),label)
  for(const h of [.24,1.16,1.65,2.01])
   for(const name of meshes.keys()){
    if(!/^(shell\.(chalk|deck)|after\.(Cafe|DiningPier|Kitchen|Restaurant|PassengerPanels))/.test(name))continue
    assert(!hits(name,u-.34*dx,v-.34*ds,h,dx,ds,.68,l).length,label+' '+name)
   }
 }
}
for(const offset of [-5.14,-3.81,-2.48,2.48,3.72,4.96]){
 const s=p.cafeDoor+offset,x=p.restaurant[3]-.33
 assert(hits('shell.chalk',x,s,.52,1,0,.66,'B').length)
 for(const h of [1.16,1.65])assert(!hits('shell.chalk',x,s,h,1,0,.66,'B').length)
 assert(!clear(x+.33,-s,'B'))
}
for(const id of [6,7,8,11,12,13]){
 const [,x,y,,,l]=views[shortcuts.indexOf('R'+id)]
 assert.equal(l,'B')
 assert(clear(x,y,l))
}
for(const key of ['KitchenRange','KitchenPrep','KitchenSink','KitchenDresser','CafeTrellis','DiningPier','RestaurantSideboard','PantryPipes','RestaurantService','CafeSlider'])
 assert([...meshes.keys()].some(k=>k.startsWith('after.'+key+'.')),key)
console.log('Seven B thresholds, six screen sightlines, six starts and ten fitting families passed')
