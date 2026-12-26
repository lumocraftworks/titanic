// Check the starboard alley cases against the exported walls, beds and moving doors.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {hinge,measure,beyond} from './fixture-audit.mjs'
import {nav,clear,floor,useDoorCollision} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

const rows=nav.fit442
assert.equal(rows.length,18)
const group=new Group(),sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const parts=rows.map(()=>[]),fixed=[]
for(const key of ['bridge','fine-bridge','shell']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!/(\.LowerLeaf\.|\.Berth(416|436)\.|\.E44[12]|^shell\.(deck|chalk|iron)$)/.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material))return
   const v=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<v.length;i+=9){
     const u=(v[i]+v[i+3]+v[i+6])/3,t=(v[i+2]+v[i+5]+v[i+8])/3
     if(name.includes('.E442')){
       const n=rows.findIndex(([,kind,x,s,w,d])=>name.includes('E442'+kind.split(' ')[0])&&Math.abs(x-u)<w/2+.001&&Math.abs(s-t)<d/2+.001)
       assert(n>=0,[name,u,t])
       parts[n].push(...v.subarray(i,i+9))
     }else if(u>6&&u<13&&t>14&&t<50&&(v[i+1]+v[i+4]+v[i+7])/3-floor(u,-t,'E')>.035&&(v[i+1]+v[i+4]+v[i+7])/3-floor(u,-t,'E')<2.5)fixed.push(...v.subarray(i,i+9))
   }
 })
}
function mesh(v){
 assert(v.length)
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g)
 return g
}
const frame=mesh(fixed),items=parts.map(mesh)
let gap=1,swing=1,walks=0,blocked=0,detours=0
const inners=[3,5,7,9,16,18,20]
const near=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
useDoorCollision(sys.blocks)
try{
 for(const number of [1,2,...inners]){
   const id='E-'+number,d=sys.leaves.find(d=>d.label==='E Deck · '+id)
   const [,a,b]=nav.lowerRooms.find(r=>r[5]===d.label)
   const j=Math.sign((a+b)/2-d.s),at=t=>d.s+j*t
   const pair=rows.map((r,i)=>r[0]===id?i:-1).filter(i=>i>=0)
   assert.deepEqual(pair.map(i=>rows[i][1]),['Wardrobe',number===1?'Washstand':number===2?'Wardrobe':'Dressing table'])
   const panel=[]
   for(const {ranges,original} of group.userData.doors)for(const r of ranges)if(r.leaf===d)panel.push(...original.subarray(r.start,r.end))
   const leaf=mesh(panel)
   for(const [idx,i] of pair.entries()){
     const [,kind,x,s,w,D,face]=rows[i]
     assert.equal(face,idx===0?'out':number===1?'door':number===2?'in':'out')
     if(number>2){
       near(x-w/2,7.585)
       near(s,at(idx?1.15:.37))
       near(w,idx?.390:.315)
       near(D,idx?.710:.610)
     }
     const item=items[i]
     item.computeBoundingBox()
     const {min,max}=item.boundingBox
     near(min.x,x-w/2);near(max.x,x+w/2)
     near(min.z,s-D/2);near(max.z,s+D/2)
     near(max.y-floor(x,-s,'E'),kind==='Wardrobe'?1.90:kind==='Washstand'?1.888:.779)
     const v=parts[i]
     const feet=new Set()
     for(let k=0;k<v.length;k+=3){
       const h=v[k+1]-floor(v[k],-v[k+2],'E')
       if(h<.02){
         near(h,-.002)
         feet.add([Math.sign(v[k]-x),Math.sign(v[k+2]-s)].join())
       }
     }
     assert.equal(feet.size,4,id)
     assert(!clear(x,-s,'E'))
     gap=Math.min(gap,measure(item,frame),measure(item,items[pair[1-idx]]))
     for(let k=0;k<=180;k++){
       const m=hinge(d,k)
       if(!beyond(item,leaf,m,Math.min(swing,.15)))swing=Math.min(swing,measure(item,leaf,m))
     }
   }
   const guide=nav.lowerPaths.find(path=>path[0][0]===6.85&&Math.abs(path[0][1]-d.s)<.5&&Math.abs(path[1][0]-d.x)<.001&&Math.sign(path.at(-1)[1]-d.s)===j)
   assert(guide,id)
   sys.set(d,true);sys.advance(1)
   for(const speed of [1,3,6])for(const reverse of [false,true]){
     function walk(points,trial){
       useDoorCollision(trial?(x,s,k)=>sys.blocks(x,s,k)||
         (k==='E'&&x>8.43-.21&&x<9.242+.21&&j*(at(b-a)-s)<.565+.21&&j*(at(b-a)-s)>.080-.21):sys.blocks)
       const path=points.slice()
       if(reverse)path.reverse()
       const [x,s,level]=path.shift(),p={x,y:-s,level}
       for(let n=0;path.length&&n<600;n++){
         if(stepRoute(p,path,1/35,speed).blocked)return false
       }
       return !path.length
     }
     assert(walk(guide,false),[id,speed,reverse])
     walks++
     if(number<=2)continue
     // In-memory comparison only. Same 812 by 485 mm washstand as E-1.
     const light=guide.at(-1)[1]
     assert(!walk(guide,true),id)
     blocked++
     const other=[...guide.slice(0,-2),[8.57,at(2.74),'E'],[9.46,at(2.84),'E'],[9.46,light,'E'],guide.at(-1)]
     assert(walk(other,true),[id,speed,reverse])
     detours++
     assert(Math.abs(light-at(b-a))<.565&&Math.abs(light-at(b-a))>.080)
   }
   useDoorCollision(sys.blocks)
   sys.set(d,false);sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log({gap,swing,walks,blocked,detours})
assert(gap>.015&&swing>.040)
