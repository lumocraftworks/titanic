// Love photo 6 controls, approach walks, combined floor, lining and both stair stages.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,floor,walk,nav,q,views,shortcuts,zone,travelSpeed} from './walk.js'
import {routes299} from './routes299.js'
import {routes33} from './routes33.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(value,ref,t=.002)=>Math.abs(value-ref)<t
const room=id=>atlas.spaces.find(o=>o.id===id)
const link=id=>atlas.links.find(o=>o.id===id)
const csv=readFileSync('docs/spaces/d291.csv','utf8').split('\n').map(r=>r.split(','))
const cross=csv.find(r=>r[0]==='cross')
const fit=u=>((75.00149-.01664439*u)+(74.77324-.01653399*u))/2
const [a,b,l,r]=room('D084').box
assert(near(a,fit(cross[4]),.01)&&near(b,fit(cross[3]),.01))
for(const [id,hand,scale] of [['D007','P',60.40],['D008','S',60.66]]){
 const ink=csv.find(row=>row[0]==='alley-'+hand)
 const [start,end,left,right]=room(id).box
 assert(near(left,(ink[5]-2015)/scale,.01)&&near(right,(ink[6]-2015)/scale,.01))
 assert(near(start,19.44)&&end===48.69)
 assert(hand==='P'?right===l:left===5.42&&r===4.22)
 assert(!clear((left+right)/2,-(start-.3),'d'))
}
for(const [id,one,two] of [['X1226','D007','D012'],['X699','D008','D014'],
 ['X700','D066','D008'],['X1595','D084','D007'],['X1596','D084','D066']]){
 const e=link(id)
 assert.equal(e.kind,'open edge')
 assert.deepEqual(e.spaces,[one,two])
 assert(room(one).access.includes(id)&&room(two).access.includes(id))
 const [,s,x]=e.points[0]
 assert(clear(x,-s,'d'))
}
for(const key of ['DPORT299','DCROSS299']){
 assert.equal(shortcuts.filter(s=>s===key).length,1)
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level))
}
assert.match(zone(0,-26.38,'d'),/cross passage/)
assert.match(zone(-6.125,-40,'d'),/port alley/)
const paths=[...routes299(),routes33(q)[0].slice(0,12)]
for(const path of paths)for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const [[x,s,k],...marks]=line,p={x,y:-s,level:k}
 for(const [u,v,level] of marks){
   const dx=u-p.x,ds=v+p.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(travelSpeed(speed)*.05))
   for(let i=0;i<n;i++){
     const before=floor(p.x,p.y,p.level)
     walk(p,1,0,Math.atan2(dx,-ds),d/n/travelSpeed(speed),speed)
     assert(Math.abs(before-floor(p.x,p.y,p.level))<=d/n+.002)
   }
   assert(Math.hypot(p.x-u,p.y+v)<.001&&p.level===level,JSON.stringify({u,v,p,level}))
 }
}

const layers=[]
function capture(o){
 if(!o.isMesh)return
 o.geometry.computeBoundingBox()
 const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
 if(box.min.y>-3||box.max.y< -10||box.min.z>50||box.max.z<14||box.min.x>7||box.max.x< -7)return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 layers.push(o)
}
for(const file of ['shell','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(capture)
}
function cast(x,s,z,dx,ds,dz,length){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,length)
 return ray.intersectObjects(layers,false)
}
const label=h=>h.object.userData.name||h.object.parent.userData.name
const slab=h=>label(h)==='shell.deck'
let samples=0,worst=0
function floorProbe(x,s){
 const y=floor(x,-s,'d')
 const down=cast(x,s,y+.25,0,0,-1,.78).filter(slab)
 const up=cast(x,s,y-.28,0,0,1,.58).filter(slab)
 const top=cast(x,s,y+2,0,0,1,1.4).filter(slab)
 assert(down.length&&up.length&&top.length,[x,s,'surfaces'])
 const errors=[down[0].point.y-y,up[0].point.y-y+.12,top[0].point.y-floor(x,-s,'C')+.145]
 worst=Math.max(worst,...errors.map(Math.abs))
 assert(errors.every(v=>Math.abs(v)<.003),[x,s,errors])
 assert(near(y-floor(x,-s,'E'),2.7432))
 samples++
}
for(const x of [-6.125,6.05,6.40])for(let i=0;i<112;i++)floorProbe(x,19.90+i*.25)
for(let i=0;i<52;i++)floorProbe(-5.19+.205*i,26.38)
for(const id of ['X1226','X699','X700','X1595','X1596']){
 const {width,points:[[,s,x]]}=link(id)
 const ds=s===48.69?1:0,dx=1-ds
 for(const side of [-1,1])for(const d of [0,width/2-.015,width/2+.015]){
   const X=x+side*ds*d,S=s+side*dx*d
   const hits=cast(X-.20*dx,S-.20*ds,floor(X,-S,'d')+1.60,dx,ds,0,.4)
   if(d<width/2)assert(!hits.length,[id,side,d,hits.map(label)])
   else if(ds){
     // Study 337 carries the alley to the entrance. The former
     // lengthwise probe now lies inside that wall. Measure its face.
     const wall=cast(x,s-.10,floor(X,-S,'d')+1.6,side,0,0,width/2+.02)[0]
     assert(wall&&label(wall)==='shell.chalk'&&near(wall.distance,width/2,.002))
   }else if(id==='X1596'&&side===1){
     // Both sides join the same unbroken after lining. Probe normally
     // from the landing since the transverse ray starts inside it.
     const wall=cast(x,s,floor(X,-S,'d')+1.6,0,side,0,width/2+.02)[0]
     assert(wall&&label(wall)==='shell.chalk'&&near(wall.distance,width/2,.002))
   }else assert(hits.length&&label(hits[0])==='shell.chalk',[id,side,d,hits.map(label)])
 }
}
const n=nav.stairs.findIndex(row=>row[0]==='Racquets D')
const [,lo,hi,x,u,v]=nav.stairs[n]
const rise=floor(x,-v,hi)-floor(x,-v,lo)
const steps=Math.ceil(rise/q.maxRiser)
assert.equal(steps,15)
assert(near(floor(x,-v,n),floor(x,-v,hi))&&near(floor(x,-u,n),floor(x,-u,lo)))
for(let i=0;i<steps;i++){
 for(const [f,mat,offset] of [[.5,'shell.deck',0],[.08,'bridge.Detail.Stair.'+n+'.port',.0085]]){
   const s=u+(v-u)*(i+f)/steps
   const y=floor(x,-s,lo)+rise*(i+1)/steps
   const h=cast(x,s,y+.11,0,0,-1,.22).find(t=>label(t)===mat)
   assert(h&&near(h.point.y,y+offset,.003),[i,s,mat,h?.point.y,y+offset])
 }
}
console.log(paths.length*6,'walks, five openings,',steps,'treads and nosings,',samples,'slab sections, max error mm',1000*worst)

// A walkable segment alone is insufficient. The decimetre graph must join
// the new alley at both ends to the existing Grand and racquets approaches.
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json','utf8'))
const node=(x,s,k='d')=>graph.findIndex(([u,v,z])=>k===z&&Math.abs(10*x-u)<=1&&Math.abs(10*s-v)<=1)
const start=node(-6.125,26.38)
assert(start>=0)
const reached=new Set([start])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const anchor of [[-5.8,57.1],[5.8,57.1],[4.8,20.68,'CourtE'],[-6.125,19.94]]){
 assert(reached.has(node(...anchor)),anchor)
}
// The forward return of D013 used to be more than 2 m from the
// nearest graph point. atlas-route.js only snaps within 1.25 m.
const [,archX,archY,,,archLevel]=views[shortcuts.indexOf('DARCH337')]
const nearby=graph.flatMap(([x,s,k],i)=>
 k===archLevel&&Math.hypot(x/10-archX,s/10+archY)<1.25?[i]:[])
assert(nearby.length&&nearby.every(i=>reached.has(i)))
