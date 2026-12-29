import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor,walk,zone,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const {box:[a,b,l,r],corner:[tip,c],gate:[x,s],tankReserve,label}=nav.brine196
const station=u=>120.0172+(1640-u)*21.0312/1585
const near=(actual,expected,tol=.001)=>assert(Math.abs(actual-expected)<tol,[actual,expected,tol])
near(a,station(465),.02)
near(c,station(410),.02)
near(s,station(132),.025)
const [gate]=sys.leaves.filter(d=>d.brine196)
assert(gate.secondary&&gate.us===-1&&gate.turn===1)
near(gate.x,x)
near(gate.s,s)
assert.equal(r,x)
const [A,B,L,R]=tankReserve
// The forward tank reaches into the chamfered end of the room.
const narrow=tip+(r-tip)*Math.min(1,(A-a)/(c-a))
assert(A>a+.037&&B<gate.hs-gate.w&&L>l+.037&&R<narrow-.037)
assert(narrow-.037-R>.025)
assert.equal(nav.stores166.filter(([k,X,t])=>k==='i'&&X<0&&t>a&&t<b).length,0)
const outer=sys.leaves.find(d=>d.label==='G Deck · Oil and paint stores')
const route=nav.lowerPaths.find(p=>p.at(-1)[0]===-12.45&&p.at(-1)[1]===135.31)
const spur=nav.lowerPaths.find(p=>p.at(-1)[0]===-12.94&&p.at(-1)[1]===139.21)
const turn=nav.lowerPaths.find(p=>p[0][0]===-12.45&&p[0][1]===135.31)
assert.deepEqual(route.at(-1),turn[0])
assert.deepEqual(turn[1],spur[0])
assert(clear(-10.89,-138.24,'i')&&clear(-12.94,-139.18,'i'))
assert(!clear(-12.94,-141.0484,'i')&&clear(-11.26,-s,'i'))
assert(zone(-12.94,-139.18,'i').startsWith(label))
assert(zone(-10.89,-s,'i').startsWith('G Deck · Engineering and stores'))
let visits=0
useDoorCollision(sys.blocks)
try{
 for(const speed of [1,3,6]){
   const p={x:route[0][0],y:-route[0][1],level:'i'}
   const eye=()=>({x:p.x,y:floor(p.x,p.y,p.level)+1.58,z:-p.y})
   function go([X,t]){
     const dx=X-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     const count=Math.ceil(time*60)
     for(let j=0;j<count;j++)walk(p,1,0,Math.atan2(dx,dy),time/count,speed)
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
   go(route[3])
   go(spur[0])
   go(spur[1])
   operate(gate,true)
   assert(!clear(outer.x,-outer.s,'i'))
   go(spur[2])
   go(spur[3])
   operate(gate,false)
   assert(zone(p.x,p.y,p.level).startsWith(label))
   operate(gate,true)
   go(spur[2])
   go(spur[1])
   operate(gate,false)
   go(spur[0])
   go(route[3])
   go(route[2])
   operate(outer,true)
   go(route[1])
   operate(outer,false)
   go(route[0])
   visits++
 }
}finally{useDoorCollision(null)}
console.log(visits,'round trips into the G return room via separate doors')

// Export checks
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=atlas.links.find(d=>d.name==='Brine return tank room')
assert.deepEqual(link.spaces,['G038','G039'])
assert.deepEqual(link.points,[['G',s,x,'i']])
assert.equal(link.kind,'door')
assert(link.grade.includes('inferred'))
const meshes=new Map()
for(const region of ['shell','after']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const key=o.userData.name
   if(!o.isMesh||!/^shell\.(deck|chalk|LowerLeaf\.deck)$|^after\.(BrineSeat196\.iron|FixedJamb\.LowerLeaf\.iron|StoresRack\.iron)$/.test(key))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.set(key,o)
 })
}
let rays=0
function probe(key,X,t,z,dx,ds,dy,range=.25){
 const ray=new Raycaster(new Vector3(X,z,t),new Vector3(dx,dy,ds),0,range)
 ray.firstHitOnly=true
 rays++
 assert(meshes.has(key),key)
 return ray.intersectObject(meshes.get(key),false)[0]?.distance
}
for(let i=0;i<57;i++){
 const t=a+.08+(b-a-.16)*i/56
 const inside=t<c?tip+(r-tip)*(t-a)/(c-a):r
 for(let j=0;j<8;j++){
   const X=l+.075+(inside-l-.15)*j/7,z=floor(X,-t,'i')
   near(probe('shell.deck',X,t,z+.075,0,0,-1),.075)
   near(probe('shell.chalk',X,t,z+2.10,0,0,1),.08)
   assert.equal(probe('after.StoresRack.iron',X,t,z+1.9,0,0,-1,1.93),undefined)
 }
 for(const dir of [-1,1])for(const h of [.05,1.57,2.13]){
   for(const side of [inside,l]){
     if(side===inside&&Math.abs(t-s)<.43)continue
     near(probe('shell.chalk',side-dir*.08,t,floor(side,-t,'i')+h,dir,0,0),.043)
   }
 }
}
for(const t of [a,b])for(const X of [-13.29,-13.08,-12.86])for(const dir of [-1,1])
 near(probe('shell.chalk',X,t-dir*.08,floor(X,-t,'i')+1.5,0,dir,0),.043)
for(const ds of [-.39,-.2,0,.2,.39]){
 for(const dir of [-1,1]){
   assert(probe('shell.LowerLeaf.deck',x-dir*.15,s+ds,gate.z+1.22,dir,0,0,.30)>0)
   near(probe('shell.chalk',x-dir*.15,s+ds,gate.z+2.12,dir,0,0,.30),.105)
 }
 for(const dx of [.005,.075,.145]){
   const X=x-dx,t=s+ds
   near(probe('after.BrineSeat196.iron',X,t,gate.z-.05,0,0,1),.041)
   near(probe('after.FixedJamb.LowerLeaf.iron',X,t,gate.z-.05,0,0,1),.05)
   assert(probe('shell.deck',X,t,gate.z+.05,0,0,-1)<.059)
 }
}
console.log(link.id,rays,'brine room enclosure and threshold probes')
