import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

// Door counts describe the boundaries. Even with the leaves raised,
// neither a port opening nor a centreline crossing is available.
const proposal=atlas.links.find(v=>v.id==='X325')
assert.equal(proposal.kind,'proposed')
for(const [,s,x] of proposal.points)assert(!clear(x,-s,'ER'))
for(const [name,x,s] of nav.plantGates.slice(-2)){
 assert(x>0&&clear(x,-s,'ER'),name)
 for(let i=-60;i<=0;i++)assert(!clear(i/10,-s,'ER'),[name,i])
}
for(let i=0;i<=57;i++)assert(clear(-1.4,-178.3-.1*i,'ER'),i)
for(let i=0;i<=16;i++)assert(clear(-3+.1*i,-178.3,'ER'),i)
const index=graph.findIndex(([x,s,k])=>k==='ER'&&s===1783&&x===-14)
assert(index>=0)
const visited=new Set([index])
for(const i of visited)for(const j of graph[i].slice(4))visited.add(j)
const port=[...visited].map(i=>graph[i])
assert(port.every(([x,s,k])=>x<0&&s>1776&&s<1941&&k==='ER'))
for(const [u,v] of [[-14,1935],[-30,1840],[-45,1783]])assert(port.some(([x,s])=>x===u&&s===v))

const pts=[]
for(const zone of ['after-deck-hold','stern']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('Seal161.'))return
   const pos=o.geometry.attributes.position
   for(let i=0;i<pos.count;i++)pts.push(new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld))
 })
}
let faces=0
for(const [name,,s] of nav.plantGates.slice(-2))for(const [[x,a,h],[u,b,H]] of nav.runs51){
 if(name==='O'&&x!==0)continue
 for(const hand of [-1,1]){
   function count(offset,r){
     const t=s+hand*offset,f=(t+a)/(a-b),cx=x+f*(u-x),cy=q.keel+h+f*(H-h)
     return pts.filter(p=>Math.abs(p.z-t)<.001&&Math.abs(Math.hypot(p.x-cx,p.y-cy)-r)<.001).length
   }
   assert(count(.098,.503)>=32,[name,x,hand,'flange'])
   assert(count(.226,.373)>=32,[name,x,hand,'lip'])
   const station=s+hand*.142,f=(station+a)/(a-b)
   const studs=pts.filter(p=>Math.abs(p.z-station)<.001)
   for(let i=0;i<12;i++){
     const angle=2*Math.PI*(i+.5)/12
     const cx=x+f*(u-x)+.464*Math.cos(angle),cy=q.keel+h+f*(H-h)+.464*Math.sin(angle)
     assert(studs.filter(p=>Math.abs(Math.hypot(p.x-cx,p.y-cy)-.026)<.001).length>=6,[name,x,hand,i])
   }
   faces++
 }
}
assert.equal(faces,8)
console.log('N/O starboard only, port loop isolated, X325 blocked, eight shaft seal faces checked')
