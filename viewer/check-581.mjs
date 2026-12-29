import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {guidance,nav,q,p,travelSpeed,clear,walk,floor,ladder,ladderTrip,escapeAt,views,shortcuts} from './walk.js'
const volume=new Box3(new Vector3(-14,-22,120),new Vector3(14,-8,141.25))
const mesh=[]
for(const id of assets){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
 })
}
const ray=(x,s,h,dx,ds,dz,length,group=mesh)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dz,ds),0,length).intersectObjects(group,false)
const name=r=>r.object.userData.name??r.object.parent?.userData.name
const boxes=mesh.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const affected=B=>boxes.filter(([box,tree,inv])=>box.intersectsBox(B)&&tree.intersectsBox(B,inv)).map(r=>r[3])
const bx=(l,r,a,b,lo,hi)=>new Box3(new Vector3(l,lo,a),new Vector3(r,hi,b))
const fix=v=>Number(v.toFixed(3))

const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const [id,[x,a,b,w]] of [['X1249',q.plant.stair],['X1867',q.plant.stairAft]]){
 const row=links.find(r=>r.id===id)
 assert.deepEqual(row.points,[['Hold',a,x,'ER'],['Hold',b,x,'EP']])
 assert.deepEqual(row.spaces,['Hold017'])
 assert.equal(row.width,w)
 for(let j=0;j<16;j++){
   const S=a+(j+.5)*(b-a)/16,Z=q.levels.ER+(j+1)*(q.levels.EP-q.levels.ER)/16
   const hit=ray(x,S,Z+.10,0,0,-1,.15)[0]
   assert(hit&&Math.abs(hit.point.y-Z)<.002&&name(hit)==='after.PlantPlatforms.port')
 }
 assert(!clear(x,-a-.87,'EP'))
}
let tested=0,min=9,walks=0
for (const [x,a,b,width] of [q.plant.stair,q.plant.stairAft]){
 for (const d of [-.16,0,.16])for(const sense of [-1,1]) for(const speed of [1,3,6])for(const freq of [20,30,60]){
  const X=x+d,lo=a-.48,hi=b+.48
  const pos={x:X,y:sense===1?-lo:-hi,level:sense===1?'ER':'EP'}
  const duration=(hi-lo)/travelSpeed(speed),frames=Math.ceil(duration*freq)
  for(let j=0;j<=frames;j++){
   assert(clear(pos.x,pos.y,pos.level),JSON.stringify(pos))
   const z=floor(X,pos.y,pos.level),s=-pos.y
   const touched=affected(bx(X-.21,X+.21,s-.21,s+.21,z+.59,z+1.84))
   assert.equal(touched.length,0,JSON.stringify([pos,z,touched]))
   const up=ray(X,s,z+.28,0,0,1,3)[0],down=ray(X,s,z+.28,0,0,-1,.33)[0]
   assert(down&&Math.abs(down.point.y-z)<.25,JSON.stringify([pos,z,down?.point]))
   if(up)min=Math.min(min,up.point.y-z)
   tested++
   if(j<frames)walk(pos,1,0,sense===1?Math.PI:0,duration/frames,speed)
  }
  assert(Math.abs(pos.y+(sense===1?hi:lo))<.001,JSON.stringify(pos))
  assert.equal(pos.level,sense===1?'EP':'ER')
  walks++
 }
}
console.log({tested,min,walks})
assert.equal(walks,108)
assert(min>2.18)

for(const [code,side] of [['EST','port'],['EST581','starboard']]){
 const [,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert.equal(level,'ER')
 assert(guidance({x,y,level}).includes('aft on the '+side+' stair'))
}
