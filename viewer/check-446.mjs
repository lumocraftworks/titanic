// Compare the installed E-1/E-2 fittings with the seven entrance trials.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BoxGeometry,BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {hinge,measure} from './fixture-audit.mjs'
import {nav,clear,floor,useDoorCollision,shortcuts,views} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const parts=[[],[]],staticFaces=[]
for(const pack of ['bridge','fine-bridge','shell']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!/(\.LowerLeaf\.|\.Berth416\.|\.E44[1246]|^shell\.(deck|chalk|iron)$)/.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material))return
   const v=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<v.length;i+=9){
     if(name.includes('.E446')){
       parts[name.includes('Dressing')?0:1].push(...v.subarray(i,i+9))
       continue
     }
     const x=(v[i]+v[i+3]+v[i+6])/3,s=(v[i+2]+v[i+5]+v[i+8])/3
     if(x<6||x>13||s<14||s>21)continue
     const h=(v[i+1]+v[i+4]+v[i+7])/3-floor(x,-s,'E')
     if(h>.035&&h<2.5)staticFaces.push(...v.subarray(i,i+9))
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
function door(number){
 const leaf=sys.leaves.find(d=>d.label==='E Deck · E-'+number),v=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===leaf)v.push(...original.subarray(r.start,r.end))
 return [leaf,mesh(v)]
}
const near=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
const fixed=mesh(staticFaces),rows=nav.fit446
assert.equal(rows.length,2)
const gaps=[],swings=[]
let walks=0
useDoorCollision(sys.blocks)
try{
 for(const [i,[id,kind,x,s,w,d,face]] of rows.entries()){
   const [leaf,panel]=door(i+1),item=mesh(parts[i])
   assert.equal(id,'E-'+(i+1))
   assert.deepEqual([kind,face],i?['Washstand','door']:['Dressing table','in'])
   const plan=i?[9.910,10.658,15.8456,16.3306]:[8.805,9.195,17.460,18.170]
   item.computeBoundingBox()
   const {min,max}=item.boundingBox
   for(const edges of [[min.x,max.x,min.z,max.z],[x-w/2,x+w/2,s-d/2,s+d/2]])
     edges.forEach((v,j)=>near(v,plan[j]))
   near(max.y-floor(x,-s,'E'),i?1.888:.779)
   const feet=new Set(),v=parts[i]
   for(let k=0;k<v.length;k+=3){
     const h=v[k+1]-floor(v[k],-v[k+2],'E')
     if(h<.02){
       near(h,-.002)
       feet.add([Math.sign(v[k]-x),Math.sign(v[k+2]-s)].join())
     }
   }
   assert.equal(feet.size,4)
   assert(!clear(x,-s,'E'))
   gaps.push(measure(item,fixed))
   swings.push(Math.min(...Array.from({length:181},(_,k)=>measure(item,panel,hinge(leaf,k)))))
   assert(gaps[i]>.015&&swings[i]>.65,[id,gaps,swings])
   const path=nav.lowerPaths.find(p=>p[0][0]===6.85&&p[0][1]===19.90&&Math.abs(p[1][0]-leaf.x)<.001)
   assert.deepEqual(path.at(-1),[i?10.535:8.565,18.05,'E'])
   const steps=[...path,...(i?[[10.535,16.60,'E'],[10.915,16.60,'E'],[10.915,16.25,'E']]:[[8.565,16.75,'E']])]
   sys.set(leaf,true);sys.advance(1)
   for(const speed of [1,3,6])for(const hz of [20,30,35,60,90,120])for(const reverse of [false,true]){
     const route=steps.slice()
     if(reverse)route.reverse()
     const [x0,s0,level]=route.shift(),p={x:x0,y:-s0,level}
     assert(clear(x0,-s0,level))
     for(let n=0;route.length;n++){
       const result=stepRoute(p,route,1/hz,speed,sys)
       assert(n<2500&&!result.blocked&&!result.to,[id,speed,hz,reverse])
     }
     walks++
   }
   sys.set(leaf,false);sys.advance(1)
 }
}finally{useDoorCollision(null)}
assert.equal(walks,72)
for(const key of ['ETABLE446','EBASIN446','EBED416A','EBED416B']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(level==='E'&&clear(x,y,level),key)
}
assert(!clear(10.535,-16.25,'E')&&clear(10.915,-16.25,'E'))
// Check the current near-door limits across the aisle, even without jambs.
// 4 is an unsupported comparison only. 6 places the table beside berth 1.
const trials=[]
for(const n of [4,6,8,10,17,19,21]){
 const [leaf,panel]=door(n),id='E-'+n
 const beds=[...nav.fit416,...nav.fit436].filter(r=>r[0]===id)
 const l=beds[0][2]+beds[0][4]/2
 const [,,x3,,w3]=[6,10,21].includes(n)?nav.fit441.find(r=>r[0]===id&&r[6]==='in'):beds[1]
 const r=x3-w3/2,wb=n===10||n===19
 const w=wb?.748:.710,d=wb?.485:.390,h=wb?1.888:.779
 assert(r-l<w+leaf.w)
 const x=n===6?l+.02+w/2:r-.02-w/2,s=leaf.s+leaf.ds*(.08+d/2)
 const geo=new BoxGeometry(w,h-.04,d).translate(x,floor(x,-s,'E')+(h+.04)/2,s)
 geo.clearGroups()
 geo.boundsTree=new MeshBVH(geo)
 assert(Array.from({length:181},(_,i)=>i).some(i=>measure(geo,panel,hinge(leaf,i))<.0001),id)
 trials.push([id,Math.round(1000*((n===6?leaf.x-l:r-leaf.x)-leaf.w/2))])
}
console.log('446 · E-1 and E-2', {gaps,swings,walks,trials})
