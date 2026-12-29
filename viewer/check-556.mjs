// Cross-register the hatch front and check for existing platform geometry.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const bounds=new Box3(new Vector3(-5,-17,6),new Vector3(9,-11,22))
const objects=[]
for(const stem of ['shell','well','fine-well','bridge','fine-bridge']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   objects.push(o)
 })
}
function ray(x,s){
 const caster=new Raycaster(new Vector3(x,-11,s),new Vector3(0,-1,0),0,6)
 return caster.intersectObjects(objects,false).map(r=>[r.object.userData.name,r.point.y])
}
const a=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const q=JSON.parse(readFileSync('exterior/controls.json'))
const {C,D}=a.bulkheads
const [,,,end,,,front,back,x,r]=q.cargo37[2]
assert.equal(x,0)
assert(Math.abs((D-C)-51*.3048)<.0001)
assert.equal(a.links[122].width,2*r)
const near=(x,y)=>assert(Math.abs(x-y)<.01,[x,y])
for(const [start,stop,u,v,fore,aft] of [[625,30,519,384,9.40,12.93],[814,217,710,565,9.34,13.12],[1108,482,992,846,9.51,13.14]]){
 const fit=p=>C+(start-p)*(D-C)/(start-stop)
 near(fit(u),fore)
 near(fit(v),aft)
}
near(112*(D-C)/595,2.93)
near((1118-908)*(D-C)/626,5.215)
near(C-(1118-908)*(D-C)/626,1.417)
near(q.hatchStations[2],9.30)
near(front,9.40)
near(back-front,12*.3048)
near((back+front)/2-q.hatchStations[2],1.9288)
let count=0
for(const [l,n,s,m] of [[.001,61,6.70,52],[-3,121,9.401,72]]){
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const X=l+i*.05,S=s+j*.05
   for(const [name,y] of ray(X,S)){
     const lid=S>front&&S<back&&Math.abs(X)<r&&y<=q.levels.Mail+q.cover594[0]+.00001&&
       ['shell.Hold3.deck','well.Hold3.iron'].includes(name)
     const enclosure=S>=6.72&&S<front&&X>=0&&X<r&&
       /^(shell[.]Specie612[.](deck|chalk)|well[.]Specie(Rack)?612[.](deck|iron))$/.test(name)
     assert(enclosure||lid||y< -16.37||y> -14.20,[X,S,name,y])
   }
   count++
 }
}
assert.equal(a.links[291].kind,'proposed door')
assert.deepEqual(a.links[291].spaces,['Orlop005','Orlop006'])
assert.deepEqual(a.links[291].points,[['Orlop',front,1.78]])
const scale=(D-C)/595
near((293.5-242)*scale,1.35)
near((326.5-242)*scale,2.21)
near(33*scale,a.links[291].width)
near((310-242)*scale,a.links[291].points[0][2])
assert(a.links[291].spaces.includes('Orlop006'))
console.log('556 · No. 3 and specie room floor band probes',count)
const room=n=>a.spaces.find(o=>o.id==='Orlop00'+n)
assert.deepEqual(room(6).box,[C,front,0,r])
assert(room(6).strip.every(row=>row[2]===r))
assert.deepEqual(room(7).returnBox,[C,front,r,4.02])
for(const [s,l] of room(7).strip)assert.equal(l,s<=front?r:4.02)
assert.equal(room(5).box[0],front)
