// No. 6, E Deck and F overhead. No cargo descent.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,views,shortcuts,floor,clear,ladder,escapeAt,walk,travelSpeed} from './walk.js'
const read=f=>JSON.parse(readFileSync('docs/spaces/'+f+'.json'))
const [n,k,a,b,,H,u,v,,r]=q.cargo37[5],z=q.levels[k],s=(u+v)/2
const atlas=read('manifest')
const link=id=>atlas.links.find(o=>o.id===id)
const near=(x,y,t=.001)=>assert(Math.abs(x-y)<t,[x,y,t])
const {O,P}=atlas.bulkheads
near(P-O,57*.3048)
assert.equal(n,6)
assert.equal(link('X337').kind,'proposed')
assert.equal(link('X127').kind,'hatch')
near(link('X127').length,v-u)
near(link('X127').width,2*r)
// Plate IV and comparative E plan. Calibrate from N to O independently.
for(const [o,n,l,h,w] of [[1025,1664,830,950,207],[662,1470,418,566,256]]){
 const m=54*.3048/(n-o)
 near(u,O+(o-h)*m,.15)
 near(v,O+(o-l)*m,.16)
 near(r*2,w*m,.28)
}
for(const [key,x,t] of [['E',-4.16,197.275],['N',4.82,195.4525],['N',4.82,197.7775]]){
 assert(nav.leaves.some(d=>d.level===key&&Math.abs(d.x-x)<.001&&Math.abs(d.s-t)<.001))
 assert(clear(key==='E'?-3.36:4.27,-t,key))
}
const meshes=[]
const bounds=new Box3(new Vector3(-4,-19,195),new Vector3(5,0,200))
for(const part of ['shell','after','fine-after','after-deck-hold','after-deck-lower','after-deck-service','after-deck-main','after-deck-upper','after-deck-cabins','stern','fine-stern','stern-deck-cabins','stern-deck-hold','stern-deck-lower','stern-deck-main']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,h,t,X,Y,T,max)=>new Raycaster(new Vector3(x,h,t),new Vector3(X,Y,T),0,max).intersectObjects(meshes,false)
const name=o=>o.object.userData.name
let points=0,sights=0,walks=0
for(let i=-27;i<=27;i++)for(let j=-15;j<=15;j++){
 const x=i*.10,t=s+j*.10,g=floor(2.80,-t,'h'),f=floor(2.90,-t,'N')
 const stack=ray(x,g+.28,t,0,1,0,f+.22-g-.28)
 const cover=stack.filter(o=>name(o)==='shell.Hatch605.deck')
 assert(cover.length>=2,[x,t])
 near(cover[0].point.y,f+.1532)
 near(cover.at(-1).point.y,f+.2032)
 near(stack[0].point.y,f+(j===0?.0132:.1532),.003)
 assert(!clear(x,-t,'N')&&!clear(x,-t,'E')&&clear(x,-t,k))
 points++
}
for(const hand of [-1,1]){
 const x=hand<0?-3.36:4.27,level=hand<0?'E':'N'
 for(const t of [u+.31,s,v-.31]){
   const g=floor(2.9,-t,'N')
   for(const h of [1.15,1.65]){
     assert(!ray(x,g+h,t,-hand,0,0,7.63).length)
     sights++
   }
   near(ray(x,g+.12,t,-hand,0,0,1.5)[0].point.x,hand*2.90)
   near(ray(0,g-.15,t,hand,0,0,3)[0].point.x,hand*r)
   const pt={x:hand*(r-.32),y:-t,level:k}
   assert(!ladder(pt)&&!escapeAt(pt))
   assert(clear(x,-t,level))
   assert(!clear(hand*2.90,-t,level))
   for(const lane of hand<0?[-3.36]:[3.25,3.71,3.74,4.27]){
     assert(clear(lane,-t,level))
     const y=floor(lane,-t,level)
     near(ray(lane,y+1.95,t,0,-1,0,2)[0].point.y,y,.002)
   }
 }
 const stop={x,y:-s,level}
 for(let i=0;i<20;i++)walk(stop,1,0,-hand*Math.PI/2,1/30,6)
 assert.equal(stop.level,level)
 assert(hand*stop.x>=2.90&&hand*stop.x<3.29)
 for(const h of [-.13,.36,1.32,2.21]){
   near(ray(.15,floor(2.9,-s,'N')+h,s,0,0,hand,2)[0].point.z,hand>0?v:u)
 }
 for(const dir of [-1,1])for(const pace of [1,3,6]){
   const f=u-.40,l=v+.40,p={x,y:dir===1?-f:-l,level}
   const duration=(l-f)/travelSpeed(pace),steps=Math.ceil(duration*60)
   for(let j=0;j<steps;j++)walk(p,1,0,dir===1?Math.PI:0,duration/steps,pace)
   near(p.x,x)
   near(-p.y,dir===1?l:f)
   assert.equal(p.level,level)
   walks++
 }
}
const c=ray(.72,floor(2.9,-s,'N')+2.30,s,0,1,0,10)
assert(c.some(o=>name(o)==='shell.Hatch6.iron'))
const graph=read('paths37')
const hold=graph.filter(([x,t,key])=>key===k&&t/10>a&&t/10<b)
assert(hold.length&&hold.every(row=>row.slice(4).every(i=>graph[i][2]===k)))
// Check the actual centre of the view seated and standing.
const [,startX,startY,yaw,pitch,level]=views[shortcuts.indexOf('HATCH605')]
assert.equal(level,'E')
assert(clear(startX,startY,level))
for(const eye of [1.15,1.65]){
 const hits=ray(startX,floor(startX,startY,level)+eye,-startY,
   Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch),6)
 assert(hits.length&&['shell.Hatch605.deck'].includes(name(hits[0])))
 const {x,y,z:t}=hits[0].point
 assert(Math.abs(x)<r&&u<t&&t<v)
 near(y,floor(2.90,-t,'N')+.2032,.007)
}
console.log(points,'cover samples,',sights,'cross-aisle views,',walks,'alley walks,',hold.length,'hold nodes with no transfer')
