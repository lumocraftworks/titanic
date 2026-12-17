import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'

const parts=new Map()
for(const zone of ['main','hold']){
 const bytes=readFileSync('dist/form/after-deck-'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(o.isMesh&&/^after\.(ShaftRun|PlantMain)\./.test(o.userData.name)){
    o.material.side=DoubleSide
    parts.set(o.userData.name.slice(6),o)
  }
 })
}
const R=26.25*.0254/2
for(const hand of [-1,1]){
 const [x,a,H,u,b]=nav.plant.shaftLines.find(([x])=>Math.sign(x)===hand)
 const slope=(u-x)/(b-a),X=s=>x+slope*(s-a),z=q.keel+H
 const [start,end,r]=nav.runs51.find(([p])=>Math.sign(p[0])===hand)
 assert(r===R&&Math.abs(X(-end[1])-end[0])<1e-6&&start[0]===u)
 function top(s,name,expected){
   const ray=new Raycaster(new Vector3(X(s),z+.6,s),new Vector3(0,-1,0),0,.6)
   const h=ray.intersectObject(parts.get(name),false)[0]?.point.y-z
   assert(Math.abs(h-expected)<.001,[hand,s,name,h,expected])
 }
 for(const s of [139.5,142,148,152,157,158.4])top(s,'PlantMain.iron',R)
 for(const s of [158.45,161.2,167.75,175,179.6,180.5])top(s,'ShaftRun.iron',R)
 top(181.5,'ShaftRun.iron',.305)
 for(const t of [160,166.7,173.9,180]){
   for(const ds of [.733,.818])top(t+ds,'ShaftRun.port',.445)
   top(t+.775,'ShaftRun.iron',.369)
   for(let j=0;j<12;j++)for(const d of [-1,1]){
     const angle=j*Math.PI/6,s=t+(d<0?.682:.868)
     const ray=new Raycaster(new Vector3(X(s)+.402*Math.cos(angle),z+.402*Math.sin(angle),s+d*.05),new Vector3(0,0,-d),0,.07)
     const hit=ray.intersectObject(parts.get('ShaftRun.buff'),false)[0]
     assert(hit&&Math.abs(hit.point.z-s)<.001,[hand,t,j,d])
   }
 }
 const p={x:hand*4.46,y:-179.91,level:'ER'}
 assert(clear(p.x,p.y,p.level))
 for(const d of [1,-1]){
   for(let i=0;i<15;i++)move(p,0,d*.05)
   assert(Math.abs(p.y+179.91-(d>0?.75:0))<.001)
 }
}
console.log('Two 26¼ in wing lines, eight split joints, 192 fastener faces and two aisle returns passed')
