// No. 3 Orlop cover and its margins above the hold.
import assert from 'node:assert/strict'
import {clear,q,shortcuts,views,escapeAt,ladder} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {readFileSync}from 'node:fs'
import {GLTFLoader}from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const tests=[]
for(const stem of ['shell','bow','well','fine-bow','fine-well','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 const box=new Box3(new Vector3(-12,-22,5),new Vector3(12,-10,23))
 scene.traverse(o=>{
 if(!o.isMesh||!box.intersectsBox(new Box3().setFromObject(o)))return
 o.raycast=acceleratedRaycast;o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true});o.material.side=DoubleSide;tests.push(o)
 })
}
function ray(x,y,s,dx,dy,dz,len){return new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,dz),0,len).intersectObjects(tests,false)}
const [rise,stock,gap]=q.cover594
const [,k,,,,H,u,v,,r]=q.cargo37[2]
const z=q.levels.Mail,deck=q.levels[k]+H,top=z+rise,base=top-stock
const near=(a,b,t=.00003)=>assert(Math.abs(a-b)<t,[a,b])
// Court 14b crop (9870,3230). Interpolate the adjacent deck between
// the centres of two strips free of vertical lines, then repeat using
// the 8 ft G–Orlop interval for the vertical scale.
const ledge=(423+(417-423)*(265.5-165)/(385.5-165))-403
near(ledge*15.5448/625,rise,.035)
near(ledge*2.4384/99.5,rise,.035)
near(rise,16*.0254)
near(top,-15.8936)
near(base,-15.9486)
assert(Math.ceil(rise/q.maxRiser)===2)
const skin=tests.filter(o=>o.userData.name==='shell.Hold3.deck')
const horizontal=(x,y,s,dx,ds,length)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,0,ds),0,length).intersectObjects(skin,false)
let stacks=0,bare=0,minimum=Infinity,sides=0,closed=0,steps=0
for(let i=0;i<83;i++)for(let j=0;j<61;j++){
 const x=(r-gap-.01)*(2*(i+.277)/83-1),s=u+gap+.01+(v-u-2*gap-.02)*(j+.447)/61
 const stack=ray(x,top+.04,s,0,-1,0,top-deck+.14)
 const panel=stack.filter(h=>skin.includes(h.object))
 assert.equal(panel.length,2,[x,s,panel.length])
 near(panel[0].point.y,top)
 near(panel[1].point.y,base)
 for(const h of stack)assert(h.point.y>deck+.14,[x,s,h.point.y,h.object.userData.name])
 const head=ray(x,top+.001,s,0,1,0,9)[0]
 if(!head)bare++
 else minimum=Math.min(minimum,head.point.y-top)
 for(const level of ['Baggage','Mail'])assert(!clear(x,-s,level))
 stacks++
}
assert(minimum>=1.85&&bare>0&&bare<stacks)
console.log('594 · closed cover stacks, no overhead in 9 m, minimum above cover',stacks,bare,minimum)
for(let i=0;i<81;i++){
 const p=(i+.149)/81,x=(r-.013)*(2*p-1),s=u+.013+(v-u-.026)*p
 for(const y of [deck+.011,z+.01,z+.155,base-.001,top-.002]){
   for(const sign of [-1,1]){
     const end=horizontal(x,y,(u+v)/2,0,sign,2)
     const edge=horizontal(0,y,s,sign,0,3.2)
     assert(end.length===1&&edge.length===1)
     near(end[0].point.z,sign>0?v-gap:u+gap)
     near(edge[0].point.x,sign*(r-gap))
     sides+=2
   }
 }
 // Compare both closed room linings to the projection of the cover.
 for(const [hand,level] of [[-1,'Baggage'],[1,'Mail']]){
   const ax=hand*(r+.61)
   assert(clear(ax,-s,level))
   const ceiling=ray(ax,z+.1,s,0,1,0,2.2)[0]
   near(ceiling.point.y-top,1.7936)
   for(const h of [.17,.65,1.15,1.83]){
     const hit=ray(ax,z+h,s,-hand,0,0,.69)[0]
     near(hit.point.x,hand*(r+.06))
     closed++
   }
   const pos={x:ax,y:-s,level}
   assert(!escapeAt(pos)&&!ladder(pos))
   steps++
 }
}
// The new inspection pitch must show the underside at both eye heights.
const [,x,y,yaw,pitch]=views[shortcuts.indexOf('COVER3')]
for(const h of [1.15,1.65]){
 const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)).normalize()
 const point=new Raycaster(new Vector3(x,q.levels[k]+h,-y),dir,0,8).intersectObjects(tests,false)[0]
 assert(point&&['shell.Hold3.deck','well.Hold3.iron'].includes(point.object.userData.name),point?.object.userData.name)
 assert(point.point.y>=base-.181&&point.point.y<=base+.001)
}
console.log('594 · rim and lining probes, approaches, seated and standing views',sides,closed,steps,2)
if(!process.argv.includes('--geometry594')){
 const root=graph.findIndex(([x,s,l])=>l==='U'&&s===-113&&x===0)
 assert(root>=0)
 const main=new Set([root])
 for(const i of main)for(const j of graph[i].slice(4))main.add(j)
 for(const [i,[x,s,l]] of graph.entries())if(['Baggage','Mail'].includes(l)){
   assert(main.has(i))
   if(s>=94&&s<=131)assert(Math.abs(x)>30)
 }
 assert.equal(atlas.links.find(l=>l.id==='X292').kind,'proposed door')
 assert.equal(atlas.links.find(l=>l.id==='X333').kind,'proposed')
}
