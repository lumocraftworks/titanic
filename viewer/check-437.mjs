// Forward E Deck inside bank. Check the five real apertures, both ends of
// the existing alley, the occupied room envelopes and the casing boundary.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,DoubleSide,Group,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,move,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'

const near=(x,y,eps=.001)=>assert(Math.abs(x-y)<eps,[x,y])
const names=['E-11','E-12','E-14','E-15','Stewardess']
const limits=[30.85,33.95,37.05,40.15,43.25,46.10],centres=[33.30,36.40,39.50,42.60,45.48]
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const rooms=nav.lowerRooms.slice(326,331),doors=rooms.map(r=>sys.leaves.find(d=>d.label===r[5]))
assert.deepEqual(rooms.map(r=>r[5]),names.map(n=>'E Deck · '+n))
assert.deepEqual(nav.frames437.map(([name,no,,,,,,up])=>[name,no,up]),names.slice(0,4).map(n=>[n,1,false]))
assert.equal(nav.fit437.length,20)
const mirrors=nav.mirrors220.filter(m=>m.family==='E inner washstand')
assert.equal(mirrors.length,4)
const group=new Group(),shell=[],verts=[],jamb=[]
for(const key of ['bridge','fine-bridge','shell']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh)return
   if(/^shell\.(chalk|deck|iron)$/.test(name)){
     o.material.side=DoubleSide
     o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
     o.raycast=acceleratedRaycast
     shell.push(o)
   }
   if(!(/\.LowerLeaf\.|\.(Berth|Inner)437\./).test(name))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,geo,o.material))return
   const v=(geo.index?geo.toNonIndexed():geo).attributes.position.array
   if(name.includes('437.'))verts.push(...v)
   else if(name.includes('.FixedJamb.'))for(let i=0;i<v.length;i+=9)
     if(doors.some(d=>Math.abs(v[i]-d.x)<.22&&Math.abs(v[i+2]-d.s)<.46&&Math.abs(v[i+1]-d.z-1)<1.4))
       jamb.push(...v.subarray(i,i+9))
 })
}
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
assert.equal(jamb.length,5*48*9)
const furniture=mesh(verts)
assert(measure(furniture,mesh(jamb))>.063)
const counts=new Map()
for(let j=0;j<verts.length;j+=3){
 const [x,y,s]=verts.slice(j,j+3)
 const fit=nav.fit437.find(([,,X,S,W,D])=>Math.abs(x-X)<W/2+.001&&Math.abs(s-S)<D/2+.001)
 assert(fit,[x,y,s])
 counts.set(fit,(counts.get(fit)||0)+1)
 const h=y-floor(x,-s,'E')
 assert(h>-.006&&h<1.95,[fit[0],fit[1],x,y,s,h])
}
assert.equal(counts.size,20)
function hit(x,s,h,dx,dy,ds,length){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'E')+h,s),new Vector3(dx,dy,ds),0,length)
 ray.firstHitOnly=true
 return ray.intersectObjects(shell,false)[0]?.distance
}
let sections=0,approaches=0,walks=0,sweeps=0
useDoorCollision(sys.blocks)
try{
 for(const key of ['EINNER437','EALLEY437']){
   const [,x,y,,,k]=views[shortcuts.indexOf(key)]
   assert(k==='E'&&clear(x,y,k))
 }
 for(const [i,d] of doors.entries()){
   const [k,a,b,l,r]=rooms[i],t=d.s
   assert.deepEqual([k,a,b,l,r],['E',limits[i],limits[i+1],3.65,6.18])
   near(t,centres[i]);near(d.x,r);near(d.w,.69)
   assert.deepEqual([d.ux,d.us,d.turn],[0,1,-1])
   const fits=nav.fit437.filter(([name])=>name===names[i])
   assert.deepEqual(fits.map(row=>row[1]),i===4?[]:['Berth','Settee','Washstand','Dressing table','Wardrobe'])
   for(const row of fits){
     const [,kind,x,s,w,h]=row
     assert(x-w/2>l+.037&&x+w/2<r-.041&&s-h/2>a+.037&&s+h/2<b-.037)
     assert(!clear(x,-s,k))
     if(kind==='Berth'){near(h,1.974);near(w,.741);near(s-h/2,a+.080)}
     if(kind==='Washstand')assert(mirrors.some(m=>Math.abs(m.center[2]-s)<.001&&m.normal[0]===1))
   }
   for(let j=0;j<13;j++)for(let n=0;n<13;n++){
     const x=l+(r-l)*(j+.5)/13,s=a+(b-a)*(n+.5)/13
     near(hit(x,s,.18,0,-1,0,.23),.18,.006)
     near(hit(x,s,1.10,0,1,0,1.65),2.6232-1.10,.006)
     sections++
   }
   for(let j=0;j<19;j++){
     const s=a+.10+j*(b-a-.20)/18
     near(hit(l+.3,s,1,-1,0,0,.40),.263)
     assert(!clear(l,-s,k))
     if(Math.abs(s-t)>.363)near(hit(r-.3,s,.97,1,0,0,.40),.259)
   }
   for(const h of [.3,1.1,1.88])assert.equal(hit(5.95,t,h,1,0,0,.52),undefined)
   const v=[]
   for(const {ranges,original} of group.userData.doors)for(const r of ranges)
     if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
   assert.equal(v.length,668*9)
   const panel=mesh(v)
   for(let j=0;j<=180;j++){
     assert(beyond(furniture,panel,hinge(d,j),.018),[d.label,j])
     sweeps++
   }
   for(const e of doors)sys.set(e,false)
   sys.advance(1)
   assert(!clear(d.x,-t,k))
   for(const side of [-1,1])
     assert.equal(sys.target({x:d.x+side*.43,z:t,y:d.z+1.4},{x:-side,z:0},k),d)
   for(const all of [false,true]){
     for(const e of doors)sys.set(e,e===d||all)
     sys.advance(1)
     if(!all)for(const side of [-1,1]){
       const p={x:d.x+side*.4,y:-t,level:k}
       move(p,-side*.8,0)
       near(p.x,d.x-side*.4)
       approaches++
     }
     const ends=[[4.83,a+.8]]
     if(i<4)ends.push([4.83,a+1.5],[4.60,b-.49],[5.16,t])
     for(const begin of [28.1,51.95])for(const end of ends){
       const steps=[[6.85,begin],[6.85,t],[4.83,t],end].map(([x,s])=>[x,s,k])
       for(const speed of [1,3,6])for(const reverse of [false,true]){
         const path=steps.slice()
         if(reverse)path.reverse()
         const [x,s,level]=path.shift(),p={x,y:-s,level}
         for(let n=0;path.length&&n<1000;n++)assert(!stepRoute(p,path,1/35,speed).blocked,d.label)
         assert(!path.length,JSON.stringify([d.label,p,path]))
         walks++
       }
     }
   }
 }
}finally{useDoorCollision(null)}
console.log({sections,sweeps,approaches,walks,furnitureTriangles:verts.length/9})
