import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,floor,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const bytes=readFileSync('dist/form/room-amidships-6.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const [name,bedroom,k] of [['Port private bath 120','C-120',-1],['Starboard private bath 113','C-113',1]]){
   const fixtures=nav.fit28.filter(([label])=>label===bedroom||label===name)
   assert.equal(fixtures.filter(([id,t])=>id===bedroom&&t==='Basin').length,1)
   const [tub]=fixtures.filter(([id])=>id===name)
   const [,,x,s,w,h]=tub
   assert(tub[1]==='Bath'&&x===k*2.025&&w===1.65&&h===.71)
   const body=scene.children.find(o=>o.userData.name==='room-amidships-6.Cabin.12.'+(k<0?'P':'S')+'.chalk')
   body.material.side=DoubleSide
   const z=floor(x,-s,'C')
   const top=offset=>new Raycaster(new Vector3(x,z+1,s+offset),new Vector3(0,-1,0),0,1).intersectObject(body,false)[0].point.y-z
   assert(Math.abs(top(0)-.186)<.003)
   for(const d of [-1,1])assert(Math.abs(top(d*.329)-.557)<.003)
   for(let i=0;i<=10;i++)assert(!clear(k,-95.81-i*.145,'C'))
   assert(clear(k*2.59,-96.08,'C'))
   const leaf=sys.leaves.find(o=>o.label===name)
   const u=k*1.62
   for(const speed of [1,3,6]){
     const p={x:u,y:-94.70,level:'C'}
     const target=dir=>sys.target({x:p.x,y:floor(p.x,p.y,'C')+1.62,z:-p.y},{x:0,z:dir},'C')
     assert(!clear(u,-95.76,'C'))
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
       for(let i=0;i<14;i++)walk(p,dir,0,Math.PI,.1/(1.4*speed),speed)
       assert(Math.abs(p.y+(dir===1?96.10:94.70))<.001&&Math.abs(p.x-u)<.001&&clear(p.x,p.y,'C'))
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
console.log('Two bath bodies, four rolled rims, both sweeps and six bedroom returns passed')
