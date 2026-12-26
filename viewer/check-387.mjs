// Test all four trial placements against model geometry, not just the last waypoint.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor} from './walk.js'
import {deckPieces} from './sections.js'
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const key='bridge-deck-fit-b4'
const buf=readFileSync('dist/form/'+key+'.glb')
const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
const fixtures=[]
scene.traverse(o=>{
 if(o.isMesh&&o.userData.name?.includes('Cabinet387.')){
   o.material.side=DoubleSide
   fixtures.push(o)
 }
})
scene.updateMatrixWorld(true)
const close=(a,b)=>assert(Math.abs(a-b)<.0001,[a,b].join())
for(const n of [7,8,9,10]){
 const name='B-'+n
 const [,a,b,l,r]=nav.forwardCabins.find(([label])=>label===name)
 const fit=kind=>nav.forwardFit.find(([label,t])=>label===name&&t===kind)
 const [,,x,s,w,d,sign,axis]=fit('Basin')
 const [,,,ss,,sd]=fit('Sofa')
 const [,,bx,,bw]=fit('Bed')
 close(s-d/2-ss-sd/2,n<=8?.020:.040)
 close(Math.abs(x)-w/2,Math.min(Math.abs(l),Math.abs(r))+.042)
 assert(!axis&&sign===Math.sign(x))
 const front=x+sign*w/2
 const aisle=Math.abs(bx)-bw/2-Math.abs(front)
 assert(aisle>.83&&clear(front+sign*.35,-s,'B'))
 const leaf=nav.leaves.find(row=>row.label===name)
 // Even the bounding circle around the hinge clears the stand in station.
 // A comparative C-12 press on the entrance wall would compete with the
 // bed. Count the full opening, including both door frame allowances.
 const [,,,,press,depth]=nav.fit28.find(([k,t])=>k==='C-12'&&t==='Press')
 const span=Math.abs(bx)-bw/2-Math.abs(leaf.x)-(leaf.w+.035)/2
 close(span,n<=8?.215:.790)
 assert(span<press+.001&&leaf.s-.042-depth<fit('Bed')[3]+fit('Bed')[5]/2)
 const reserve=leaf.s-leaf.w-(s+d/2)
 assert(reserve>.7)
 const path=nav.forwardWalks.find(w=>{const [u,v]=w.at(-1);return l<u&&u<r&&v>a&&v<b})
 let margin=Infinity
 for(let i=1;i<path.length;i++){
   const [u,v]=path[i-1],[p,q]=path[i]
   const N=Math.max(1,Math.ceil(Math.hypot(p-u,q-v)*1000))
   for(let j=0;j<=N;j++){
     const dx=Math.abs(u+(p-u)*j/N-x)-w/2,ds=Math.abs(v+(q-v)*j/N-s)-d/2
     margin=Math.min(margin,Math.max(dx,ds)-.21)
   }
 }
 // Study 421 stops the B-7/8 approach aft of the moving mirror door.
 // For that pair the inboard passage at |x| 3.71 now sets the minimum.
 close(margin,n<=8?.482:.550)
 const z=floor(x,-s,'B')
 assert(nav.mirrors220.some(row=>row.family==='Washstand'&&new Vector3(...row.center).distanceTo(new Vector3(x+sign*(.165-w/2),z+1.499,s))<.002))
 for(const eye of [1.15,1.65])assert(deckPieces(decks,'bridge',z+eye,undefined,s).includes(key))
 for(const side of [-1,1])for(const [u,v,h] of [[.12,-.173,1.053],[d/2-.092,.16-w/2,1.411]]){
   const ray=new Raycaster(new Vector3(x+sign*(v+.04),z+h,s+side*u),new Vector3(-sign,0,0),0,.08)
   assert(ray.intersectObjects(fixtures,false).length,name)
 }
 console.log(name,'route margin',margin.toFixed(3),'aisle',aisle.toFixed(3),'door margin',reserve.toFixed(3))
}
