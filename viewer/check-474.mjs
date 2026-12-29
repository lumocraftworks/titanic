// Check third-class sleeping-room leaves against the exported fittings. Include
// the depth of the handles and trim on both faces, not just the leaf centreline.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
// Retain the eleven starboard rooms in the mechanical checks.
const cabin=/third-class.*(cabin|berth|room|pair)|After starboard cabin bay/i
const census=nav.lowerRooms.flatMap(([k,,,,,label],i)=>cabin.test(label)?[i+1]:[])
const aft=new Set([...nav.rooms370,...nav.rooms374].map(([label])=>label))
const doors=sys.leaves.filter(d=>cabin.test(d.label)&&['LowerLeaf','TandemLeaf331'].includes(d.family))
const list=doors.map(d=>{
 const id=d.level==='V'?d.label:nav.lowerRooms.findIndex(([k,a,b,l,r,label])=>
   d.level===k&&d.label===label&&d.x>l-.001&&d.x<r+.001&&d.s>a-.001&&d.s<b+.001)+1
 assert(id,d.label)
 return {id,d,v:[]}
})
assert.deepEqual(new Set(list.map(t=>t.id)),new Set([...census,...aft]))
assert.equal(list.length,143)
const parts=new Map()
const fitting=/\.(ThirdBerth59|BerthEdge\d+|ThirdWash59|WashMount\d+|CabinBunk63|CabinLocker63|BasinMirrorWash63|Edge1(24|29|31|34)|CabinEdge180|AftBerth159|AftEdge159|SternBerth181|SternEdge181|Berth37[04]|BasinMirror37[04]|Central(Berth|Edge)474|Forward(Berth|Edge)478|Hatch(Berth|Edge)482|Stair(Berth|Edge)484|Casing(Berth|Edge)492|Permanent(Berth|Edge|Wash|Mount)496)\./
const names=new Set()
for(const region of ['shell','bow','well','bridge','amidships','after','stern']){
 for(const pack of region==='shell'?[region]:[region,'fine-'+region]){
   const b=readFileSync('dist/form/'+pack+'.glb')
   const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
   scene.updateMatrixWorld(true)
   scene.traverse(o=>{
     if(!o.isMesh)return
     const name=o.userData.name??''
     if(name==='shell.deck'||name.startsWith('bow.Central')){
       o.material.side=DoubleSide
       o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
       o.raycast=acceleratedRaycast
       parts.set(name,o)
     }
     if(/\.(LowerLeaf|TandemLeaf331)\./.test(name)){
       if(!name.includes('FixedJamb'))assert(sys.bind(group,name,o.geometry.clone().applyMatrix4(o.matrixWorld),o.material))
       return
     }
     if(!fitting.test(name))return
     names.add(name.split('.')[1])
     const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
     const pos=(g.index?g.toNonIndexed():g).attributes.position.array
     // Reject only whole triangles outside a box enclosing every pose.
     g.computeBoundingBox()
     const {min,max}=g.boundingBox
     const near=list.filter(({d})=>min.x<d.hx+1.4&&max.x>d.hx-1.4&&min.z<d.hs+1.4&&max.z>d.hs-1.4&&max.y>d.z-.3&&min.y<d.z+2.25)
     for(let i=0;i<pos.length;i+=9){
       const x0=Math.min(pos[i],pos[i+3],pos[i+6]),x1=Math.max(pos[i],pos[i+3],pos[i+6])
       const s0=Math.min(pos[i+2],pos[i+5],pos[i+8]),s1=Math.max(pos[i+2],pos[i+5],pos[i+8])
       const y0=Math.min(pos[i+1],pos[i+4],pos[i+7]),y1=Math.max(pos[i+1],pos[i+4],pos[i+7])
       for(const {d,v} of near){
         if(x0>d.hx+1.4||x1<d.hx-1.4||s0>d.hs+1.4||s1<d.hs-1.4||y0>d.z+2.25||y1<d.z-.3)continue
         v.push(...pos.subarray(i,i+9))
       }
     }
   })
 }
}
for(const name of ['CabinBunk63','ThirdBerth59','CentralBerth474','CentralEdge474','ForwardBerth478','ForwardEdge478','HatchBerth482','HatchEdge482','StairBerth484','StairEdge484','CasingBerth492','CasingEdge492','PermanentBerth496','PermanentEdge496','PermanentWash496','PermanentMount496','BasinMirrorWash63','ThirdWash59','Berth370','Berth374','Edge131'])assert(names.has(name),name)

function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
const held=[],gaps=[],body=[]
let sweeps=0,distant=0
for(const {d,id,v} of list){
 const p=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)p.push(...original.subarray(r.start,r.end))
 assert.equal(p.length/9,d.family==='LowerLeaf'?668:268,id)
 for(let i=0;i<p.length;i+=3){
   assert(Math.hypot(p[i]-d.hx,p[i+2]-d.hs)<1.30&&p[i+1]>d.z-.20&&p[i+1]<d.z+2.15,id)
 }
 const newBerths=id>=339&&id<=355||id>=177&&id<=179||id>=215&&id<=217
 if(!v.length){assert(!newBerths);distant++;continue}
 const panel=mesh(p),furniture=mesh(v)
 let first=null,gap=Infinity
 for(let j=0;j<=180;j++){
   const t=hinge(d,j)
   sweeps++
   if(beyond(furniture,panel,t,.05))continue
   const distance=measure(furniture,panel,t)
   if(distance<1e-6&&first===null)first=j/2
   gap=Math.min(gap,distance)
 }
 if(first!==null)held.push([id,first])
 else assert(gap>.01,[id,gap])
 if(newBerths){
   gaps.push(gap)
   // At 90° each complete moving triangle must stay on the hinge
   // side of the visitor's 420 mm straight path through the opening.
   assert.equal(Math.abs(d.ux),1)
   let margin=Infinity
   for(let i=0;i<p.length;i+=3){
     const openX=d.hx+d.turn*(p[i+2]-d.hs)
     margin=Math.min(margin,(d.x-openX)*d.ux-.21)
   }
   assert(margin>0,[id,margin])
   body.push(margin)
 }
}
// Study 478 corrects the aft court leaves and adds the six bays abaft B.
assert.deepEqual(held,[])
assert.equal(gaps.length,23)
assert(Math.min(...gaps)>.01)

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const [ ,X,Y,,,level]=views[shortcuts.indexOf('GBED474')]
near(X,-3.07);near(-Y,-4.16);assert(level==='g'&&clear(X,Y,level))
function hit(name,x,s,h,sign){
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(0,sign,0),0,.45)
 ray.firstHitOnly=true
 return ray.intersectObject(parts.get(name),false)[0]?.distance
}
let feet=0,tiers=0
assert.equal(nav.fit474.length,12)
for(let i=0;i<8;i++){
 const [k,a,b,l,r]=nav.lowerRooms[338+i]
 const {d}=list.find(row=>row.id===339+i)
 near(d.w,.675)
 const heads=Math.sign((a+b)/2-d.s)
 const frames=nav.fit474.filter(([K,x,s])=>k===K&&x>l&&x<r&&s>a&&s<b)
 assert.equal(frames.length,[2,1,1,2][i%4])
 for(const [,x,s,w,h] of frames){
   near(w,.59);near(h,1.95);near(s,(a+b)/2)
   near(Math.min(x-l,r-x)-w/2-.037,frames.length===1?.015:.023)
   near(s-a-h/2-.037,.038)
   const side=x<(l+r)/2?1:-1
   const z=floor(x,-s,k)
   assert(!clear(x,-s,k))
   for(const t of [.33,1.23]){
     near(hit('bow.CentralBerth474.chalk',x,s+heads*.715,z+t+.35,-1),.075,.001)
     near(hit('bow.CentralBerth474.chalk',x,s-heads*.715,z+t+.35,-1),.172,.001)
     near(hit('bow.CentralEdge474.deck',x+side*.271,s,z+t+.35,-1),.112,.001)
     tiers++
   }
   for(const u of [-.263,.263])for(const v of [-.943,.943]){
     const H=floor(x+u,-s-v,k)
     const foot=hit('bow.CentralBerth474.iron',x+u,s+v,H-.08,1)
     const deck=hit('shell.deck',x+u,s+v,H+.08,-1)
     near(foot,.072,.001);near(deck,.08,.007)
     assert(foot+deck<.16)
     feet++
   }
 }
}
assert.equal(feet,48);assert.equal(tiers,24)
console.log('474 · Third-class cabin doors',{doors:list.length,distant,sweeps,feet,tiers,minimumNewGap:Math.min(...gaps),bodyMargin:Math.min(...body),held})
