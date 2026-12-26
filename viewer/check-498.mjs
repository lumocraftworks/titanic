// C cupboard fronts, including both grips. See 494 for entrance interaction.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group,Matrix4} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,clear,walk,travelSpeed,floor,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {assets} from './sections.js'

const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles),group=new Group()
const singles=[45,47,49,51,53,52,54,56,58,60].map(i=>'C-'+i)
const doctor='Starboard doctor'
const list=sys.leaves.filter(d=>d.family==='PressLeaf').map(d=>{
 const name=d.label.replace(/ wardrobe$/,'')
 const room=nav.fit28.filter(f=>f[0]===name)
 const replay=singles.includes(name)?'Seat':name==='C-50'||name===doctor?'Desk':null
 return {d,name,box:room.find(f=>f[1]==='Press'),prior:room.find(f=>f[1]===replay),v:[],body:[],contact:[]}
})
assert.equal(list.length,302)
const fitting=/\.(Cabin\.|Accommodation\.[^.]+\.C\.|Joinery(?:243|248|252)\.|Basin248\.|CabinGear226\.|Heater(?:183|187)\.|Rack252\.|TeaTable242\.|Wardrobe285\.|BasinMirror\.|Basket\d+\.|Lamp\d+\.|Call\d+\.|Closet221\.|CaneBinding242\.|Dresser195\.|Guard252\.|Sideboard258\.|Return18[37]\.)/
for(const pack of assets){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   if(name.includes('.PressLeaf.')){
     assert(sys.bind(group,name,o.geometry.clone().applyMatrix4(o.matrixWorld),o.material))
     return
   }
   if(!fitting.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   // Retain enough depth for the former chair position in the replay.
   const near=list.filter(({d})=>min.x<d.hx+2.1&&max.x>d.hx-2.1&&min.z<d.hs+2.1&&max.z>d.hs-2.1&&max.y>d.z-.3&&min.y<d.z+2.25)
   if(!near.length)return
   const pos=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<pos.length;i+=9){
     const x0=Math.min(pos[i],pos[i+3],pos[i+6]),x1=Math.max(pos[i],pos[i+3],pos[i+6])
     const s0=Math.min(pos[i+2],pos[i+5],pos[i+8]),s1=Math.max(pos[i+2],pos[i+5],pos[i+8])
     const y0=Math.min(pos[i+1],pos[i+4],pos[i+7]),y1=Math.max(pos[i+1],pos[i+4],pos[i+7])
     const inside=([,,x,s,w,h])=>x0>x-w/2-.001&&x1<x+w/2+.001&&s0>s-h/2-.001&&s1<s+h/2+.001
     for(const {d,box,prior,v,body,contact} of near){
       if(x0>d.hx+2.1||x1<d.hx-2.1||s0>d.hs+2.1||s1<d.hs-2.1||y0>d.z+2.25||y1<d.z-.3)continue
       const tri=pos.subarray(i,i+9)
       if(name.includes('.Accommodation.Press.')&&inside(box))body.push(...tri)
       else v.push(...tri)
       if(prior&&name.includes('.Cabin.')&&inside(prior))contact.push(...tri)
     }
   }
 })
}
function mesh(v){
 assert(v.length)
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}

let former=0,tested=0,midpoints=0
for(const {d,name,v,body,contact,prior} of list){
 const p=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)p.push(...original.subarray(r.start,r.end))
 assert.equal(p.length/9,64)
 assert.equal(body.length/9,84,d.label)
 // At angle t outward projection is a*cos(t) + b*sin(t), where a
 // starts at least -28 mm and b (along the panel) is nonnegative.
 const out=(x,s)=>((x-d.hx)*d.us-(s-d.hs)*d.ux)*d.turn
 for(let i=0;i<body.length;i+=3)assert(out(body[i],body[i+2])<-.03546,d.label)
 d.radius=0
 for(let i=0;i<p.length;i+=3){
   const x=p[i],s=p[i+2]
   assert(out(x,s)>-.02803&&(x-d.hx)*d.ux+(s-d.hs)*d.us>-.00003,d.label)
   assert(p[i+1]>d.z-.20&&p[i+1]<d.z+2.15)
   d.radius=Math.max(d.radius,Math.hypot(x-d.hx,s-d.hs))
 }
 assert(d.radius<.5)
 const panel=mesh(p)
 if(v.length){
   tested++
   const furniture=mesh(v)
   // Half-degree units, recursively bound the motion between samples.
   function certify(mid,width,depth){
     midpoints++
     const chord=2*d.radius*Math.sin(width*Math.PI/720)
     if(beyond(furniture,panel,hinge(d,mid),.0101+chord))return
     if(depth>=12)throw Error([name,mid/2,measure(furniture,panel,hinge(d,mid))])
     certify(mid-width/2,width/2,depth+1)
     certify(mid+width/2,width/2,depth+1)
   }
   certify(90,90,0)
 }
 if(prior){
   const other=mesh(contact)
   // Recover the former press-to-chair offset or the former near desk edge.
   // The C-50 replay uses just that edge, not the old desk's far end.
   const revert=new Matrix4().makeTranslation(name===doctor?-.036:name==='C-50'?.235:0,0,singles.includes(name)?1.237:0)
   let first=null
   for(let j=0;j<=180;j++){
     const t=revert.clone().multiply(hinge(d,j))
     if(!beyond(other,panel,t,.00001)){first=j/2;break}
   }
   if(first!==null)former++
   assert.equal(first,singles.includes(name)?22.5:name==='C-50'?(d.s>25.785?28:null):(d.s<156.105?66:null),name)
 }
}
assert.equal(tested,301)
assert.equal(former,22)
console.log('498 · C cupboard fronts',{tested,midpoints,former})

const [ ,X,Y,,,K]=views[shortcuts.indexOf('PRESS498')]
assert(K==='C'&&X===3.95&&Y===-28.012&&clear(X,Y,K))
let visits=0
useDoorCollision(sys.blocks)
try{
 const eye=({x,y})=>({x,y:floor(x,y,'C')+1.55,z:-y})
 function operate(name,pos){
   assert(clear(pos.x,pos.y,'C'),name)
   const pair=list.filter(t=>t.name===name).map(t=>t.d)
   assert.equal(pair.length,2)
   // Press leaves don't block the walking capsule. Require the eye to
   // be outside both swept cylinders with the full 210 mm body radius.
   for(const d of pair)assert(Math.hypot(pos.x-d.hx,-pos.y-d.hs)>d.radius+.21,name)
   const e=eye(pos)
   const target=pair.find(d=>{
     const r=Math.hypot(d.x-e.x,d.s-e.z)
     return sys.target(e,{x:(d.x-e.x)/r,z:(d.s-e.z)/r},'C')===d
   })
   assert(target,name)
   for(const open of [true,false]){
     assert(sys.set(target,open,e))
     sys.advance(1,e)
     assert(pair.every(d=>d.progress===Number(open)))
   }
 }
 for(const name of [...singles,'C-50',doctor]){
   const [,a,b]=nav.accommodation.find(t=>t[0]===name)
   const pos=name===doctor?{x:5.668,y:-156.855}:name==='C-50'?{x:-4.07,y:-24.935}:{x:Math.sign(list.find(t=>t.name===name).d.x)*X,y:-(a+b)/2}
   operate(name,pos)
 }
 for(const speed of [1,3,6]){
   const pos={x:5.65,y:-26.90,level:'C'}
   const door=sys.target(eye(pos),{x:-1,z:0},'C')
   assert.equal(door?.label,'C-45')
   assert(sys.set(door,true,eye(pos)))
   sys.advance(1)
   function go(x,y){
     const dx=x-pos.x,dy=y-pos.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(dt*60)
     for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,dy),dt/n,speed)
     assert(pos.level==='C'&&Math.hypot(pos.x-x,pos.y-y)<.001,[speed,pos.x,pos.y])
   }
   go(X,-26.90)
   go(X,Y)
   operate('C-45',pos)
   go(X,-26.90)
   go(5.65,-26.90)
   assert(sys.set(door,false,eye(pos)))
   sys.advance(1)
   visits++
 }
}finally{useDoorCollision(null)}
assert.equal(visits,3)
console.log('498 · twelve paired operations and three C-45 returns')
