import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

await inspectBank('E',[112,113],['after'])
const bytes=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
assert.equal(nav.mess147.length,6)
assert.equal(nav.mess147.filter(t=>t[5]==='Table').length,2)
// Guard against leaving a duplicate outfit behind the old doors.
for(const [name,part] of parts){
 if(!/^after\.Mess(Table|Bench)147\./.test(name))continue
 const bounds=new Box3().setFromObject(part)
 assert(bounds.min.z>129.04&&bounds.max.z<134.72,[name,bounds.min.z,bounds.max.z])
}
for(const [k,x,s,w,l,kind] of nav.mess147){
 assert(!clear(x,-s,k))
 const H=floor(x,-s,k)+(kind==='Table'?.77:.45)
 function check(m,X,S,Y,dy,expected){
   const ray=new Raycaster(new Vector3(X,Y,S),new Vector3(0,dy,0),0,.5)
   const dist=ray.intersectObject(parts.get('after.Mess'+kind+'147.'+m),false)[0]?.distance
   assert(Math.abs(dist-expected)<.005,[kind,X,S,dist,expected])
 }
 check('deck',x,s,H+.12,-1,.12)
 for(const i of [-1,1]){
   check('deck',x+i*(w/2-.009),s,H+.12,-1,.123)
   for(const j of [-1,1]){
     const X=x+i*(w/2-.062),S=s+j*(l/2-.095)
     check('iron',X,S,floor(X,-S,k)+.1,-1,.072)
   }
 }
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
// Study 151 moved the fit forward of L. Keep testing both older doors and
// the passage return even though their modeled labels remain provisional.
const leaves=doors.leaves.filter(d=>d.family==='LowerLeaf'&&d.level==='E'&&
  Math.abs(d.x+9.8354)<.001&&d.s>129&&d.s<151).sort((a,b)=>a.s-b.s)
assert.deepEqual(leaves.map(d=>+d.s.toFixed(3)),[132.49,143.395,148.895])
// Verify the cabin approaches with the intervening L sliding door open.
const bulkheadL=doors.leaves.find(d=>d.gate512==='X167')
assert(bulkheadL&&doors.set(bulkheadL,true))
doors.advance(1)
useDoorCollision(doors.blocks)
try{
 for(const speed of [1,3,6]){
   const p={level:'l',x:-11.09,y:-121.05}
   function go(X,S,k='E'){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[X,S,p.x,-p.y,p.level])
   }
   go(-11.09,139.52)
   go(-8.54,139.52)
   for(const door of leaves){
     const {x,s}=door
     function swing(open){
       if(open){
         assert(!clear(x,-s,'E'))
         const aim=doors.target({x:p.x,y:floor(p.x,p.y,'E')+1.52,z:s},{x:Math.sign(x-p.x),z:0},'E')
         assert.equal(aim,door)
       }
       doors.set(door,open)
       doors.advance(1)
     }
     go(-8.54,s)
     go(-9.25,s)
     swing(true)
     go(-11.01,s)
     swing(false)
     if(s<140){
       for(const sign of [-1,1]){
         const end=s+sign*2.90
         go(-13.18,s)
         go(-13.18,end)
         go(-10.53,end)
         go(-10.53,s)
       }
     }else if(s<146){
       go(-13.02,s)
       for(const sign of [-1,1])go(-13.02,s+sign*2.90)
       go(-13.02,s)
     }else{
       go(-11.01,150.21)
       assert(!clear(x,-150.21,'E'))
     }
     go(-11.01,s)
     swing(true)
     go(-9.25,s)
     swing(false)
     go(-8.54,s)
   }
   go(-8.54,139.52)
   go(-11.09,139.52)
   go(-11.09,121.05,'l')
 }
}finally{useDoorCollision(null)}
console.log('Two tables, four benches, 24 feet, three doors and three F–E–F mess walks passed')
