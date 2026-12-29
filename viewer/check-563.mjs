// No. 1, the three cargo tiers below G. No cargo path through the crew trunk.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,clear,ladder,escapeAt,walk,travelSpeed} from './walk.js'
const read=n=>JSON.parse(readFileSync('docs/spaces/'+n+'.json'))
const atlas=read('manifest')
const {A,B}=atlas.bulkheads
const [,k,a,b,,H,u,v,,r]=q.cargo37[0]
const [depth,rim,axis]=q.cargo563
const s=(u+v)/2,ft=.3048
const upper=t=>floor(axis,-t,'Peak')
const low=t=>upper(t)-8*ft
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
near(B-A,45*ft)
near(H+depth,8*ft)
near(r*2,14*ft)
near(v-u,12*ft)
const link=i=>atlas.links.find(x=>x.id==='X'+i)
assert.equal(link(121).kind,'hatch')
for(const i of [188,189,331])assert(['proposed','review'].includes(link(i).kind))
for(const i of [240,241,253,254])assert.equal(link(i).kind,'spiral')
const [,t,x]=link(331).points.at(-1)
near(s,t)
near(x,r-.32)
for(const [p,column,l,h] of [[754,211,268,414],[726,185,238,393],[680,136,194,344],[658,87,148,305]]){
 const scale=(B-A)/(p-column),centre=B-((l+h)/2-column)*scale
 assert(centre-s>1.30&&centre-s<1.80,[centre,s])
 near(centre-1.455,s,.25)
}
const meshes=[],box=new Box3(new Vector3(-7,-25,-23),new Vector3(7,-12,-8))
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
const bottom=o=>id(o)==='shell.TankTop563.deck'
let joins=0,reserve=Infinity
for(let i=0;i<240;i++){
 const t=A+.080+(B-A-.09)*i/239
 const hit=up(.01,t,-24,3).find(bottom)
 assert(hit,t)
 const h=hit.point.y
 for(const hand of [-1,1]){
   const edge=cast(0,t,h,hand,0,0,5).find(hull)
   const w=Math.abs(edge.point.x)
   assert(up(hand*(w-.005),t,h-.03,.06).some(bottom),[w,t,h])
   assert(!up(hand*(w+.002),t,h-.03,.06).some(bottom))
   joins++
 }
 const chamber=up(.013,t,h+.02,low(t)-h-.15)
 if(t> -11.76) {
   const pipe=chamber.find(o=>id(o)==='shell.deck')
   if(pipe)reserve=Math.min(reserve,pipe.point.y-h)
 }
}
assert(reserve>.9&&reserve<1.6,reserve)
const z=up(.01,s,-24,3).find(bottom).point.y
near(z,q.keel+5.25*ft)
const skin=up(x,s,-25,5).find(hull)
assert(skin&&skin.point.y-z>1&&!up(x,s,z-.1,.2).some(bottom))
const w=cast(0,s,z,1,0,0,3).find(hull).point.x
assert(w<x-.6&&w>.5)
let stacks=0,faces=0,min=Infinity,physicalMin=Infinity,edgeMin=Infinity,edges=0
const lift=(l,t)=>rim*Math.max(0,Math.min(1,1+Math.min(t-u,v-t,r-Math.abs(l))/.21))

for(let j=0;j<70;j++)for(const l of [-1.78,-.42,.43,1.78]){
 const t=a+.08+(b-a-.16)*j/69
 const delta=t>=u&&t<=v?rim:0
 const h=floor(l,-t,k)
 near(h,low(t)+lift(l,t))
 const rows=up(l,t,low(t)-.17,3.10)
 const levels=rows.filter(o=>id(o)==='shell.Hold1.deck')
 assert(levels.length>=2,[l,t,levels.length])
 near(levels[0].point.y,low(t)+delta-(delta ? .055 : 0))
 near(levels.at(-1).point.y,upper(t)+delta)
 if(delta){
   assert(!rows.some(o=>id(o)==='shell.Hold1.chalk'))
   stacks++
 }else {
   for(const y of [low(t),upper(t)])assert(rows.some(o=>id(o)==='shell.Hold1.chalk'&&Math.abs(o.point.y-y+depth)<.001))
   faces++
 }
 const roof=rows.find(o=>o.point.y>h+.1)
 assert(roof&&roof.point.y-h>1.84,[l,t,roof&&id(roof),roof?.point.y,h])
 min=Math.min(min,roof.point.y-h)
 physicalMin=Math.min(physicalMin,roof.point.y-low(t)-delta)
}
// The closed board remains a physical step. The viewer rises over a
// 210 mm approach outside each edge. Probe both heights independently.
for(const sign of [-1,1])for(const end of [true,false])for(const offset of [-.86,.86]){
 let prior
 for(let j=-5;j<=45;j++){
   const d=.005*j+.0003,l=end?offset:sign*(r+d),t=end?(sign===1?v+d:u-d):s+offset
   if(t>=b)continue // The aft return stops just beyond the cover.
   const h=floor(l,-t,k),base=low(t)+(d<0?rim:0)
   near(h,low(t)+rim*Math.min(1,Math.max(0,1-d/.21)))
   const plate=cast(l,t,h+.025,0,0,-1,.34).find(o=>id(o)==='shell.Hold1.deck')
   assert(plate,JSON.stringify([l,t,h,base,d]))
   near(plate.point.y,base)
   const above=up(l,t,h+.05,3)[0]
   assert(above&&above.point.y-h>1.84)
   edgeMin=Math.min(edgeMin,above.point.y-h)
   if(prior!==undefined)assert(Math.abs(h-prior)<.007)
   prior=h
   edges++
 }
}
let returns=0
for(const hand of [-1,1])for(const pace of [1,3,6])for(const dir of [1,-1]){
 const begin=u-.78,high=s+.75
 const p={x:hand*1.1,y:dir===1?-begin:-high,level:k}
 const duration=(high-begin)/travelSpeed(pace),steps=Math.ceil(duration*60)
 for(let j=0;j<steps;j++){
    walk(p,1,0,dir===1?Math.PI:0,duration/steps,pace)
    assert(p.level===k&&clear(p.x,p.y,k)&&!escapeAt(p)&&!ladder(p))
 }
 near(-p.y,dir===1?high:begin)
 returns++
}
const graph=read('paths37'),walks=graph.filter(row=>row[2]===k)
assert(walks.length&&walks.every(row=>row.slice(4).every(i=>graph[i][2]===k)))
console.log({joins,reserve,w,z,shellAt331:skin.point.y,stacks,faces,min,physicalMin,edges,edgeMin,returns})
