// Upper engine rooms. A platform, a through route and a cutaway are separate claims.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {nav,q,p,travelSpeed,clear,walk,floor,ladder,ladderTrip,escapeAt,views,shortcuts} from './walk.js'
const volume=new Box3(new Vector3(-14,-22,120),new Vector3(14,-8,158.5))
const mesh=[]
for(const id of assets){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
 })
}
function ray(x,s,h,dx,dy,length){
 const r=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,0),0,length)
 return r.intersectObjects(mesh,false)
}
const name=r=>r.object.userData.name??r.object.parent?.userData.name
const load=key=>JSON.parse(readFileSync('docs/spaces/'+key+'.json'))
const {spaces,links}=load('manifest'),graph=load('paths37')
const link=id=>links.find(r=>r.id===id)
const gallery=nav.stairs.findIndex(r=>r[0]==='Engine gallery')
const aft581=nav.stairs.findIndex(r=>r[0]==='Engine gallery aft')
assert.deepEqual(nav.stairs[gallery],['Engine gallery','ER','EP',-1.365,126.3,128.8,1])
assert.deepEqual(nav.stairs[aft581],['Engine gallery aft','ER','EP',1.365,131.4,133.9,1])
assert.deepEqual(link('X1249').spaces,['Hold017'])
assert.deepEqual(link('X1527').spaces,['Hold017','E063'])
for(const id of ['X195','X196','X199','X200','X284'])assert.equal(link(id).kind,'proposed')
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const j of graph[i].slice(4))joined.add(j)
const samples=[]
for(const [id,totals] of [['Orlop020',[452,78,14,12]],['Orlop021',[143,0,0,0]]]){
 const {box:[a,b,l,r]}=spaces.find(o=>o.id===id)
 const counts=[0,0,0,0]
 for(const i of joined){
   const [X,S,k,,...next]=graph[i],x=X/10,s=S/10
   if(x<=l||x>=r||s<=a||s>=b)continue
   const index=['ER','EP',gallery,aft581].indexOf(k)
   if(index<0)continue
   counts[index]++
   assert(clear(x,-s,k),JSON.stringify([x,s,k]))
   samples.push({x,y:-s,level:k})
 }
 assert.deepEqual(counts,totals,id)
 const record=load('lower-access').find(o=>o.id===id)
 assert(record.pending)
 if(id==='Orlop020'){
   assert.equal(record.survey,'Separate route sample')
   assert.equal(record.visit,'PUMP573')
   assert.equal(record.study,573)
   // EP is a shared height. Both refrigeration walks remain disconnected
   // from these main-route gallery samples and from one another.
   for(const key of ['PUMP573','EVAP573']){
     const [,x,y,,,level]=views[shortcuts.indexOf(key)]
     assert(level==='EP'&&clear(x,y,level)&&a< -y&&-y<b&&l<x&&x<r)
     const i=graph.findIndex(([X,S,k,d])=>k===level&&d==='Orlop'&&Math.hypot(x-X/10,y+S/10)<.10)
     assert(i>=0&&!joined.has(i),key)
   }
 }else{
   assert.equal(record.survey,'No walking area')
   assert.equal(record.study,532)
 }
}
assert.equal(samples.length,699)
function surface(x,s,key,z){
 const hits=ray(x,s,-21.7,0,1,14)
 assert(hits.some(r=>name(r)===key&&Math.abs(r.point.y-z)<.002),JSON.stringify({x,s,key,z}))
}
for(const key of ['CYL','CONTROLS72']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(level==='EP'&&clear(x,y,level))
 surface(x,-y,'after.PlantPlatforms.port',-17.74)
}
const x=-11.93,s=137.58
surface(x,s,'after.Wing201.chalk',q.levels.EP)
for(const z of [q.levels.EP+.105,q.levels.EP+1.395,q.levels.EP+1.453])surface(x,s,'after.HallRecess.chalk',z)
surface(x,s,'shell.deck',-15.437)
surface(x,131.47,'after.BrineRack.port',q.levels.EP)
surface(x,131.47,'after.BrinePump.iron',q.levels.EP+1.45)
surface(-11.09,136,'after.HallRecess.chalk',q.levels.EP+.105)
surface(-6,136,'after.PlantMain.port',-21.0942)
surface(-6,151,'after.PlantTurbine.port',-19.292)
surface(-6,151,'after.Eduction100.port',-15.374)
// 603. The turn brings X195 onto G Deck. The flat below remains
// sealed and the equipment still blocks the other end.
assert(!ladder({x:-11.09,y:-136,level:'i'}))
for(const [u,v] of [[-11.09,136],[-11.09,151],[11.09,149]]){
 assert(clear(u,-v,'i')&&!clear(u,-v,'ER')&&!clear(u,-v,'EP'))
 surface(u,v,'shell.deck',floor(u,-v,'i'))
}
const turbine={x:-4.08,y:-153,level:'ER'}
assert.equal(escapeAt(turbine).row.id,'TURBINEEXIT')
assert.equal(link('X314').kind,'escape')
assert.deepEqual(link('X314').points[0].slice(1,3),[151,-4])
assert(clear(turbine.x,turbine.y,'ER')&&!ladder(turbine))
assert(!nav.areas.some(([k,a,b])=>k==='EP'&&a<158.422&&b>141.0484))
surface(-4.08,153,'after.PlantPlatforms.port',-21.35)
surface(-5.78,153,'shell.deck',-10.218)
const stops={}
for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
 const station=153+i*.021
 const hit=ray(-4.08+j*.021,station,-21.34,0,1,12.94)[0]
 assert(name(hit)==='after.PlantFrames.chalk'&&Math.abs(hit.point.y+10.874)<.002)
 const side=ray(-4.08,station,-10.17+(j+10)*.0875,-1,0,1.70)[0]
 assert(Math.abs(side.point.x+(name(side)==='shell.iron'?4.4086:4.4436))<.002)
 stops[name(side)]=(stops[name(side)]||0)+1
}
assert.deepEqual(stops,{'shell.iron':21,'shell.chalk':420})
console.log('Turbine cutaway blocked at frame and E wall',stops)
const foot={x:-.99,y:-139.55,level:'ER'},top={x:-2.05,y:-139.55,level:'E'}
assert.deepEqual(ladder(foot),top)
assert.deepEqual(ladder(top),foot)
const up=ladderTrip(foot,top),down=ladderTrip(top,foot)
assert(up.at(0)[1]< -16&&up.at(1)[1]> -16)
// Keep the actual aperture and raised machinery floor independent of the
// atlas slice. A continuous return must walk onto and off the stair.
const eyes=[p.seated,p.standing]
let walks=0,poses=0
for(const d of [-.10,0,.10]){
 const X=-1.365+d
 const circuit=[[X,121.55,'ER'],[X,129.30,'EP'],[X,131.96,'EP'],[1.365,131.96,'EP'],
   [1.365,129.75,'EP'],[X,129.75,'EP'],[X,129.30,'EP']]
 for(const route of [circuit,[...circuit].reverse()])for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const [a,b,k]=route[0],pos={x:a,y:-b,level:k}
   for(const [u,v,level] of route.slice(1)){
     const dx=u-pos.x,dy=-v-pos.y,duration=Math.hypot(dx,dy)/travelSpeed(speed)
     const frames=Math.ceil(duration*hz),yaw=Math.atan2(dx,dy)
     for(let i=0;i<frames;i++){
       assert(!walk(pos,1,0,yaw,duration/frames,speed))
       assert(clear(pos.x,pos.y,pos.level))
       if(speed===1&&hz===60){
         const h=floor(pos.x,pos.y,pos.level)
         const overhead=ray(pos.x,-pos.y,h+.23,0,1,2)[0]
         for(const eye of eyes){
           assert(!overhead||overhead.point.y-h>eye+.17,JSON.stringify({pos,h,eye,name:overhead&&name(overhead)}))
           poses++
         }
       }
     }
     assert(pos.level===level&&Math.hypot(pos.x-u,pos.y+v)<.001,JSON.stringify({pos,u,v,level}))
   }
   walks++
 }
}
assert.equal(walks,54)
console.log('Controls stair and gallery', {walks,poses,eyes})
mesh.length=0
const {check,envelope,results}=await import('./check-mesh.mjs')
for(const point of samples)check(point)
for(let i=0;i<=400;i++){
 const [X,Z,S]=up.at(i/400),back=down.at(1-i/400)
 assert(Math.hypot(X-back[0],Z-back[1],S-back[2])<1e-6)
 envelope(X,S,Z,'X1527')
}
results()
