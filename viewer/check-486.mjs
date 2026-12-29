// C room leaves with both grips. Compare against closed cupboard fronts
// and static fittings. Also inspect both moving leaves in the linen press.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,floor,clear,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {assets} from './sections.js'

const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles),group=new Group()
const list=sys.leaves.filter(d=>d.family==='RoomLeaf').map(d=>({d,v:[]}))
assert.equal(list.length,282)
const second=sys.leaves.filter(d=>/^(?:E Deck · Second class$|F Deck · Second-class room$|Second-class cabin )/.test(d.label))
 .map(d=>({d,v:[]}))
assert.equal(second.length,121)
const secondFit=/\.(Cabin\w+63|BasinMirrorWash63|Trim130|Case130|WashMount\d+|SecondFit364|Second365\w+|Second367\w+|Inboard368)\./
const linen='Starboard linen press'
const [,X,Y,yaw,,,]=views[shortcuts.indexOf('LINEN486')]
assert(X===7.63&&Y===-96.55&&yaw===-Math.PI/2&&clear(X,Y,'C'))
// New centres, previous x, measured minimum clearance at the door.
const controls=[
 ['C-38',-12.85,51.55,-12.82,.013406],
 ['C-40',-10.8585,55.61,-10.8435,.016705],
 ['C-42',-12.7885,55.61,-12.7735,.016956],
 [linen,5.95,97.075,6.34,.071]
].map(([label,x,s,old,gap])=>{
 const [,a,b,l,r]=nav.accommodation.find(row=>row[0]===label)
 const [,kind,,,w,h]=nav.fit28.find(([n,,u,t])=>n===label&&Math.hypot(x-u,s-t)<.0001)
 assert.equal(kind,label===linen?'Shelf':'Bed')
 return {label,x,s,w,h,a,b,l,r,old,gap,z:floor(x,-s,'C'),part:[],fixed:[]}
})
const fitting=/\.(Cabin\.|Accommodation\.[^.]+\.C\.|PressLeaf\.|Joinery(?:243|248|252)\.|Basin248\.|CabinGear226\.|Heater(?:183|187)\.|Rack252\.|TeaTable242\.|Wardrobe285\.|BasinMirror\.|Basket\d+\.|Lamp\d+\.|Call\d+\.|Closet221\.|CaneBinding242\.|Dresser195\.|Guard252\.|Sideboard258\.|Return18[37]\.)/
const names=new Set()
for(const pack of assets){
 const data=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   const fit=fitting.test(name),comparison=secondFit.test(name)
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(!name.includes('FixedJamb')&&/\.(RoomLeaf|PressLeaf|LowerLeaf|TandemLeaf331)\./.test(name)){
     assert(sys.bind(group,name,g,o.material))
     if(!name.includes('.PressLeaf.'))return
   }
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   // Retain whole triangles in a box enclosing every sampled pose.
   const near=(comparison?second:fit?list:[]).filter(({d})=>min.x<d.hx+1.4&&max.x>d.hx-1.4&&min.z<d.hs+1.4&&max.z>d.hs-1.4&&max.y>d.z-.3&&min.y<d.z+2.25)
   const rooms=name==='shell.deck'?[]:controls.filter(({z,l,r,a,b})=>min.x<r&&max.x>l&&min.z<b&&max.z>a&&max.y>z&&min.y<z+2.1)
   if(!rooms.length&&!near.length)return
   if(fit||comparison)names.add(name.split('.')[1])
   const p=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<p.length;i+=9){
     const x0=Math.min(p[i],p[i+3],p[i+6]),x1=Math.max(p[i],p[i+3],p[i+6])
     const s0=Math.min(p[i+2],p[i+5],p[i+8]),s1=Math.max(p[i+2],p[i+5],p[i+8])
     const y0=Math.min(p[i+1],p[i+4],p[i+7]),y1=Math.max(p[i+1],p[i+4],p[i+7])
     for(const {d,v} of near){
       if(x0>d.hx+1.4||x1<d.hx-1.4||s0>d.hs+1.4||s1<d.hs-1.4||y0>d.z+2.25||y1<d.z-.3)continue
       v.push(...p.subarray(i,i+9))
     }
     for(const {l,r,a,b,x,s,w,h,part,fixed,z} of rooms){
       if(x0>r+.01||x1<l-.01||s0>b+.01||s1<a-.01||y0>z+2.1||y1<z-.021)continue
       const owner=/\.(Cabin|Joinery252)\./.test(name)&&Math.abs((x0+x1)/2-x)<w/2+.001&&Math.abs((s0+s1)/2-s)<h/2+.001
       ;(owner?part:fixed).push(...p.subarray(i,i+9))
     }
   }
 })
}
for(const name of ['Cabin','PressLeaf','Joinery252','Heater183','Return183','Basket121','CabinGear226','CabinBunk63','SecondFit364','Second365Pair','Second367Pair','Inboard368'])assert(names.has(name),name)

function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
function moving(d){
 const p=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)p.push(...original.subarray(r.start,r.end))
 assert.equal(p.length/9,{RoomLeaf:724,PressLeaf:64,LowerLeaf:668,TandemLeaf331:300}[d.family],d.label)
 let radius=0
 for(let i=0;i<p.length;i+=3){
   radius=Math.max(radius,Math.hypot(p[i]-d.hx,p[i+2]-d.hs))
   assert(p[i+1]>d.z-.20&&p[i+1]<d.z+2.15,d.label)
 }
 assert(radius<1.30)
 return {panel:mesh(p),radius}
}
function sweep(d,panel,fixture,limit){
 let gap=limit,first=null
 for(let j=0;j<=2*(d.stop618??90);j++){
   const t=hinge(d,j)
   if(beyond(fixture,panel,t,gap))continue
   gap=Math.min(gap,measure(fixture,panel,t))
   if(first===null&&gap<1e-6)first=j/2
 }
 return {gap,first}
}

let distant=0,sweeps=0
for(const {d,v} of list){
 const {panel,radius}=moving(d)
 if(!v.length){distant++;continue}
 const trial=controls.find(c=>c.label===d.label)
 const {gap}=sweep(d,panel,mesh(v),trial?.10:.010)
 sweeps+=2*(d.stop618??90)+1
 assert(gap>=.010,[d.label,gap])
 if(!trial)continue
 assert(Math.abs(gap-trial.gap)<.0001,[d.label,gap])
 const {part,fixed,old,x,s}=trial
 assert.equal(part.length/9,d.label===linen?60:2426)
 const unit=mesh(part)
 const wall=measure(mesh(fixed),unit)
 assert(wall>.020,[d.label,wall])
 // Replay the old lateral offset in memory. Keep the new foot adjustment
 // to the deck and translate the origin back to its previous elevation.
 const rise=floor(old,-s,'C')-floor(x,-s,'C')
 const previous=mesh(part.map((u,i)=>u+[old-x,rise,0][i%3]))
 const prior=sweep(d,panel,previous,.05)
 if(d.label==='C-38')assert.equal(prior.first,89)
 else if(d.label===linen){
   assert.equal(prior.first,4.5)
   const press=sys.leaves.filter(p=>p.label===linen+' wardrobe')
   assert.equal(press.length,2)
   for(const leaf of press){
     const other=moving(leaf)
     // Radial limits separate the two swept volumes even if opened together.
     assert(d.hx-radius-(leaf.hx+other.radius)>.043)
     assert(sweep(leaf,other.panel,unit,.205).gap>.203)
   }
 }else assert(Math.abs(prior.gap-.002395)<.00001)
 trial.verified=true
 console.log(d.label,{gap,wall,prior})
}
assert(controls.every(c=>c.verified))
// Rehanding the starboard wardrobe entrances in 494 brings one more room within range.
// 618. Moving the pivot inboard brings an alley fixture within the
// 1.4 m selection. Sweep the full throw and test the jamb in 613.
assert(list.find(({d})=>d.stop618).v.length)
assert.deepEqual([distant,sweeps],[14,48672])
console.log('486 · C Deck',{doors:list.length,distant,sweeps})

// Extend the same check to identified second-class cabin groups.
// A door with no nearby audited fixture is recorded separately.
let outside=0
for(const {d,v} of second){
 const {panel}=moving(d)
 if(!v.length){outside++;continue}
 assert(sweep(d,panel,mesh(v),.010).gap>=.010,d.label)
}
assert.equal(outside,3)
console.log('486 · Second-class cabin doors',{doors:second.length,distant:outside,sweeps:(second.length-outside)*181})
