import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'

const parts=new Map()
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const doors=sys.leaves.filter(d=>d.label==='G Deck · Third-class room by court'&&Math.abs(d.s-14.685)<.0001)
for(const d of doors){d.furniture=[];d.fixed=[];d.wall=[]}
for(const pack of ['shell','bow','fine-bow','well','fine-well','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh)return
   if(name==='shell.deck'||name.startsWith('bow.ForwardBerth478.')||name.startsWith('bow.ForwardEdge478.')){
     o.material.side=DoubleSide
     o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
     o.raycast=acceleratedRaycast
     parts.set(name,o)
   }
   if(!/(LowerLeaf|CabinBunk63|Edge131)\./.test(name)&&name!=='shell.chalk')return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material)){group.userData.doors.at(-1).source=name;return}
   const pos=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<pos.length;i+=9){
     const r=pos.subarray(i,i+9),x=(r[0]+r[3]+r[6])/3,s=(r[2]+r[5]+r[8])/3
     for(const d of doors) {
       if(Math.max(r[1],r[4],r[7])<d.z-.02||Math.min(r[1],r[4],r[7])>d.z+2.08)continue
       if(name.includes('FixedJamb')&&Math.abs(s-d.s)<.17&&Math.abs(x-d.x)<.5)d.fixed.push(...r)
       else if(name==='shell.chalk'&&Math.min(r[0],r[3],r[6])<d.hx+1&&Math.max(r[0],r[3],r[6])>d.hx-1&&Math.min(r[2],r[5],r[8])<d.hs+1&&Math.max(r[2],r[5],r[8])>d.hs-1)d.wall.push(...r)
       else if(!name.includes('Leaf')&&name!=='shell.chalk'&&Math.abs(x-d.x-.803)<.32&&Math.abs(s-15.7475)<.98)d.furniture.push(...r)
     }
   }
 })
}
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
for(const d of doors){
 const p=[],f=d.fixed,counts={}
 for(const {ranges,original,source} of group.userData.doors)for(const range of ranges)
   if(range.leaf===d){
     p.push(...original.subarray(range.start,range.end))
     counts[source]=(counts[source]??0)+(range.end-range.start)/9
     if(source==='well.LowerLeaf.iron'){
       // The first 68 faces belong to the reverse grip. The three
       // six-sided barrels that follow must rotate about their centres.
       for(let j=0;j<3;j++){
         const first=range.start+(68+20*j)*9
         for(let i=first;i<first+20*9;i+=3)
           assert(Math.abs(Math.hypot(original[i]-d.hx,original[i+2]-d.hs)-.009)<.00001)
       }
     }
   }
 assert.deepEqual(counts,{'shell.LowerLeaf.deck':12,'well.LowerLeaf.iron':184,
   'well.LowerLeaf.deck':120,'well.Detail.DoorTrim.LowerLeaf.iron':152,'well.Detail.DoorTrim.LowerLeaf.port':200})
 assert.equal(p.length,668*9)
 assert.equal(f.length,48*9)
 const panel=mesh(p),frame=mesh(f),fixture=mesh(d.furniture),wall=mesh(d.wall)
 let min=.12,minFi=.2,minWall=.2,body=2,eye=2
 for(let j=0;j<=180;j++){
   const H=hinge(d,j)
   for(const [m,k] of [[fixture,'f'],[frame,'j'],[wall,'w']]){
     const bound=k==='f'?min:k==='j'?minFi:minWall
     if(beyond(m,panel,H,bound-.00001))continue
     const dist=measure(m,panel,H)
     if(k==='f')min=dist
     if(k==='j')minFi=dist
     if(k==='w')minWall=dist
   }
   if(j===180){
     const x=d.x+.136,t=15.30
     for(let i=0;i<p.length;i+=9){
       const q=[0,3,6].map(k=>new Vector3(p[i+k],p[i+k+1],p[i+k+2]).applyMatrix4(H))
       let u=Math.min(...q.map(a=>a.x)),a=Math.min(...q.map(a=>a.z)),b=Math.max(...q.map(a=>a.z))
       body=Math.min(body,u-d.x)
       eye=Math.min(eye,Math.hypot(Math.max(0,u-x),Math.max(0,a-t,t-b)))
     }
   }
 }
 assert(min>.086&&minFi>.0019&&minWall>.006&&measure(fixture,frame)>.064)
 assert(body>.324&&eye>.228)
 console.log('Court return',{x:d.x,bed:min,body,eye,jamb:minFi,wall:minWall})
}

assert.equal(doors.length,2)
useDoorCollision(sys.blocks)
let trips=0
for(const d of doors){
 assert(!clear(d.x,-d.s,'g'))
 sys.set(d,true);sys.advance(1)
 for(const speed of [1,3,6])for(const sign of [1,-1]){
   const p={x:d.x,y:sign===1?-14.235:-15.94,level:'g'}
   const dt=1.705/travelSpeed(speed),n=Math.ceil(dt*30)
   for(let j=0;j<n;j++)walk(p,1,0,sign===1?Math.PI:0,dt/n,speed)
   assert(p.level==='g'&&Math.hypot(p.x-d.x,p.y+(sign===1?15.94:14.235))<.001)
   trips++
 }
 sys.set(d,false);sys.advance(1)
}
useDoorCollision(null)
const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
function hit(name,x,s,h,sign){
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(0,sign,0),0,.45)
 ray.firstHitOnly=true
 return ray.intersectObject(parts.get(name),false)[0]?.distance
}
let feet=0,tiers=0
assert.equal(nav.fit478.length,12)
for(let i=0;i<6;i++){
 const [k,a,b,l,r]=nav.lowerRooms[346+i]
 assert.equal(k,'g')
 const frames=nav.fit478.filter(([K,x,s])=>k===K&&x>l&&x<r&&s>a&&s<b)
 assert.equal(frames.length,[3,2,1,1,2,3][i])
 for(const [,x,s,w,h] of frames){
   const transverse=w>h
   near(Math.min(w,h),.59);near(Math.max(w,h),1.95)
   if(transverse){
     assert(i===0||i===5)
     near(x,(l+r)/2);near(s-a,.355)
   }else{
     near(Math.min(x-l,r-x),.347)
     near(s,frames.length===3?-7.135:-7.46)
   }
   assert(x-w/2>l+.037&&x+w/2<r-.037&&s-h/2>a+.037&&s+h/2<b-.037)
   const side=x<(l+r)/2?1:-1
   const z=floor(x,-s,k)
   assert(!clear(x,-s,k))
   for(const t of [.33,1.23]){
     const dx=transverse?Math.sign(x)*.715:0,ds=transverse?0:-.715
     near(hit('bow.ForwardBerth478.chalk',x+dx,s+ds,z+t+.35,-1),.075,.001)
     near(hit('bow.ForwardBerth478.chalk',x-dx,s-ds,z+t+.35,-1),.172,.001)
     near(hit('bow.ForwardEdge478.deck',x+(transverse?0:side*.271),s+(transverse?.271:0),z+t+.35,-1),.112,.001)
     tiers++
   }
   for(const U of [-.263,.263])for(const V of [-.943,.943]){
     const u=transverse?V:U,v=transverse?U:V
     const H=floor(x+u,-s-v,k)
     const foot=hit('bow.ForwardBerth478.iron',x+u,s+v,H-.08,1)
     const deck=hit('shell.deck',x+u,s+v,H+.08,-1)
     near(foot,.072,.001);near(deck,.08,.007)
     assert(foot+deck<.16)
     feet++
   }
 }
}
assert.equal(feet,48);assert.equal(tiers,24)
console.log('478 · G Deck abaft B and aft court doors',{trips,feet,tiers})
