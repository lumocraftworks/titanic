import assert from 'node:assert/strict'
import {nav,zone,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {routes326} from './routes326.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>d.study===326)
const paths=routes326(nav)
assert.equal(doors.length,9)
assert.equal(paths.length,27)
let walks=0
useDoorCollision(sys.blocks)
try{
 for(const [i,d] of doors.entries()){
   assert.equal(d.label,nav.rooms326[i][0])
   assert(!clear(d.x,-d.s,'d'))
   sys.set(d,true)
   sys.advance(1)
   assert(clear(d.x,-d.s,'d'))
   for(const path of paths.slice(i*3,i*3+3))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
     const [[x,s,level],...steps]=route.map(p=>[...p])
     const p={x,y:-s,level}
     for(let j=0;steps.length&&j<900;j++)assert(!stepRoute(p,steps,.044,speed).blocked,JSON.stringify([d.label,p,steps]))
     assert(!steps.length)
     walks++
   }
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log(walks,'directed bedroom and fixture walks')
// Check the physical clearances independently of the collision rectangles.
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'

const fits=nav.fit326,counts=fits.map(()=>0)
assert.equal(fits.length,45)
const mirrors=nav.mirrors220.filter(v=>v.family==='D Deck inner washstand')
assert.equal(mirrors.length,9)
for(const [name,a,b,l,r,wall,s] of nav.rooms326){
 const room=atlas.spaces.find(o=>o.name===name&&o.deck==='D')
 assert.deepEqual(room.box,[a,b,l,r])
 const gate=atlas.links.find(g=>g.name===name&&g.spaces.includes(room.id))
 assert(gate&&gate.spaces.includes(wall<0?'D007':'D008'))
 assert.equal(mirrors.filter(({center:[x,y,z]})=>l<x&&x<r&&a<z&&z<b).length,1)
 const group=fits.filter(v=>v[0]===name)
 assert.equal(new Set(group.map(v=>v[1])).size,5)
 for(const [,kind,x,t,w,d] of group){
   assert(x-w/2>l&&x+w/2<r&&t-d/2>a&&t+d/2<b)
   assert(!clear(x,-t,'d'))
 }
}
const meshes=[]
for(const file of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||o.userData.name?.includes('InnerLeaf326'))return
   o.geometry.computeBoundingBox()
   const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.max.z<26||box.min.z>45||box.min.x>6||box.max.x< -6||box.min.y>-2||box.max.y< -10)return
   if(o.userData.name?.includes('.D326')){
     const kind=o.userData.name.split('.')[1].slice(4)
     const pos=o.geometry.attributes.position
     for(let n=0;n<pos.count;n++){
        const p=new Vector3().fromBufferAttribute(pos,n).applyMatrix4(o.matrixWorld)
        const i=fits.findIndex(([,label,x,s,w,d])=>label.replace(' ','')===kind&&Math.abs(x-p.x)<w/2+(kind==='Wardrobe'?.047:.023)&&Math.abs(s-p.z)<d/2+.023)
        assert(i>=0,JSON.stringify([kind,p]))
        counts[i]++
        for(const d of doors){
           const dx=(p.x-d.hx)*d.us*d.turn,ds=(p.z-d.hs)*d.us
           if(dx<-.07||ds<-.07)continue
           assert(Math.hypot(dx,ds)>d.w+.045,JSON.stringify([p,d.label,kind]))
        }
     }
     return
   }
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.material.side=DoubleSide
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}

assert(counts.every(n=>n>0),counts)
console.log(counts.reduce((a,b)=>a+b),'vertices checked against nine sweeps')
let samples=0,minimum=Infinity
for(const d of doors){
 const [a,b,l,r]=atlas.spaces.find(t=>t.name===d.label&&t.deck==='D').box
 for(let i=0;i<=12;i++)for(let j=0;j<=12;j++){
   const x=l+.32+(r-l-.64)*i/12,s=a+.32+(b-a-.64)*j/12
   const y=floor(x,-s,'d')
   const hit=k=>new Raycaster(new Vector3(x,y+.12,s),new Vector3(0,k,0),0,4).intersectObjects(meshes,false)[0]
   const down=hit(-1),up=hit(1)
   assert(down&&Math.abs(down.distance-.12)<.006&&up&&up.distance+.12>2.1,JSON.stringify([x,s,down?.distance,up?.distance,up?.object.userData.name]))
   minimum=Math.min(minimum,up.distance+.12)
   samples++
 }
}
console.log(walks,'bedroom walks,',samples,'supports and overheads, minimum',minimum)
