import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const bytes=readFileSync('dist/form/room-amidships-5.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const shell=readFileSync('dist/form/shell.glb')
const model=await new GLTFLoader().parseAsync(shell.buffer.slice(shell.byteOffset,shell.byteOffset+shell.length),'')
model.scene.updateMatrixWorld(true)
const wall=model.scene.children.find(o=>o.userData.name==='shell.chalk')
wall.material.side=DoubleSide
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const [name,bedroom,k] of [['Port private bath 114','C-114',-1],['Starboard private bath 107','C-107',1]]){
   const fixtures=nav.fit28.filter(([label])=>label===bedroom||label===name)
   assert.equal(fixtures.filter(([id,t])=>id===bedroom&&t==='Basin').length,1)
   const [tub]=fixtures.filter(([id])=>id===name)
   const [,,x,s,w,h]=tub
   const divider=k>0?1.12:-.96
   const reserve=nav.bathReserves125.find(([,,,lo,hi])=>lo===divider||hi===divider)
   assert.deepEqual(reserve,['C',85.82,87.77,Math.min(divider,0),Math.max(divider,0),k>0?'Bath':'Unknown'])
   assert(!nav.roomDoors.some(([,S,X])=>Math.abs(X)<=Math.abs(divider)&&S>85.82&&S<87.77))
   assert(tub[1]==='Bath'&&Math.abs(x-divider-k*.465)<.001&&w===.73&&h===1.55)
   const body=scene.children.find(o=>o.userData.name==='room-amidships-5.Cabin.10.'+(k<0?'P':'S')+'.chalk')
   body.material.side=DoubleSide
   const z=floor(x,-s,'C')
   const top=offset=>new Raycaster(new Vector3(x+offset,z+1,s),new Vector3(0,-1,0),0,1).intersectObject(body,false)[0].point.y-z
   assert(Math.abs(top(0)-.186)<.003)
   for(const d of [-1,1])assert(Math.abs(top(d*.339)-.557)<.003)
   for(let i=0;i<=10;i++){
     const station=85.90+i*.179
     assert(!clear(divider,-station,'C'))
     for(const dir of [-1,1])for(const height of [.10,1.10,2.40]){
       const ray=new Raycaster(new Vector3(divider-.20*dir,floor(divider,-station,'C')+height,station),new Vector3(dir,0,0),0,.25)
       const hit=ray.intersectObject(wall,false)[0]
       assert(hit&&Math.abs(hit.distance-.15)<.002)
     }
   }
   assert(clear(k*2.57,-87.30,'C'))
   const leaf=sys.leaves.find(o=>o.label===name)
   const u=86.71
   for(const speed of [1,3,6]){
     const p={x:k*3.65,y:-u,level:'C'}
     const target=dir=>sys.target({x:p.x,y:floor(p.x,p.y,'C')+1.62,z:-p.y},{x:-dir*k,z:0},'C')
     assert(!clear(k*3.05,-u,'C'))
     assert(target(1)===leaf)
     assert(sys.set(leaf,true))
     for(let i=0;i<=21;i++){
       if(i)sys.advance(1/60)
       for(let j=0;j<=40;j++){
         const X=leaf.hx+leaf.dx*leaf.w*j/40,S=leaf.hs+leaf.ds*leaf.w*j/40
         for(const [,kind,U,V,W,H] of fixtures)
           assert(Math.abs(X-U)>W/2+.04||Math.abs(S-V)>H/2+.04,name+' '+kind)
       }
     }
     for(const dir of [1,-1]){
       for(let i=0;i<12;i++)walk(p,dir,0,-k*Math.PI/2,.1/(1.4*speed),speed)
       assert(Math.abs(p.x-k*(dir===1?2.45:3.65))<.001&&Math.abs(p.y+u)<.001&&clear(p.x,p.y,'C'))
       if(dir===1){
         sys.set(leaf,false)
         sys.advance(1)
         assert(target(-1)===leaf)
         sys.set(leaf,true)
         sys.advance(1)
       }
     }
     sys.set(leaf,false)
     sys.advance(1)
   }
 }
}finally{useDoorCollision(null)}
console.log('Two inner reserves, two bath bodies, four rolled rims, both sweeps and six bedroom returns passed')
