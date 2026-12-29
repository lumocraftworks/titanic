import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import assert from 'node:assert/strict'
import {clear,floor,nav} from './walk.js'
const objects=[],bounds=new Box3(new Vector3(-5,-24,-18),new Vector3(5,4,8))
const regions=['shell','bow','fine-bow','well','fine-well']
for(const stem of regions){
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
const ray=(x,s,z,length)=>new Raycaster(new Vector3(x,z,s),new Vector3(0,Math.sign(length),0),0,Math.abs(length)).intersectObjects(objects,false)

// Test a possible end of a ladder at current visitor clearance. These are
// two independent patches of floor. Passing this test cannot create a link.
function free(x,s,k){
 if(!clear(x,-s,k))return false
 for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
   const h=floor(x+dx,-s-ds,k)
   if(!ray(x+dx,s+ds,h+.07,-.145).length||ray(x+dx,s+ds,h+.08,1.75).length)return false
 }
 return true
}
const read=name=>JSON.parse(readFileSync('docs/spaces/'+name+'.json'))
const {links}=read('manifest'),graph=read('paths37')
const link=n=>links.find(l=>l.id==='X'+n)
for(const n of [121,122])assert.equal(link(n).kind,'hatch')
for(const n of [331,332])assert.equal(link(n).kind,'proposed')
for(const n of [240,241,253,254])assert.equal(link(n).kind,'spiral')
assert(!link(331).spaces.includes('Lower002')&&link(331).spaces.includes('Hold002'))
assert(link(332).spaces.includes('Hold003'))
const gaps=[.60,.85,1.05]
let trials=0
for(const [n,k,a,b,,,f,r,,w] of nav.cargo37.slice(0,2)){
 const m=(f+r)/2,l=(r-f)/2
 // The same component is visible on both sides of No. 1. No. 2 has
 // distinct components. Neither joins the firemen's protected route.
 const components=[-1,1].map(sign=>{
   const first=graph.findIndex(([x,s,h])=>h===k&&s/10>=a&&s/10<=b&&x*sign>0)
   assert(first>=0)
   const group=new Set([first])
   for(const i of group){
     const [x,,h,,...neighbours]=graph[i]
     assert.equal(h,k)
     if(n===2)assert(x*sign>0)
     for(const j of neighbours)group.add(j)
   }
   return group
 })
 assert.equal(components[0].has([...components[1]][0]),n===1)
 // Try the original 320 mm inset on every wall. Count candidate axes
 // separately from pairs, which repeat at each usable deck approach.
 const counts=[0,0,0],axes=new Set()
 let total=0,feet=0,weather=0,mid=0
 for(const [dx,ds,R,T] of [[-1,0,w,l],[1,0,w,l],[0,-1,l,w],[0,1,l,w]]){
   const limit=Math.floor((T-.45)*10)
   for(let i=-limit;i<=limit;i++){
     const x=dx*(R-.32)+Math.abs(ds)*i/10,s=m+ds*(R-.32)+Math.abs(dx)*i/10
     total++
     if(!free(x,s,k))continue
     feet++
     // Walk level W covers both the forecastle and the forward well.
     for(const [j,gap] of gaps.entries()){
       if(!free(x+dx*(gap+.32),s+ds*(gap+.32),'W'))continue
       axes.add(total)
       counts[j]++
       trials++
       const hits=ray(x,s,floor(x,-s,k)+.09,24)
       assert(hits.some(h=>h.object.userData.name.includes('Hold'+n+'.deck')),[n,x,s])
       assert.equal(hits.some(h=>h.object.userData.name.includes('Hold'+n+'.chalk')),false,[n,x,s])
       // Report additional intercepts separately. A later casing refit
       // can remove a slab without making the lower cover walkable.
       if(hits.some(h=>h.object.userData.name===(n===1?'B.Forecastle':'C.Well')))weather++
       const level=n===1?'g':'U',material=n===1?'shell.iron':'shell.DHatch607.deck'
       if(hits.some(h=>h.object.userData.name===material&&Math.abs(h.point.y-floor(x,-s,level)-(n===1?0:.3048))<(n===1?.18:.003)))mid++
     }
   }
 }
 assert.deepEqual([total,feet,...counts],n===1?[120,120,33,26,65]:[184,142,122,122,122])
 if(n===2)assert.equal(mid,366)
 console.log({hatch:n,total,feet,counts,axes:axes.size,weather,mid})
}
assert.equal(trials,490)
console.log(trials,'endpoint pairs blocked at the lower cargo cover')
