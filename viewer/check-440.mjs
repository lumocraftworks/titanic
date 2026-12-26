// White Star 004. Compare the seven outer tandem rooms in entrance coordinates.
import before from './branch439-baseline.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,Float32BufferAttribute,Group,Matrix4} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor} from './walk.js'
import {doorSystem} from './doors.js'
import {beyond,hinge,measure} from './fixture-audit.mjs'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const beds=[],jambs=[]
for(const key of ['bridge','fine-bridge','shell']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!/[.](LowerLeaf|Berth416|Berth436)[.]/.test(name))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,geo,o.material))return
   const v=(geo.index?geo.toNonIndexed():geo).attributes.position.array
   if(name.includes('.Berth'))beds.push(...v)
   else if(name.includes('.FixedJamb.'))for(let i=0;i<v.length;i+=9){
     if(v[i]>9.62&&v[i+1]<-6&&v[i+1]>-11&&v[i+2]>20&&v[i+2]<46)jambs.push(...v.subarray(i,i+9))
   }
 })
}
function mesh(v){
 assert(v.length>90)
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(v,3))
 geo.boundsTree=new MeshBVH(geo)
 return geo
}
const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const fixed=mesh(beds),margin=measure(fixed,mesh(jambs))
assert(margin>.008,margin)
const frames=n=>[...n.fit416,...n.fit436]
const results=[]
for(const [n,gate,x,shift] of [[4,1756,10.813,.087],[6,1764,11.1,0],[8,1766,11.035,.065],
  [10,1771,11.1,0],[17,1773,11.035,.065],[19,1775,11.1,0],[21,1777,11.1,0]]){
 const room='E-'+n,label='E Deck · '+room
 const d=sys.leaves.find(l=>l.label===label),prev=before.doors.find(l=>l.label===label)
 const j=[6,10,19].includes(n)?-1:1
 const far=n===19||shift>0
 near(d.x,x);near(prev.x-d.x,shift);near(prev.hx-d.hx,shift)
 near(prev.s,d.s);near(d.w,prev.w)
 assert.equal(atlas.links[gate-1].name,label)
 assert.equal(atlas.links[gate-1].points[0][2],x)
 const third=o=>frames(o).find(([id,no])=>id===room&&no===3)
 const [,,X,S,w,h]=third(nav)
 near(w,.741);near(h,1.974)
 near((S-d.s)*j-h/2,far?.22:.88)
 near((third(before)[3]-S)*j,far?.66:0)
 near(X-third(before)[2],n===4?.022:0)
 const [,,u,t,,depth]=nav.fit441.find(([id,k,a])=>id===room&&k==='Wardrobe'&&a>11)
 assert(u>X-.30)
 near(j*(t-d.s)-depth/2,far?2.31:.11)
 const feet=new Set()
 for(let i=0;i<beds.length;i+=3){
  const [a,b,c]=beds.slice(i,i+3)
  if(Math.abs(Math.abs(X-a)-w/2)>.0001||Math.abs(Math.abs(S-c)-h/2)>.0001)continue
  if(Math.abs(b-floor(a,-c,'E')+.003)<.004)feet.add([Math.sign(X-a),Math.sign(S-c)].join())
 }
 assert.equal(feet.size,4,room)
 const v=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
 const leaf=mesh(v)
 let gap=Infinity,collision=false
 for(let i=0;i<=180;i++){
   const m=hinge(d,i)
   if(!beyond(fixed,leaf,m,Math.min(gap,.3)))gap=Math.min(gap,measure(fixed,leaf,m))
   if(shift&&!collision)collision=!beyond(fixed,leaf,new Matrix4().makeTranslation(shift,0,0).multiply(m),.0001)
 }
 assert.equal(collision,shift>0,room)
 assert(Number.isFinite(gap)&&gap>.014,[room,gap])
 results.push([room,Math.round(gap*10000)/10])
}
console.log('440 · 28 shoes, 1267 swing samples. Clearances in mm',results,'jamb',margin*1000)
