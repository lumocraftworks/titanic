import assert from 'node:assert/strict'
import {nav,floor,views,zone,clear,walk,travelSpeed,ladder} from './walk.js'
import {Box3,Raycaster,DoubleSide,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const meshes=[]
const bounds=new Box3(new Vector3(-2,-12,-29),new Vector3(2,-1,-26))
for(const n of ['shell','bow','fine-bow']){
 const path='dist/form/'+n+'.glb'
 const b=readFileSync(path)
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
const ray=(x,s,z,dir,limit)=>new Raycaster(new Vector3(x,z,s),new Vector3(...dir),0,limit).intersectObjects(meshes,false)

for(const [n,x,y,,,l] of views)if(n!=='Whole ship')assert(clear(x,y,l),n)
for(const [name,k,h,x,s,u] of nav.lifts52){
 const low={x,y:-s,level:k},high={x:u,y:-s,level:h}
 assert(clear(x,-s,k)&&!clear(x,-s,h))
 assert.deepEqual(ladder(low),high)
 assert.deepEqual(ladder(high),low)
 for(const speed of [1,3,6])assert.deepEqual(walk({...high},1,0,Math.sign(x-u)*Math.PI/2,.2,speed),low)
}
for(const line of nav.paths52.slice(1,3))for(const speed of [1,3,6])for(const path of [line,[...line].reverse()]){
 const p={x:path[0][0],y:-path[0][1],level:path[0][2]}
 for(const [x,s,k] of path.slice(1)){
   const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(30*t)
   for(let i=0;i<n;i++)if(walk(p,1,0,Math.atan2(dx,dy),t/n,speed))throw Error(JSON.stringify({p,x,s,k}))
   assert(Math.hypot(p.x-x,p.y+s)<.001)
 }
}

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.deepEqual(atlas.links[205].points,[['D',-27.58,-1.22,'U'],['C',-27.58,-.21,'L']])
assert.deepEqual(atlas.links[206].points,[['E',-27.58,1.22,'E'],['D',-27.58,.21,'U']])
assert.equal(atlas.links[1534].kind,'review')
const s=-27.58
assert.equal(zone(-.21,-s,'L'),'C Deck · Forepeak stores')
let supports=0,openings=0,rungs=0
for(let i=0;i<=24;i++)for(let j=0;j<=8;j++){
 const x=-1.4+i*.08,t=s+(j-4)*.09,z=floor(x,-t,'U')
 const hit=ray(x,t,z+.05,[0,-1,0],.08)[0]
 assert(hit&&Math.abs(hit.point.y-z)<.003,[x,t,z,hit?.point.y])
 assert(!ray(x,t,z+.06,[0,1,0],1.82).length,[x,t])
 supports++
}
for(const [lo,hi,x] of [['U','L',-1.22],['E','U',1.22]]){
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const t=s+j*.08,a=x+i*.08,z=floor(a,-t,hi)
   assert(!ray(a,t,z+.04,[0,-1,0],.24).length,[hi,a,t])
   openings++
 }
 const back=x+Math.sign(x)*.36,z=floor(back,-s,lo)
 assert(Math.abs(floor(back,-s,hi)-z-2.7432)<1e-6)
 for(let j=1;j<=10;j++){
   const hit=ray(back,s,z+j*.27432+.02,[0,-1,0],.04)[0]
   assert(hit&&hit.object.userData.name==='shell.iron',[lo,j,hit?.object.userData.name])
   rungs++
 }
}
// The next flight still descends on the port side. A cut centred on
// the incoming ladder would accidentally close the F to E ascent.
for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){
 const x=-1.22+i*.08,t=-27.12+j*.08,z=floor(x,-t,'E')
 assert.equal(ray(x,t,z+.04,[0,-1,0],.24).length,0)
 openings++
}
assert(/^D001,D,Main route group,/m.test(readFileSync('docs/spaces/access35.csv','utf8')))
console.log(supports,'landing sections,',openings,'aperture rays,',rungs,'rungs, 12 walks between ladders')
