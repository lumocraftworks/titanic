// Study 406 · entrance swing and dressing table approaches in narrow single rooms.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const g=new Group()
const bytes=readFileSync('dist/form/bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
scene.traverse(o=>{
 if(o.isMesh&&o.userData.name?.includes('.ForwardLeaf.'))
  sys.bind(g,o.userData.name,o.geometry.clone().applyMatrix4(o.matrixWorld),o.material)
})
useDoorCollision(sys.blocks)
let min=Infinity,walks=0
for(const n of [18,19,24,25,30,31,36,37]){
 const name='B-'+n
 const leaf=sys.leaves.find(d=>d.label===name&&d.family==='ForwardLeaf')
 const [[,type,x,s,w,h]]=nav.fit392.filter(r=>r[0]===name&&r[1]==='Dresser')
 assert.equal(type,'Dresser')
 const hand=Math.sign(x),into=Math.sign(s-leaf.s)
 const [,,,bs,,bh]=nav.forwardFit.find(r=>r[0]===name&&r[1]==='Basin')
 assert(Math.abs(h-33*.0254)<1e-6&&Math.abs(Math.abs(bs-s)-(h+bh)/2-.04)<1e-6)
 const mirror=nav.mirrors220.find(m=>m.family==='Single dresser'&&Math.abs(m.center[2]-s)<1e-5&&Math.abs(m.center[0]-x)<.15)
 assert.equal(mirror.normal[0],hand)
 assert(!clear(x,-s,'B')&&!clear(leaf.x,-leaf.s,'B'))
 let margin=Infinity
 for(let i=0;i<=180;i++){
  const c=Math.cos(leaf.turn*i*Math.PI/360),r=Math.sin(leaf.turn*i*Math.PI/360)
  for(const {ranges,original:v} of g.userData.doors)for(const span of ranges)if(span.leaf===leaf){
   for(let j=span.start;j<span.end;j+=3){
    const u=v[j]-leaf.hx,t=v[j+2]-leaf.hs
    margin=Math.min(margin,(s-leaf.hs-c*t+r*u)*into-h/2)
   }
  }
 }
 assert(Number.isFinite(margin)&&margin>.083,name)
 min=Math.min(min,margin)
 sys.set(leaf,true)
 sys.advance(1)
 for(const speed of [1,3,6])for(const back of [false,true]){
   const path=[[leaf.x,leaf.s-.42*into,'B'],[leaf.x,s,'B'],[hand*5.45,s,'B'],[hand*5.45,bs,'B']]
   if(back)path.reverse()
   const [u,t]=path.shift(),pos={x:u,y:-t,level:'B'}
   for(let i=0;path.length&&i<500;i++){
     const r=stepRoute(pos,path,i%2?.016:.08,speed,sys)
     assert(!r.blocked,JSON.stringify({name,pos,speed,back}))
   }
   assert(!path.length)
   walks++
 }
 sys.set(leaf,false)
 sys.advance(1)
}
useDoorCollision(null)
console.log('Eight narrow single-room dressing tables',walks,'walks, least door clearance',min)
