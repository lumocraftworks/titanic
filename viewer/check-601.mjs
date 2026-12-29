// No. 2 tween deck. Enforce the condition of a closed inspection.
import assert from 'node:assert/strict'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {evidence} from './evidence.js'
import {q,nav,clear,floor,zone,guidance,walk,travelSpeed,views,shortcuts,escapeAt,ladder} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-12,-25,-10),new Vector3(12,-3,7))
for(const part of ['shell','bow','fine-bow','well','fine-well']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!box.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const cast=(x,s,z,X,S,Z,l)=>new Raycaster(new Vector3(x,z,s),new Vector3(X,Z,S),0,l).intersectObjects(meshes,false)
const up=(x,s,z,l)=>cast(x,s,z,0,0,1,l)
const id=o=>o.object.userData.name||o.object.name
const hull=o=>id(o).startsWith('Hull_stations')
const [,,a,b,,,u,v,,r]=nav.cargo37[1]
const {B,C}=atlas.bulkheads
const k='Motor',z=q.levels[k],{paths,covers}=nav.motor601
const near=(x,y,t=.001)=>assert(Math.abs(x-y)<t,[x,y,t])
near(z,q.levels.Mail)
near(a-B,.0732);near(C-b,.0816)
near(C-B,51*.3048)
near(r,10*.3048);near(v-u,16.5*.3048)
assert.deepEqual(covers,{g:.305,f:.381,E:.254})
assert.deepEqual(atlas.spaces.find(r=>r.id==='Orlop003').access,['X122','X128'])
assert.equal(atlas.links.find(r=>r.id==='X332').kind,'proposed')
const pos=views[shortcuts.indexOf('MOTOR601')]
assert.deepEqual(pos.slice(1),[0,6.6,Math.PI,.09,k])
assert.equal(zone(0,6.6,k),pos[0])
assert.match(guidance({x:0,y:6.6,level:k}),/Inspection only/)
const record=evidence(pos[0])
assert(record.links.some(([link])=>link.includes('/n320/')))
assert(record.links.some(([link])=>link.includes('14b')||link.includes('DPLA')))
const chalk=o=>id(o)==='shell.Motor601.chalk'
const cover=o=>id(o)==='shell.Motor601.deck'
const plate=o=>id(o)==='shell.Hold2.deck'
const support=(x,s)=>cast(x,s,z+.013,0,0,-1,.026).find(plate)
let pairs=0,walls=0,closures=0,area=0,head=Infinity,inset=Infinity,walks=0,steps=0
// The closed plate is the only floor. Measure the fixed shell without relying on streamed ribs.
for(let j=0;j<225;j++){
 const s=a+(j+.5)*(b-a)/225
 for(const h of [-1,1]){
   const side=d=>cast(0,s,z+d,h,0,0,12)
   const extent=side(.0005).find(chalk).distance
   area+=extent*(b-a)/225
   for(const d of [.001,.45,1,1.5,2,2.54]){
     const hits=side(d)
     const gap=hits.find(hull)?.distance-hits.find(chalk)?.distance
     assert(gap>.15&&gap<.4,[h,d,s,gap])
     inset=Math.min(inset,gap)
     walls++
   }
   for(const f of [.002,.37,.89,.999]){
     const x=h*extent*f
     near(support(x,s)?.point.y,z)
     const roof=up(x,s,z+.03,4).find(o=>chalk(o)||cover(o))
     assert(roof&&roof.point.y-z>2.54,[x,s,roof&&id(roof)])
     pairs++
   }
 }
}
// Close both transverse ends even above the protected crew passage.
for(const [s,h] of [[a,-1],[b,1]])for(const x of [-4.1,-1.52,-.49,0,.63,1.43,4.1]){
 assert(!clear(x,-s,k))
 for(const d of [.02,.8,1.8,2.46])near(cast(x,s-h*.08,z+d,0,h,0,.16).find(chalk)?.point.z,s)
}
for(const s of nav.frames204[1][2]){
 const cut=u-.08<s&&s<v+.08
 for(const x of [-4,0,4]){
   const channel=up(x,s,z+.25,3.5).find(o=>id(o)==='bow.MotorFrame601.iron')
   if(cut&&x===0)assert(!channel)
   else near(channel?.point.y,floor(r,-s,'g')-.18-.254,.004)
 }
}
// Trial closed boards are separate at every deck. At Orlop the boards are flush.
for(let j=0;j<29;j++)for(let i=0;i<27;i++){
 const x=r*(2*(i+.43)/27-1),s=u+(j+.31)*(v-u)/29
 const hits=up(x,s,z-.11,11.5)
 near(hits.find(plate)?.point.y,z)
 for(const [level,rise] of Object.entries(covers)){
   const base=floor(x,-s,level),boards=hits.filter(o=>cover(o)&&Math.abs(o.point.y-base)<.48)
   assert.equal(boards.length,2)
   near(boards[0].point.y,base+rise-.055)
   near(boards[1].point.y,base+rise)
   assert(!clear(x,-s,level))
   closures++
 }
 const D=floor(x,-s,'U')
 assert(hits.some(o=>id(o).startsWith('shell.DHatch607.')&&
   (Math.abs(o.point.y-D-.3048)<.008||Math.abs(o.point.y-D)<.003)))
 assert(!hits.some(o=>id(o)==='shell.deck'&&Math.abs(o.point.y-D)<.16))
}
// Check the narrow E and F bearing strips separately from the opening.
for(const [level,l,w,stop] of [['f',-3.65,3.52,5.42],['E',-3.42,3.42,5.38]]){
 for(const x of [(l-r)/2,(r+w)/2,.345]){
   for(const s of [(.115+u)/2,(v+stop)/2,...(Math.abs(x)>r?[2.69]:[])]){
     const H=floor(x,-s,level)
     const old=up(x,s,H-.10,.13)
     near(old.find(cover)?.point.y,H,.003)
     near(old.find(chalk)?.point.y,H-.085,.003)
     assert(!old.some(o=>id(o)==='shell.deck'))
   }
 }
}
for(const x of [-4.1,0,4.1])for(const s of [-6.6,2.69,5.95]){
 near(floor(x,-s,k),z)
 assert(clear(x,-s,k))
}
// Use the same controls and frame timings as ordinary exploration.
for(const path of paths){
 assert(path.every(([,s])=>s>B+65*(C-B)/603+.21))
 assert(nav.lowerPaths.some(p=>JSON.stringify(p)===JSON.stringify(path)))
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const route of [path,[...path].reverse()]){
   const p={x:route[0][0],y:-route[0][1],level:k}
   for(const [x,s] of route.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
       assert(p.level===k&&clear(p.x,p.y,k)&&!ladder(p)&&!escapeAt(p))
       near(support(p.x,-p.y)?.point.y,z)
       const length=up(p.x,-p.y,z+.018,4)[0].point.y-z
       assert(length>1.88,[p.x,-p.y,length])
       head=Math.min(head,length)
       steps++
     }
     near(p.x,x);near(-p.y,s)
   }
   walks++
 }
}
if(!process.argv.includes('--geometry601')){
 const group=new Set([graph.findIndex(([x,s,t])=>t===k&&x===0&&s===-66)])
 for(const i of group){
   const [x,s,t,d,...edges]=graph[i]
   assert(t===k&&d==='Orlop'&&clear(x/10,-s/10,k))
   for(const j of edges)group.add(j)
 }
 assert.equal(group.size,graph.filter(r=>r[2]===k).length)
 for(const hand of [-1,1])assert([...group].some(i=>graph[i][0]===hand*41&&graph[i][1]>=59))
 console.log('Orlop003 isolated samples',group.size)
}
console.log({pairs,walls,closures,area,head,inset,walks,steps})
