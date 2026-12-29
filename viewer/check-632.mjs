// No. 6. Refit the transverse members and screen a full vertical body for obstructions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {evidence} from './evidence.js'
import {nav,q,zone,views,shortcuts,floor,clear,ladder,escapeAt,walk,travelSpeed} from './walk.js'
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
const meshes=[]
const bounds=new Box3(new Vector3(-7,-19,194),new Vector3(7,1,212))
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
const grade=t=>floor(2.80,-t,'i')
const ray=(x,h,t,X,Y,T,max)=>new Raycaster(new Vector3(x,h,t),new Vector3(X,Y,T),0,max).intersectObjects(meshes,false)
const name=o=>o.object.userData.name
// Court sheet 14b. Study 335 crop at (1390,3000), row 899.
// Relative scale from the perpendiculars, independent of O to P.
const ruler=[1321.5,1285.5,1255,1222.5,1187.5,1153,1120.5,1083.5,1045.5,1014,982,
             953.5,919.5,889.5,856,821,793.5,765.5,731,701,668,640,610.5]
let residual=0
const station=i=>O+.0254*(Math.min(10,i-111)*33+Math.max(0,i-121)*30)
const frames=nav.frames204[5][2]
assert.equal(frames.length,19)
for(const [i,c] of ruler.entries()){
 const d=Math.abs((ruler[0]-c)*259.08/10530+O-station(111+i))
 assert(d<.13,[i,c,d])
 residual=Math.max(residual,d)
 if(i>0&&i<20)near(frames[i-1],station(111+i))
}
near(station(115),s)
near(station(131),b,.025)
near(station(133)-P,.1524)
let plates=0
for(const [n,l,h,y0,y1,edge] of [[115,824,831,321,587,3.43],[121,618,627,353,576,2.87],
                                  [125,509,514,397,532,1.74],[127,451,453,372,553,2.33]]){
 const t=station(n),unit=(P-O)/(956-282)
 for(const col of [l,h])near(P-(col-282)*unit,t,.34)
 near(edge*2,(y1-y0)*unit,.025)
 for(const d of [-1,1]){
   const width=ray(0,z+.005,t,d,0,0,8).find(o=>name(o)==='shell.Hold6.chalk').distance
   assert.equal(width<edge,n===127)
   if(n===127){
     const foot=ray(d*edge,z+1,t,0,-1,0,.8).find(o=>name(o)==='shell.Hold6.chalk')
     near(foot.point.y-z,.664,.006)
   }
   for(const H of [.93,1.55,2.17]){
     const crossing=x=>ray(d*x,z+H,t-.085,0,0,1,.11).filter(o=>name(o)==='shell.Aft632.iron')
     const pair=crossing(edge+.03)
     assert.equal(pair.length,2,[n,d,H])
     near(pair[0].point.z,t-.020)
     near(pair[1].point.z,t-.008)
     assert(!crossing(edge-.04).length)
     const side=ray(d*(edge-.12),z+H,t-.014,d,0,0,.18)
     near(side.find(o=>name(o)==='shell.Aft632.iron')?.distance,.120)
     near(side.find(o=>name(o)==='stern.Aft632.iron')?.distance,.108)
     plates++
   }
   if(n===115||n===125){
     assert(!clear(d*(edge-.15),-t,k))
     assert(clear(d*(edge-.28),-t,k))
     const stop={x:d*(edge-.145),y:-t-.57,level:k}
     assert(clear(stop.x,stop.y,k))
     for(let j=0;j<6;j++)walk(stop,1,0,0,1/60,6)
     assert(-stop.y>t+.21)
   }
 }
}
const index=meshes.map(m=>[m,m.matrixWorld.clone().invert(),new Box3().setFromObject(m)])
const contacts=box=>index.filter(([m,inverse,bb])=>bb.intersectsBox(box)&&m.geometry.boundsTree.intersectsBox(box,inverse)).map(([m])=>m.userData.name)
const body=(x,t,lo,hi)=>new Box3(new Vector3(x-.21,lo,t-.21),new Vector3(x+.21,hi,t+.21))
// Compare the proposed X337 axis and three alternatives including the
// forward end of the trunk. Keep all the removable elements installed.
const proposed=link('X337').points.at(-1)
near(proposed[1],s)
near(proposed[2],r-.32)
const banks=[['Hold6','i',2.8,.199],['Hatch602','h',2.8,.1532],['Hatch605','N',2.9,.1532]]
let lines=0,beamHits=0,coverHits=0
for(const [dx,ds,R,T] of [[-1,0,r,(v-u)/2],[1,0,r,(v-u)/2],[0,-1,(v-u)/2,r],[0,1,(v-u)/2,r]]){
 const limit=Math.floor((T-.45)*10)
 for(let i=-limit;i<=limit;i++){
   const x=dx*(R-.32)+Math.abs(ds)*i/10,t=s+ds*(R-.32)+Math.abs(dx)*i/10
   assert(clear(x,-t,k))
   const rise=ray(x,z+.1,t,0,1,0,-4.50-z-.1)
   const hits=new Set(contacts(body(x,t,z+.05,-4.50)))
   for(const [id,level,at,base] of banks){
     const h=floor(at,-t,level)+base
     const key='shell.'+id+'.deck'
     assert(hits.delete(key))
     hits.delete('stern.'+id+'.iron') // joint lines and beam, tested separately
     near(rise.find(o=>name(o)===key)?.point.y,h)
     coverHits++
     const other=contacts(body(x,t,h-.20,h-.035))
     if(other.length){
       assert(other.every(o=>o==='stern.'+id+'.iron'),other)
       beamHits++
     }
     assert.equal(Boolean(other.length),Math.abs(t-s)<.265,[id,x,t])
   }
   assert.equal(hits.size,0,[x,t,...hits])
   lines++
 }
}
assert.deepEqual([lines,coverHits,beamHits],[132,396,30])
const [title,X,Y,yaw,pitch,level]=views[shortcuts.indexOf('WEB632')]
assert.equal(level,k)
assert(clear(X,Y,k))
assert(evidence(title).links.some(([url])=>url.includes('/n320/')))
assert.equal(zone(X,Y,k),'Cargo inspection · No. 6')
for(const h of [1.15,1.65]){
 const first=ray(X,z+h,-Y,Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw),7)[0]
 assert.equal(name(first),'shell.Aft632.iron')
 near(first.point.z,station(115)-.02)
}
let minimum=Infinity,walks=0,steps=0
for(const route of nav.frame632.paths){
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const path of [route,[...route].reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:k}
   for(const [x,t] of path.slice(1)){
     const dx=x-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(time*hz)
     for(let j=0;j<count;j++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),time/count,speed))
       assert(clear(p.x,p.y,k)&&p.level===k&&!ladder(p)&&!escapeAt(p))
       near(floor(p.x,p.y,k),z)
       const hit=contacts(body(p.x,-p.y,z+.05,z+1.82))
       assert.equal(hit.length,0,[p.x,-p.y,...hit])
       near(ray(p.x,z+.05,-p.y,0,-1,0,.1).find(o=>name(o)==='shell.Hold6.deck')?.point.y,z)
       const head=ray(p.x,z+.05,-p.y,0,1,0,5)[0].point.y-z
       assert(head>1.82)
       minimum=Math.min(minimum,head)
       steps++
     }
     near(p.x,x)
     near(-p.y,t)
   }
   walks++
 }
}
assert.equal(walks,90)
if(!process.argv.includes('--geometry632')){
 const graph=read('paths37')
 const within=([x,t,key])=>key===k&&t/10>a&&t/10<b
 const set=new Set([graph.findIndex(within)])
 for(const i of set){
   const row=graph[i]
   assert(within(row)&&row[3]==='Orlop')
   assert(clear(row[0]/10,-row[1]/10,k),row.slice(0,3))
   for(const j of row.slice(4))set.add(j)
 }
 assert.equal(set.size,graph.filter(within).length)
 for(const sign of [-1,1])assert([...set].some(i=>sign*graph[i][0]>=33))
 console.log('Single isolated Orlop cargo walk',set.size)
}
console.log({residual,plates,lines,coverHits,beamHits,walks,steps,minimum})
