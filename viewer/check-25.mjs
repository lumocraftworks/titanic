import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,clear,floor} from './walk.js'
const data=readFileSync('dist/form/amidships.glb')
const {nodes}=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)))
const seats=nodes.filter(o=>o.name.startsWith('DiningSeat.'))
const byName=new Map(seats.map(o=>[o.name,o]))
assert.equal(nav.dining25.length,113)
assert.equal(seats.length,532)
assert.equal(new Set(seats.map(o=>o.mesh)).size,1)
const all=[]
for(const [id,x,s,kind,w,l,places] of nav.dining25){
 for(const [i,[dx,ds,theta]] of places.entries()){
   const key='DiningSeat.'+id+'.'+(i+1)
   const {translation:[u,h,v],rotation:r=[0,0,0,1]}=byName.get(key)
   assert(Math.hypot(u-x-dx,v-s-ds,h-floor(u,-v,'d'))<.001,key)
   assert(Math.cos(theta-2*Math.atan2(r[1],r[3]))>.99999,key)
   assert(!clear(u,-v,'d'),key)
   assert(Math.abs(u)<q.passenger.dining[2]-.3)
   // Oriented 439 x 427 mm seat pans. Test all four separating axes.
   const forward=[Math.cos(theta),-Math.sin(theta)]
   const axes=[forward,[-forward[1],forward[0]]]
   const span=([a,b],[c,d])=>.2135*Math.abs(a*c+b*d)+.2195*Math.abs(a*d-b*c)
   for(const other of all){
     const X=u-other.u,Y=v-other.v
     if(X*X+Y*Y>.4)continue
     assert([...axes,...other.axes].some(t=>Math.abs(t[0]*X+t[1]*Y)>=span(t,forward)+span(t,other.axes[0])),key+' / '+other.key)
   }
   all.push({key,u,v,axes})
 }
}
for(let s=73.4;s<107.4;s+=.05)for(const hand of [-1,1])assert(clear((s>105?q.galley.saloonDoor:5)*hand,-s,'d'),s)
for(const s of [100,105,110,114])assert(!clear(0,-s,'d'))
console.log('113 groups, 532 exported positions and seat pans, both dining aisles and closed No. 3 casing passed')

const {walk,views,shortcuts}=await import('./walk.js')
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const lifts=atlas.links.filter(o=>o.kind==='lift')
assert.equal(lifts.length,17)
for(const [station,x,stops] of [[161.5,0,['F','E','D','C','B','Boat']],
    ...[-1.84,0,1.84].map(x=>[q.liftFront,x,['E','D','C','B','A']])]){
 const pairs=lifts.filter(o=>o.points[0][1]===station&&o.points[0][2]===x)
 assert.deepEqual(pairs.map(o=>o.points),stops.slice(1).map((hi,i)=>[[stops[i],station,x],[hi,station,x]]))
}
assert(q.grand.forward[0]-q.liftFront>=6*.3048)
assert(1.84>=(5+4/12)*.3048)
for(const level of 'edCBA')for(const x of [-1.84,0,1.84]){
 assert(clear(x,.58-q.liftFront,level))
 assert(!clear(x,-q.liftFront-.26,level))
}
const [pianoX,pianoS]=q.passenger.grandPiano
for(const [x,s] of [[pianoX,pianoS],[pianoX,pianoS-.86],[-3.53,67.1],[3.53,70.55],[-3.36,101.9],[3.36,76.7]])assert(!clear(x,-s,'d'))
for(const key of ['D1','D2','D3','D4']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level))
}
for(const [level,s,x,w,name,axis] of nav.passenger.filter(row=>row[0]==='d')){
 const dx=+(axis==='x'),ds=1-dx
 for(const speed of [1,3,6])for(const dir of [-1,1]){
   const p={x:x-dx*.45*dir,y:-s+ds*.45*dir,level}
   for(let i=0;i<10;i++)walk(p,dir,0,dx?Math.PI/2:Math.PI,.1/(1.4*speed),speed)
   assert(Math.abs((p.x-x)*dx-(p.y+s)*ds-dir*.55)<.002,name)
 }
}
for(const [region,parts] of [['bridge',['Steinway','GangwayDogs','LiftArch','FoldedLeaf']],['amidships',['Sideboard','Settee','Glazed55']]]){
 const buf=readFileSync('dist/form/'+region+'.glb')
 const scene=JSON.parse(buf.toString('utf8',20,20+buf.readUInt32LE(12)))
 for(const part of [...parts,'SaloonLights']){
   assert(scene.nodes.some(o=>o.name.startsWith(region+'.'+part+'.')),part)
 }
}
console.log('Four lift stacks, fixed gates, D furniture, six openings both ways at three speeds and exported details passed')

// Check actual GLB tableware against each top. The curved tops have 32 edges.
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
for(const material of ['chalk','glass','iron']){
 const points=scene.getObjectByName('amidshipsDining25'+material).geometry.attributes.position
 const covered=new Set()
 for(let i=0;i<points.count;i++){
   const X=points.getX(i),S=points.getZ(i),H=points.getY(i)
   const match=nav.dining25.find(([id,x,s,kind,w,l])=>{
     const u=2*(X-x)/w,v=2*(S-s)/l
     if(Math.max(Math.abs(u),Math.abs(v))>1.0001)return false
     if(Math.abs(H-floor(x,-s,'d')-.81)>.06)return false
     if(kind==='rectangle')return true
     const step=Math.PI/16
     const a=(Math.floor(Math.atan2(v,u)/step)+.5)*step
     return u*Math.cos(a)+v*Math.sin(a)<=Math.cos(step/2)+.0001
   })
   assert(match,material+' overhang at '+[X,S])
   covered.add(match[0])
 }
 assert.equal(covered.size,113)
}
console.log('Exported plate rims, glasses and cutlery fit all 113 tops')
