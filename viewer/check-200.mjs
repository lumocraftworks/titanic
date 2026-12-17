import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor,walk,zone,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const {box:[a,b,l,r],gate:[x,s],rack:[A,B,L,R],label}=nav.paint200
const station=u=>120.0172+(1640-u)*21.0312/1585
const near=(actual,expected,tol=.001)=>assert(Math.abs(actual-expected)<tol,[actual,expected,tol])
near(a,station(900),.01)
near(b,station(540),.01)
const [gate]=sys.leaves.filter(d=>d.paint200)
assert(gate.secondary&&gate.ux===-1&&gate.turn===1)
near(gate.w,.675)
near(gate.x,x)
near(gate.s,s)
assert.equal(a,s)
assert(L>l+.037&&R<r-.037&&A>s+gate.w&&B<b-.037)
const outer=sys.leaves.find(d=>d.label==='G Deck · Oil and paint stores')
const route=nav.lowerPaths.find(p=>p.at(-1)[0]===-12.13&&p.at(-1)[1]>140&&p.at(-1)[1]<141)
const spur=nav.lowerPaths.find(p=>p.at(-1)[0]===-13.13&&p.at(-1)[1]===134.06)
assert(route&&spur)
assert.equal(route[2][0],spur[0][0])
assert(route[2][1]<spur[0][1]&&route[3][1]>spur[0][1])
assert(zone(-13.10,-130.96,'i').startsWith(label))
assert(zone(-13.25,-128.35,'i').startsWith(outer.label))
assert(clear(-13.25,-128.35,'i')&&clear(-13.10,-130.96,'i'))
const oil=nav.stores166.filter(row=>row.at(-1)==='Oil tank group')
assert.equal(oil.length,3)
for(const [,X,t,w] of oil){
 near(X,-11.72)
 near(X-w/2-r,.67)
 assert(!clear(X,-t,'i'))
}
for(let j=0;j<=80;j++){
 const t=128.35+(135.31-128.35)*j/80
 for(const delta of [-.05,.05]){
   assert(clear(-12.45+delta,-t,'i'))
   assert(clear(-10.89+delta,-t,'i'))
 }
}
let visits=0
useDoorCollision(sys.blocks)
try{
 for(const speed of [1,3,6]){
   const p={x:route[0][0],y:-route[0][1],level:'i'}
   const eye=()=>({x:p.x,y:floor(p.x,p.y,p.level)+1.58,z:-p.y})
   function go([X,t]){
     const dx=X-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     const n=Math.ceil(time*60)
     for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(p.level==='i'&&Math.hypot(p.x-X,p.y+t)<.001,[speed,p.x,-p.y,X,t])
   }
   function operate(d,open){
     const dx=d.x-p.x,ds=d.s+p.y,length=Math.hypot(dx,ds)
     assert(sys.target(eye(),{x:dx/length,z:ds/length},'i')===d)
     assert(sys.set(d,open,eye()))
     for(let j=0;j<24;j++){
       sys.advance(1/60,eye())
       assert(clear(p.x,p.y,'i'))
     }
     assert.equal(clear(d.x,-d.s,'i'),open)
   }
   go(route[1])
   operate(outer,true)
   go(route[2])
   operate(outer,false)
   go(spur[0])
   go(spur[1])
   operate(gate,true)
   assert(!clear(outer.x,-outer.s,'i'))
   go(spur[2])
   operate(gate,false)
   for(const i of [3,4,3,2])go(spur[i])
   operate(gate,true)
   go(spur[1])
   operate(gate,false)
   go(spur[0])
   go(route[2])
   operate(outer,true)
   go(route[1])
   operate(outer,false)
   go(route[0])
   visits++
 }
}finally{useDoorCollision(null)}
console.log(visits,'return visits through both G doors, two narrow lanes checked')

// Export checks
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=atlas.links.find(d=>d.name==='Paint store'&&d.spaces.includes('G038'))
assert.deepEqual(link.points,[['G',s,x,'i']])
assert(link.grade.includes('inferred'))
near(atlas.spaces.find(o=>o.id==='G038').box[3],-11.26)
near(atlas.spaces.find(o=>o.id==='G039').box[2],-11.26)
const meshes=new Map(),hull=[]
for(const region of ['shell','after']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const key=o.userData.name
   const loft=o.parent?.userData.name==='Hull | station loft'
   if(!o.isMesh||!loft&&!/^shell\.(deck|chalk|LowerLeaf\.deck)$|^after\.(PaintSeat200\.iron|PaintRack200\.(iron|deck)|FixedJamb\.LowerLeaf\.iron)$/.test(key))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   if(loft)hull.push(o)
   else meshes.set(key,o)
 })
}
let rays=0,margin=Infinity
function probe(key,X,t,z,dx,ds,dy,range=.25){
 const ray=new Raycaster(new Vector3(X,z,t),new Vector3(dx,dy,ds),0,range)
 ray.firstHitOnly=true
 rays++
 return ray.intersectObjects(key==='hull'?hull:[meshes.get(key)],false)[0]?.distance
}
for(let j=0;j<=128;j++){
 const t=120.323+(140.737-120.323)*j/128
 for(const h of [-.085,0,.55,1,1.5,2.18,2.22]){
   const edge=l-.051
   const d=probe('hull',0,t,floor(edge,-t,'i')+h,-1,0,0,15)
   assert(d&&d+edge>.20,[t,h,d])
   margin=Math.min(margin,d+edge)
 }
}
for(let i=0;i<45;i++){
 const t=a+.08+(b-a-.16)*i/44
 for(let j=0;j<8;j++){
   const X=l+.075+(r-l-.15)*j/7,z=floor(X,-t,'i')
   near(probe('shell.deck',X,t,z+.075,0,0,-1),.075)
   near(probe('shell.chalk',X,t,z+2.10,0,0,1),.08)
 }
 for(const dir of [-1,1])for(const h of [.05,1.57,2.13])for(const side of [l,r])
   near(probe('shell.chalk',side-dir*.08,t,floor(side,-t,'i')+h,dir,0,0),.043)
}
for(const t of [a,b])for(const X of [l+.069,r-.069])for(const dir of [-1,1])
 near(probe('shell.chalk',X,t-dir*.08,floor(X,-t,'i')+1.5,0,dir,0),.043)
for(const dx of [-.31,-.20,0,.20,.31]){
 for(const dir of [-1,1]){
   assert(probe('shell.LowerLeaf.deck',x+dx,s-dir*.15,gate.z+1.22,0,dir,0,.30)>0)
   near(probe('shell.chalk',x+dx,s-dir*.15,gate.z+2.12,0,dir,0,.30),.105)
 }
 for(const ds of [.005,.075,.145]){
   const X=x+dx,t=s+ds
   near(probe('after.PaintSeat200.iron',X,t,gate.z-.05,0,0,1),.041)
   near(probe('after.FixedJamb.LowerLeaf.iron',X,t,gate.z-.05,0,0,1),.05)
   assert(probe('shell.deck',X,t,gate.z+.05,0,0,-1)<.059)
 }
}
const M=(A+B)/2,U=(L+R)/2,z=floor(U,-M,'i')
for(const ds of [-1.46,0,1.46]){
 for(const dx of [-.067,.067]){
   const X=U+dx,t=M+ds,h=floor(X,-t,'i')
   const foot=probe('after.PaintRack200.iron',X,t,h-.045,0,0,1)
   const deck=probe('shell.deck',X,t,h+.045,0,0,-1)
   assert(foot+deck<.09&&foot+deck>.087)
 }
 for(const h of [.18,.69,1.2,1.71]){
   near(probe('after.PaintRack200.iron',U,M+ds,z+h-.07,0,0,1),.04)
   near(probe('after.PaintRack200.deck',U,M+ds,z+h+.07,0,0,-1),.041)
 }
}
console.log(link.id,rays,'hull, enclosure, shelf and threshold probes, minimum hull margin',margin.toFixed(3),'m')
