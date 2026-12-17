// The centre of a visitor must clear the drum even when a shoe can skim a lip.
import assert from 'node:assert/strict'
import {footings229,clear,walk,travelSpeed,stepLift225,nav} from './walk.js'
assert.equal(footings229.length,16)
let passes=0,retained=0
for(const f of footings229){
 const {x,y,level,core:r,hold}=f
 assert(!clear(x,y,level))
 if(hold)assert(nav.obstacles.some(([k,a,b,l,h])=>level===k&&a===-y-r&&b===-y+r&&l===x-r&&h===x+r))
 if(hold===4){
   // Do not relax the outboard A Deck limit beneath the driver.
   assert(!clear(x-Math.sign(x)*(r+.22),y,level))
   retained++
   continue
 }
 let tested=false
 for(const a of [0,Math.PI,.5*Math.PI,-.5*Math.PI]){
   const u=Math.sin(a),v=Math.cos(a),X=x+u*(r+.22),Y=y+v*(r+.22)
   if(![-.35,0,.35].every(t=>clear(X+t*v,Y-t*u,level)))continue
   assert(!clear(x+u*(r+.20),y+v*(r+.20),level))
   const eye=stepLift225({x:X,y:Y,level})
   assert(eye>.01&&eye<.035)
   for(const speed of [1,3,6])for(const dir of [-1,1]){
     const p={x:X-.35*dir*v,y:Y+.35*dir*u,level}
     walk(p,1,0,a+dir*Math.PI/2,.7/travelSpeed(speed),speed)
     assert(Math.hypot(p.x-X-.35*dir*v,p.y-Y+.35*dir*u)<.001&&p.level===level)
     passes++
   }
   tested=true
   break
 }
 assert(tested,JSON.stringify(f))
}
for(const speed of [1,3,6])for(const sign of [-1,1]){
 for(const x of [5.94,6.48]){
   const p={x:sign*x,y:-214.5,level:'P'}
   assert(clear(p.x,p.y,p.level))
   walk(p,1,0,Math.PI,2.3/travelSpeed(speed),speed)
   if(x===5.94)assert(p.y< -216.65&&Math.abs(p.x)<5.85)
   else assert(p.y> -215&&Math.abs(p.x-sign*x)<.001)
 }
}
console.log(passes,'two-way apron passes,',retained,'restricted A Deck bases, 6 curved slides and 6 head-on stops')
// Read the actual exported footing rings. Changes to the
// registered low edge or bolt height need a fresh review.
import {readFileSync} from 'node:fs'
import {floor} from './walk.js'
const geometry=new Map()
for(const section of ['shell','bow','stern','well','after','fine-after','fine-stern','fine-well']){
 const b=readFileSync('dist/form/'+section+'.glb')
 const end=20+b.readUInt32LE(12)
 const glb=JSON.parse(b.toString('utf8',20,end))
 for(const n of glb.nodes){
   if(!/Capstan|Cargo\.[3456]\.[PS]\./.test(n.name))continue
   const p=glb.meshes[n.mesh].primitives[0]
   const a=glb.accessors[p.attributes.POSITION],v=glb.bufferViews[a.bufferView]
   assert(!v.byteStride||v.byteStride===12)
   geometry.set(n.name,new Float32Array(b.buffer,b.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0),3*a.count))
 }
}
for(const f of footings229){
 const base=floor(f.x,f.y,f.level),id=f.hold?'Cargo.'+f.hold+'.'+(f.x<0?'P':'S')+'.':f.level==='W'?'.Capstan.':'.SternCapstan.'
 let radius=0,high=0
 for(const [name,verts] of geometry){
   if(!name.includes(id))continue
   for(let i=0;i<verts.length;i+=3){
     const d=Math.hypot(verts[i]-f.x,verts[i+2]+f.y),z=verts[i+1]-base
     if(d>f.edge+.01||z<0||z>.2)continue
     radius=Math.max(radius,d)
     high=Math.max(high,z)
   }
 }
 assert(Math.abs(radius-f.edge)<.001&&Math.abs(high-f.height)<.002,[id,radius,high])
}
