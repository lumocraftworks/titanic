// Verify the two port flights independently of the suspect F bulkhead doors.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const meshes=[]
const bounds=new Box3(new Vector3(-6.6,-14,38),new Vector3(-4.3,-6,74))
for(const id of ['shell','bridge','fine-bridge','amidships','fine-amidships']){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function vertical(x,s,y,d,limit){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(0,d,0),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}
let walks=0,treads=0,guards=0
useDoorCollision((x,s,k)=>sys.blocks(x,s,k))
try{
 for(const [id,name,x,f,e,upper,lower] of [
  ['X192','Linen service',-5.36,41.86,39.14,38.3,42.45],
  ['X320','Galley staff',-5.58,70.36,72.92,73.55,69.7]]){
  const link=atlas.links.find(l=>l.id===id)
  assert.equal(link.kind,'flight')
  assert.deepEqual(link.points,[['F',f,x,'f'],['E',e,x,'E']])
  const i=nav.stairs.findIndex(row=>row[0]===name)
  assert.deepEqual(nav.stairs[i],[name,'f','E',x,f,e,.86])
  for(const dx of [-.12,0,.12])for(const speed of [1,3,6])for(const down of [true,false]){
    const p={x:x+dx,y:-(down?upper:lower),level:down?'E':'f'}
    const goal=down?lower:upper,delta=goal+p.y,t=Math.abs(delta)/travelSpeed(speed)
    assert(clear(p.x,p.y,p.level))
    const steps=Math.ceil(60*t)
    let onFlight=false
    for(let h=1;h<=steps;h++){
      const z=floor(p.x,p.y,p.level)
      walk(p,1,0,delta>0?Math.PI:0,t/steps,speed)
      onFlight||=p.level===i
      assert(Math.abs(z-floor(p.x,p.y,p.level))<=1.1*Math.abs(delta)/steps+.002)
      assert(Math.abs(p.y+(down?upper:lower)+delta*h/steps)<.002)
    }
    assert(onFlight&&p.level===(down?'f':'E'))
    walks++
  }
  const rise=floor(x,-e,'E')-floor(x,-e,'f'),n=Math.ceil(rise/q.maxRiser)
  for(let a=0;a<n;a++)for(const dx of [-.25,0,.25]){
    const s=f+(e-f)*(a+.5)/n
    const tread=floor(x+dx,-s,'f')+rise*(a+1)/n
    const hit=vertical(x+dx,s,tread+.07,-1,.09)
    assert(hit&&Math.abs(hit.point.y-tread)<.004,[name,a,dx,hit?.point.y,tread])
    const obstruction=vertical(x+dx,s,tread+.025,1,1.82)
    assert(!obstruction,[name,a,dx,obstruction?.object.userData.name])
    treads++
  }
  for(const offset of [-.48,.48])for(const fraction of [.16,.5,.84]){
    const s=f+(e-f)*fraction
    const hit=vertical(x+offset,s,floor(x+offset,-s,'E')+1.1,-1,.18)
    assert(hit,[id,offset,s])
    guards++
  }
 }
}finally{useDoorCollision(null)}
console.log(walks,'closed-door stair traversals,',treads,'tread and headroom pairs,',guards,'guard rails')
