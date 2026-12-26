// G Deck, beside No. 2. Inspect the actual door batches including moving trim.
// Study 482 replaces the old six straight bays with four rooms each side.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const doors=sys.leaves.filter(d=>d.label==='G Deck · Forward third-class cabin'||d.label==='G Deck · Third-class cabin beside stair')
const beds=[...nav.fit482,...nav.fit484]
const height=(x,s)=>floor(x,-s,'g')
const [ ,X,Y,,,level]=views[shortcuts.indexOf('GBUNK470')]
near(X,7.10);near(-Y,1.46);assert(level==='g'&&clear(X,Y,level))
assert.equal(doors.length,9)
assert.equal(beds.length,21)

const verts=new Map(beds.map(row=>[row,[]]))
const roomMeshes=[]
for(const pack of ['well','fine-well','bow','fine-bow','shell']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh)return
   if(/^shell\.(chalk|deck)$|^(well\.HatchBerth482|bow\.StairBerth484)\.iron$/.test(name)){
     o.material.side=DoubleSide
     o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
     o.raycast=acceleratedRaycast
     roomMeshes.push(o)
   }
   if(!/(LowerLeaf|HatchBerth482|HatchEdge482|StairBerth484|StairEdge484)\./.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material)||name.includes('LowerLeaf'))return
   const pos=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<pos.length;i+=9){
     const r=pos.subarray(i,i+9),x=(r[0]+r[3]+r[6])/3,s=(r[2]+r[5]+r[8])/3,y=(r[1]+r[4]+r[7])/3

     const bed=beds.find(([,u,t,w,h])=>Math.abs(u-x)<w/2+.001&&Math.abs(t-s)<h/2+.001)
     assert(bed,[name,x,s,y])
     verts.get(bed).push(...r)
   }
 })
}
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
function distance(name,x,s,z,dx,ds,dy){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,.6)
 ray.firstHitOnly=true
 return ray.intersectObject(roomMeshes.find(m=>m.userData.name===name),false)[0]?.distance
}
const current=[]
let feet=0
for(const [bed,v] of verts){
 const [,x,s,w,d]=bed
 assert.equal(Math.max(w,d),1.95);assert.equal(Math.min(w,d),.59)
 assert.equal(v.length,verts.get(beds[0]).length)
 assert(v.length>1000*9)
 current.push(...v)
 const room=nav.lowerRooms.find(([k,a,b,l,r])=>k==='g'&&s>a&&s<b&&x>l&&x<r)
 const [,a,b,l,r]=room
 for(let i=0;i<v.length;i+=3){
   assert(v[i]>l+.037&&v[i]<r-.037&&v[i+2]>a+.037&&v[i+2]<b-.037)
 }
 // The model feet extend 8 mm into the deck to follow the rising floor.
 for(const i of [-1,1])for(const j of [-1,1]){
   const u=x+i*(w/2-.032),t=s+j*(d/2-.032),h=height(u,t)
   const underside=distance(s<0?'bow.StairBerth484.iron':'well.HatchBerth482.iron',u,t,h-.08,0,0,1)
   const deck=distance('shell.deck',u,t,h+.08,0,0,-1)
   near(underside,.072,.001);near(deck,.08,.007)
   assert(.16-underside-deck>0)
   feet++
 }
}
const furniture=mesh(current)
let sweeps=0,minimum=.2
for(const d of doors){
 const v=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
 assert.equal(v.length,668*9)
 const panel=mesh(v)
 for(let j=0;j<=180;j++){
   const t=hinge(d,j)
   if(!beyond(furniture,panel,t,minimum))minimum=Math.min(minimum,measure(furniture,panel,t))
   assert(minimum>.010,[d.x,d.s,j,minimum])
   sweeps++
 }
}
assert.deepEqual([feet,sweeps],[84,1629])
console.log('470 · G Deck by No. 2 and stair',{feet,sweeps,minimum,triangles:current.length/9})
