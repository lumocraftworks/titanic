// G Deck, beside No. 2. Inspect the actual door batches including moving trim.
// Recreate the former contacts in memory without altering the exported assets.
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
const doors=sys.leaves.filter(d=>d.label==='G Deck · Forward third-class cabin')
const beds=nav.thirdBerths59.filter(([k,x,s])=>k==='g'&&s>0&&s<6.56)
const shifted=([,x,s])=>x>0&&(s>4||s>1.7&&s<3)
const height=(x,s)=>floor(x,-s,'g')
const [ ,X,Y,,,level]=views[shortcuts.indexOf('GBUNK470')]
near(X,6.20);near(-Y,2.89);assert(level==='g'&&clear(X,Y,level))
assert.equal(doors.length,6)
assert.equal(beds.length,8)
assert.equal(beds.filter(shifted).length,2)
const verts=new Map(beds.map(row=>[row,[]]))
const roomMeshes=[]
for(const pack of ['well','fine-well','shell']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh)return
   if(/^shell\.(chalk|deck)$|^well\.ThirdBerth59\.iron$/.test(name)){
     o.material.side=DoubleSide
     o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
     o.raycast=acceleratedRaycast
     roomMeshes.push(o)
   }
   if(!/(LowerLeaf|ThirdBerth59|BerthEdge104)\./.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material)||name.includes('LowerLeaf'))return
   const pos=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<pos.length;i+=9){
     const r=pos.subarray(i,i+9),x=(r[0]+r[3]+r[6])/3,s=(r[2]+r[5]+r[8])/3,y=(r[1]+r[4]+r[7])/3
     if(Math.abs(x)>7.68||Math.abs(x)<4.95||s<-.78||s>6.56||Math.abs(y-height(x,s)-.9)>1.05)continue
     const bed=beds.find(([,u,t])=>Math.abs(u-x)<.98&&Math.abs(t-s)<.335)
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
const previous=[],current=[]
let feet=0
for(const [bed,v] of verts){
 const [,x,s,w,d]=bed
 assert.equal(w,1.95);assert.equal(d,.64)
 assert.equal(v.length,verts.get(beds[0]).length)
 assert(v.length>1500*9)
 current.push(...v)
 const room=nav.lowerRooms.find(([k,a,b,l,r])=>k==='g'&&s>a&&s<b&&x>l&&x<r)
 const [,a,b,l,r]=room
 for(let i=0;i<v.length;i+=3){
   assert(v[i]>l+.037&&v[i]<r-.037&&v[i+2]>a+.037&&v[i+2]<b-.037)
 }
 // The model feet extend 10 mm into the deck to follow the rising floor.
 for(const i of [-1,1])for(const j of [-1,1]){
   const u=x+i*.944,t=s+j*.288,h=height(u,t)
   const underside=distance('well.ThirdBerth59.iron',u,t,h-.08,0,0,1)
   const deck=distance('shell.deck',u,t,h+.08,0,0,-1)
   near(underside,.07,.001);near(deck,.08,.007)
   assert(.16-underside-deck>0)
   feet++
 }
 if(!shifted(bed))continue
 near(s-a,.375)
 near(s-d/2-a-.037,.018)
 near(distance('shell.chalk',x,s,height(x,s)+.82,0,-1,0),.338)
 const rise=height(x,s+.025)-height(x,s)
 for(let i=0;i<v.length;i+=3)previous.push(v[i],v[i+1]+rise,v[i+2]+.025)
}
const furniture=mesh(current),original=mesh(previous)
let sweeps=0,contacts=0
for(const d of doors){
 const v=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
 assert.equal(v.length,668*9)
 const panel=mesh(v)
 for(let j=0;j<=180;j++){
   assert(beyond(furniture,panel,hinge(d,j),.012),[d.x,d.s,j])
   sweeps++
 }
 if(d.s<1.66)continue
 near(measure(furniture,panel,hinge(d,180)),d.x>0?.01689:.01252)
 if(d.x<0)continue
 near(measure(original,panel,hinge(d,179)),.002)
 near(measure(original,panel,hinge(d,180)),0)
 contacts++
}
assert.deepEqual([feet,sweeps,contacts],[32,1086,2])
console.log('470 · G Deck by No. 2',{feet,sweeps,formerContacts:contacts,triangles:current.length/9})
