// Compare each delivered fitting with its cabin axes, partition support and opposite hand.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,nav} from './walk.js'

const pieces=new Map(),walls=[]
let triangles=0,probes=0,racks=0,basins=0
for(const asset of ['shell',...Object.keys(JSON.parse(readFileSync('dist/form/decks.json')).bridge).filter(n=>/-fit-b\d+$/.test(n))]){
 const b=readFileSync('dist/form/'+asset+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const key=o.userData.name||o.name
   if(asset!=='shell'&&!key.includes('386'))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   if(asset==='shell')walls.push(o)
   else{
     const id=asset+'/'+key.split('.')[1]
     if(!pieces.has(id))pieces.set(id,[])
     pieces.get(id).push(o)
     triangles+=o.geometry.index.count/3
   }
 })
}
assert(triangles>0&&triangles<=25000,triangles)
const up=new Vector3(0,1,0)
function probe(meshes,center,direction,distance,label,yes=true){
 const ray=new Raycaster(center.clone().addScaledVector(direction,-distance),direction,0,distance*2)
 assert.equal(!!ray.intersectObjects(meshes,false).length,yes,label)
 probes++
}
for(const n of [7,8,9,10,11,12,14,15,18,19,20,21,24,25,26,27,30,31,32,33,36,37,38,39]){
 const name='B-'+n
 const items=nav.forwardFit.filter(row=>row[0]===name)
 for(const [,kind,x,s,w,d,sign,axis] of items){
   const u=new Vector3(axis?sign:0,0,axis?0:sign),v=new Vector3(u.z,0,-u.x)
   const pos=(a,b,z)=>new Vector3(x,floor(x,-s,'B')+z,s).addScaledVector(u,a).addScaledVector(v,b)
   const L=Math.max(w,d)/2,D=Math.min(w,d)/2
   const family={Bed:'Rack386',Sofa:'Settee386',Basin:'Cabinet386'}[kind]
   if(!family)continue
   if(kind==='Basin'&&n<=10)continue // Separate study 387 assemblies
   const parts=pieces.get('bridge-deck-fit-b'+Math.floor(s/5)+'/'+family)
   assert(parts?.length,family)
   if(kind==='Bed'){
     const [,,sx,ss]=items.find(row=>row[1]==='Sofa')
     const side=Math.sign((sx-x)*v.x+(ss-s)*v.z)
     for(const k of [1,-1])probe(parts,pos(.945,k*side*(D-.04),1.24),v,.11,name+' lamp',k===1)
     const gap=n<=8?.518:n<=12?.528:n<18?.548:.488
     const fitted=![9,10,38,39].includes(n)
     for(const a of [-.68,0,.68]){
       probe(parts,pos(a,side*(.166-gap),1.709),up,.026,name+' shelf',fitted)
       if(fitted)for(const h of [1.58,1.86]){
         probe(walls,pos(a,-side*gap,h),v,.006,name+' partition')
         probe(parts,pos(a,-side*gap,h),v,.006,name+' wall bracket')
       }
     }
     if(fitted){
       racks++
       probe(parts,pos(-.326,side*(.074-gap),1.106),v,.022,name+' pocket')
       for(const a of [-.42,.42])probe(parts,pos(a,side*(.318-gap),1.867),v,.035,name+' rail')
       for(const a of [-.56,.56])probe(walls,pos(a,side*(.17-gap),1.93),up,.34,name+' deckhead',false)
     }
   }else if(kind==='Sofa'){
     for(const j of [-1,1]){
       probe(parts,pos(j*(L-.034),D-.057,.677),u,.042,name+' boss')
       probe(parts,pos(j*(L-.034),.061,.665),up,.035,name+' arm')
     }
   }else{
     basins++
     for(const j of [-1,1]){
       probe(parts,pos(j*.12,-.173,1.053),u,.032,name+' valve')
       probe(parts,pos(j*(L-.092),.16-D,1.411),v,.024,name+' stile')
     }
     probe(parts,pos(0,.16-D,1.411),v,.026,name+' mirror',false)
     const center=pos(0,.165-D,1.499)
     assert(nav.mirrors220.some(r=>r.family==='Washstand'&&center.distanceTo(new Vector3(...r.center))<.002),name+' plate')
   }
 }
}
assert.equal(racks,20)
assert.equal(basins,20)
console.log('Study 386',triangles,'triangles,',probes,'probes,',racks,'supported racks and',basins,'mirrors')

// A first sizing trial for the four unscheduled basins. Keep the existing
// approach and use its axis-aligned 210 mm pad, as in walk.js usable().
for(const n of [7,8,9,10]){
 const name='B-'+n
 const [,,,l,r]=nav.forwardCabins.find(([label])=>label===name)
 const [,,x,s,,depth]=nav.forwardFit.find(([label,t])=>label===name&&t==='Sofa')
 const [,,bx,,bw]=nav.forwardFit.find(([label,t])=>label===name&&t==='Bed')
 const [,,,,length,standDepth]=nav.forwardFit.find(([label,t])=>label==='B-11'&&t==='Basin')
 const [end]=nav.forwardWalks.map(w=>w.at(-1)).filter(([px,ps])=>l<px&&px<r&&ps>22&&ps<24.76)
 const outer=Math.min(Math.abs(l),Math.abs(r))+.042+standDepth
 const across=Math.abs(end[0])-outer-.21
 const along=end[1]-.21-(s+depth/2+.04+length)
 const aisle=Math.abs(bx)-bw/2-outer
 assert(x*end[0]>0&&across<0&&aisle>.8)
 assert.equal(along>0,n>8)
 console.log(name,'trial basin margin along',along.toFixed(3),'across',across.toFixed(3),'aisle',aisle.toFixed(3))
}
