// Check the stepped collision bulkhead separately from the fitted ladder axes.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {evidence} from './evidence.js'
import {zone,nav,floor,clear,views,shortcuts,walk,travelSpeed,ladder} from './walk.js'
import {portEnvelope} from './envelope244.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const approx=(x,y,e=.00001)=>assert(Math.abs(x-y)<e,[x,y])
const lower=-36.65+46*.3048,upper=lower-12*.3048,station=-27.12
const box=id=>atlas.spaces.find(r=>r.id===id).box
approx(nav.peak445[0],upper)
approx(nav.peak445[1],3.20)
approx(box('E001')[1],upper)
approx(box('E002')[0],upper)
for(const k of ['F','G']){
 approx(box(k+'001')[1],lower)
 approx(box(k+'002')[0],lower)
}
for(const [id,actual] of [[208,1536],[209,1537]]){
 const link=atlas.links[id-1]
 assert.equal(link.kind,'review')
 assert(link.name.endsWith('X'+actual))
 assert.equal(atlas.links[actual-1].kind,'ladder')
}
assert.deepEqual(atlas.links[1535].points,[['F',station,-1.22,'f'],['E',station,-.21,'E']])
assert.deepEqual(atlas.links[1536].points,[['G',-24.42,-1.22,'g'],['F',-24.42,-.21,'f']])
assert.deepEqual(views[shortcuts.indexOf('FOREPEAKF')].slice(1,3),[-.21,-station])
assert.deepEqual(ladder({x:-.21,y:-station,level:'E'}),{x:-1.22,y:-station,level:'f'})
assert(!nav.areas.some(([k,a,b,l,r])=>k==='E'&&a<station&&b>=-26&&l<-.21&&r>-.21))
assert(!ladder({x:-.21,y:26,level:'E'}))

const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const hull=[],parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 const name=o.userData.name
 if(o.parent?.userData.name==='Hull | station loft')hull.push(o)
 else if(/^shell\.(chalk|deck|iron|Lights\.glass)$/.test(name))parts.set(name,o)
 else return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
})
function probe(name,x,s,z,dx,ds,dy,limit){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 if(name==='loft')return ray.intersectObjects(hull,false)[0]?.distance??portEnvelope(ray,parts.get('shell.Lights.glass'))
 return ray.intersectObject(parts.get('shell.'+name),false)[0]?.distance
}
let wall=0,hullSamples=0,trips=0,min=Infinity
for(let i=-31;i<=31;i++){
 const x=i/10
 assert(!clear(x,-upper,'E'))
 for(const side of [-1,1])for(const z of [.02,.55,1.15,1.70,2.26,2.63]){
  approx(probe('chalk',x,upper+side*.12,floor(x,-upper,'E')+z,0,-side,0,.20),.083,.001)
  wall++
 }
}
for(const [k,a,b,w,h] of [['E',-28.27,upper,1.86,2.6582],['f',station-.69,-23.73,1.86,2.25],
                         ['E',upper,upper,3.20,2.6582]]){
 for(const side of [-1,1])for(let i=0;i<=48;i++)for(const z of [-.085,0,.1,.4,.8,1.2,1.6,2,h,h+.04]){
  const s=a-.037+(b-a+.074)*i/48,x=w+.051
  const d=probe('loft',0,s,floor(side*x,-s,k)+z,side,0,0,15)
  assert(d>x+.15,[k,x,s,d])
  min=Math.min(min,d-x)
  hullSamples++
 }
}
// The lower ladder starts on F. Its nine rungs fit the shorter rise to E.
const y=floor(-1.58,-station,'f')
approx(floor(-1.58,-station,'E')-y,2.5908)
for(let i=1;i<=9;i++)approx(probe('iron',-1.58,station,y+i*2.5908/9+.02,0,0,-1,.04),.02,.002)
for(const line of nav.paths52.slice(1,5))for(const speed of [1,3,6])for(const reverse of [false,true]){
 const path=reverse?[...line].reverse():line
 const [a,b,k]=path[0],p={x:a,y:-b,level:k}
 for(const [x,s] of path.slice(1)){
   const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(30*t)
   for(let i=0;i<count;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/count,speed))
   assert(Math.hypot(p.x-x,p.y+s)<.001)
   if(k==='E'||k==='f')approx(probe('deck',x,s,floor(x,-s,k)+.055,0,0,-1,.09),.055,.004)
 }
 trips++
}
console.log({wall,hullSamples,min,trips})

for(const key of ['FOREPEAKE','FOREPEAKF']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 const record=evidence(zone(x,y,level))
 assert(record.items.some(([topic])=>topic==='Bulkhead'),key)
}
