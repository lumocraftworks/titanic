// Figure 51 shows end elevations. Compare the original meshes before streamed subdivision.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,clear} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const meshes=[]
for(const part of ['shell','after']){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!/^(shell\.deck|after\.(PlantFrames\.chalk|AuxSet372\.|AuxFlat372\.))/.test(m.userData.name||m.name))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
function up(x,s,a,b){
 return new Raycaster(new Vector3(x,a,s),new Vector3(0,1,0),0,b-a)
   .intersectObjects(meshes,false).map(r=>[r.object.userData.name||r.object.name,r.point.y])
}
const {sets,z}=nav.aux372
const mpp=28.04/968
let detail=0
function fit(x,s,h,id){
 const H=z+h
 assert(up(x,s,H-.005,H+.005).some(([n])=>n==='after.'+id),[x,s,h,id])
 detail++
}
for(const [i,[x,s]] of sets.entries()){
 const u=Math.sign(x)
 assert(Math.abs(x-([442,570][i]-506)*mpp)<.03)
 // Concentric bearing boss and end ring at the forward end of each machine.
 fit(x,s-1.17,.724,'AuxSet372.buff')
 fit(x,s-1.04,1.16,'AuxSet372.port')
 fit(x+u*.31,s+.18,1.782,'AuxSet372.port')
 for(const off of [.18,.75]){
   fit(x-u*.37,s+off,1.01,'AuxSet372.buff')
   fit(x,s+off,1.51,'AuxSet372.port')
 }
 for(const v of [-.446,.446])for(const off of [-.97,-.47,.03,.53,1.03])
   fit(x+v,s+off,.17,'AuxSet372.iron')
}
assert.equal(sets.length,2)
assert.equal(sets[0][1],sets[1][1])
const S=sets[0][1]
for(const [off,h,r] of [[.18,2.06,.041],[.75,2.31,.058]]){
 for(let i=-17;i<=17;i++)fit(i*.1,S+off,h-r,'AuxFlat372.iron')
 fit(2.86+r+.02,S+off,.055,'AuxFlat372.port')
}
// A 0.9 m trial along the centre between the sets must remain free of piping.
for(let i=-4;i<=4;i++)for(let j=-13;j<=13;j++)
 assert.equal(up(i*.1125,S+j*.1,z+.03,z+1.98).length,0)
const link=n=>atlas.links.find(l=>l.id==='X'+n)
const L=q.plant.limits[1]
const aperture565=(x,s)=>x> -1.46&&x< -.38&&s>142.76&&s<143.64
let grid=0
for(let i=-14;i<=14;i++)for(let j=0;j<14;j++){
 const t=141.25+j*.2
 assert(t>L&&t<nav.aux372.flat[0])
 const r=up(i*.2,t,-11,z)
 assert.equal(r.some(([id,h])=>id==='after.PlantFrames.chalk'&&Math.abs(h-q.keel-13.55)<.001),!aperture565(i*.2,t))
 grid++
}
// The two engine proposals share D. At the galley and engine proposals the
// uncut D floor slab blocks the suggested vertical transfers.
assert.deepEqual(link(183).points[1],link(184).points[0])
for(const id of [183,190]){
 const [,s,x]=link(id).points.find(([d])=>d==='D')
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const X=x+.1*i,T=s+.1*j,H=floor(X,-T,'d')
   assert(up(X,T,H-.15,H+.05).some(([name])=>name==='shell.deck'))
 }
}
let peak=0
for(const [k,s,x] of [link(202).points[1],link(1538).points[0]]){
 assert(['D','E'].includes(k))
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const X=x+.1*i,T=s+.1*j,H=floor(X,-T,'V')
   assert(!clear(X,-T,'V'))
   assert(!up(X,T,H-.15,H+.05).some(([name])=>name==='shell.deck'))
   peak++
 }
}
assert(!clear(0,-41.78,'d'))
assert.equal(atlas.spaces.find(o=>o.id==='D011').kind,'V')
for(const [a,b,gate] of [[815,817,352],[816,818,355]]){
 const pair=nav.leaves.filter(d=>d.gate55==='X'+gate)
 assert.equal(pair.length,2)
 assert.equal(pair[0].turn,-pair[1].turn)
 assert.deepEqual(link(gate).spaces,[link(a).spaces[0],link(b).spaces[0]])
 for(const id of [a,b]){
   const m=link(id)
   assert.equal(m.kind,'open edge')
   assert(Math.abs((pair[0].x+pair[1].x)/2-m.points[0][2])<.001)
   assert((id===a?1:-1)*(pair[0].s-m.points[0][1])>6.8)
 }
}
console.log(detail,'auxiliary detail probes, 243 central aisle sections,',grid,'turbine cap rays, 98 blocked service trials,',peak,'unsupported peak samples and four open casing divisions')
