// Keep the emergency generators separate from the main station and the restaurant spiral.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,ladder,clear} from './walk.js'
import {cars218,near218} from './lift218.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const find=id=>atlas.links.find(o=>o.id===id)
const aux=nav.aux372
assert.deepEqual(aux.flat,atlas.spaces.find(o=>o.id==='D037').auxFlat372)
assert.deepEqual(aux.bores,[.2286,.3048])
assert.equal(aux.stroke,.127)
assert.equal(aux.sets.length,2)
assert(aux.sets[1][0]-aux.sets[0][0]>2.9)
assert.deepEqual(atlas.spaces.find(o=>o.id==='D037').access,['X395'])
assert.equal(find('X395').name,'Restaurant spiral stair')
const hits=[]
const extent=new Box3(new Vector3(-3.2,-12,141),new Vector3(3.2,-3,217))
for(const part of ['shell','after','fine-after','after-deck-cabins','after-deck-main','stern','fine-stern']){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!extent.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   hits.push(m)
 })
}
function up(x,s,a,b){
 return new Raycaster(new Vector3(x,a,s),new Vector3(0,1,0),0,b-a)
    .intersectObjects(hits,false).map(r=>[r.object.userData.name||r.object.name,r.point.y])
}
const {z}=aux
assert(Math.abs(z-floor(0,-(aux.flat[0]+aux.flat[1])/2,'d'))<.001)
assert(Math.abs((z-q.water)-21*.3048)<.060)
let count=0
for(let i=-30;i<=30;i++)for(let j=0;j<28;j++){
 const x=i*.1,s=144.16+.1*j
 const rays=up(x,s,z-.27,z+2.25)
 assert(rays.some(([k,h])=>k.includes('AuxFlat372.deck')&&Math.abs(h-z)<.001),[x,s,rays])
 assert(rays.every(([k])=>/Aux(Flat|Set)372/.test(k)),[x,s,rays])
 count++
}
for(const [x,s] of aux.sets){
 for(const off of [.18,.75])assert(up(x+off,s,z,z+1.55).some(([k,h])=>k.includes('AuxSet372.port')&&Math.abs(h-z-1.51)<.001))
 assert(up(x-.70,s,z,z+1.55).some(([k])=>k.includes('AuxSet372.iron')))
 assert(!clear(x,-s,'d'))
}
// The projected ladder hits the turbine cap. A stair through this slab needs separate study.
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
 const x=i*.1,s=143.4+j*.1
 assert(up(x,s,-11,z).some(([k])=>k.includes('PlantFrames.chalk')))
}
// Through the peak the C to E run crosses D without a D landing.
const [,lo,hi,x,s,u]=nav.lifts52.find(r=>r[0]==='Afterpeak E')
assert.equal(hi,'C')
assert.equal(lo,'N')
assert.deepEqual(ladder({level:lo,x,y:-s}),{level:hi,x:u,y:-s})
const a=floor(x,-s,lo),b=floor(x,-s,hi)
assert(Math.abs(floor(x,-s,'V')-a-2.7432)<.001)
assert(Math.abs(b-floor(x,-s,'V')-2.8956)<.001)
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 assert(!clear(x+i/10,-s-j/10,'V'))
 assert.deepEqual(up(x+i/10,s+j/10,a+.12,b+.06),[])
}
for(const id of ['X202','X203','X1066'])assert.equal(find(id).kind,'review')
for(const id of [130,131,134,135,138,139,143,144]){
 const [,S,X]=find('X'+id).points.find(r=>r[0]==='D')
 const car=cars218.find(c=>c.x===X&&c.s===S)
 assert(car)
 assert.equal(near218({level:id>=143?'j':'d',x:X,y:-S+(id>=143?-1.13:.71)}),car)
}
for(const [old,entry] of [[813,1630],[814,1642],[820,1701],[821,1708],[1056,1647],[1086,1680]]){
 const prev=find('X'+old),gate=find('X'+entry)
 assert.equal(prev.kind,'review')
 assert.equal(gate.kind,'door')
 assert(gate.spaces.some(k=>prev.spaces.includes(k)))
 const [,s,x]=gate.points[0]
 const leaf=nav.leaves.filter(d=>Math.hypot(d.s-s,d.x-x)<.001&&d.label===gate.name)
 assert.equal(leaf.length,1,gate.id)
 if([820,821].includes(old))assert(prev.name.includes(gate.id))
}
for(const x of [-5.1,0,5.1])assert.equal(clear(x,-209.32,'V'),x!==0)
const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','))
const survey=rows('markers35').filter(r=>r[2]==='D'&&r[5]==='no')
const reviewed=rows('d372')
assert.equal(reviewed.length,33)
assert.deepEqual(reviewed.map(r=>r.slice(0,2).join('/')).sort(),survey.map(r=>r.slice(0,2).join('/')).sort())
console.log('Emergency sets and',count,'flat sections, 49 blocked turbine rays, 25 peak rays, 8 lift points and 6 revised entries')
