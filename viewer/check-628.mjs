// 628. Probe the flaring sides, shelf and air escape on the dry side of the tank.
import {zone,nav,floor,walk,travelSpeed,clear,views,shortcuts} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const hull=[],all=[]
const bounds=new Box3(new Vector3(-5,-18,-38),new Vector3(5,2,-21))
for(const part of ['shell','bow','fine-bow']){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   if(o.parent?.userData.name==='Hull | station loft')hull.push(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   all.push(o)
 })
}
function cast(a,s,z,dx,ds,dz,length,meshes=all){
 const r=new Raycaster(new Vector3(a,z,s),new Vector3(dx,dz,ds),0,length)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
import {evidence} from './evidence.js'
const near=(u,v,e=.00003)=>assert(Math.abs(u-v)<e,[u,v,e])
const deck=all.filter(o=>o.userData.name==='shell.deck')
const oldRoof=all.filter(o=>o.userData.name==='shell.PeakRoof562.deck')
const ceiling=all.filter(o=>o.userData.name==='shell.Store628.deck')
const panel=all.filter(o=>o.userData.name==='shell.Store628.chalk')
const air=all.filter(o=>o.userData.name?.startsWith('bow.PeakAir628.'))
const frames=all.filter(o=>o.userData.name==='bow.PeakFrame628.iron')
assert(ceiling.length&&panel.length&&air.length&&frames.length&&oldRoof.length)
const boxes=all.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const contacts=b=>boxes.filter(([box,tree,inv])=>box.intersectsBox(b)&&tree.intersectsBox(b,inv)).map(r=>r[3])
const A=atlas.bulkheads.A,B=A-12*.3048,pitch=24*.0254
const X=-1.185,S=B-pitch*6.5
const width=(s,z,sign)=>cast(0,s,z,sign,0,0,8,hull).distance
for(const key of ['PEAK628','VENT628']){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
 for(const h of [1.15,1.65]){
   const p=cast(x,-y,floor(x,y,k)+h,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),5)
   assert(air.includes(p?.object),[key,p?.object.userData.name])
 }
 assert(evidence(zone(x,y,k)).links.some(([url])=>url.endsWith('Hemming01.php')))
}
// Two opposed angle flanges at the 14 trial frame stations.
let least=10,most=-1,number=0,minWeb=10,maxWeb=0
for(let f=141;f<=154;f++)for(const hand of [-1,1]){
 const s=B-(f-140)*pitch
 for(let i=0;i<=48;i++){
   const h=floor(1.38,-s,'Peak')+.015+i*2.31/48
   for(const ds of [.004,.035,.073,-.004,-.035,-.073]){
     const w=width(s+ds,h,hand)
     const inboard=cast(0,s+ds,h,hand,0,0,4,frames)?.distance
     const outboard=cast(hand*(w+.02),s+ds,h,-hand,0,0,.38,frames)?.distance-.02
     if(!inboard||!isFinite(outboard))throw Error([s,h,ds,w])
     if(ds>0){
       least=Math.min(outboard,least)
       most=Math.max(outboard,most)
     }else{minWeb=Math.min(w-inboard,minWeb);maxWeb=Math.max(w-inboard,maxWeb)}
     number++
   }
 }
}
assert(least>0&&most<.006&&minWeb>.239&&maxWeb<.245)
console.log({least,most,number,minWeb,maxWeb})
// At every supported visitor centre sampled, test a complete standing body.
let tested=0
for(let i=0;i<=310;i++){
 const s=-34.26+.025*i
 for(let j=-76;j<=76;j++){
   const x=j*.025
   if(!clear(x,-s,'Peak'))continue
   const h=floor(x,-s,'Peak')
   const body=new Box3(new Vector3(x-.21,h+.013,s-.21),new Vector3(x+.21,h+1.82,s+.21))
   assert.deepEqual(contacts(body),[],[x,s])
   tested++
 }
}
assert(tested>22000)
console.log({tested})
for(const obj of frames){
 const inv=obj.matrixWorld.clone().invert()
 for(const h of hull){
   const touch=obj.geometry.boundsTree.intersectsGeometry(h.geometry,inv.clone().multiply(h.matrixWorld))
   assert(!touch,'Exposed frame beyond the shell')
 }
}
let walks=0
const extra=nav.paths52.filter(path=>path[0][2]==='Peak'&&path[0][0]!==-.48)
assert.equal(extra.length,2)
for(const route of extra){
 for(const speed of [1,3,6])for(const rate of [20,30,60])for(const path of [route,[...route].reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:path[0][2]}
   for(const [a,s] of path.slice(1)){
     const dx=a-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*rate)
     for(let j=0;j<n;j++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,speed))
     near(p.x,a,.002);near(p.y,-s,.002)
   }
   walks++
 }
}
assert.equal(walks,36)
console.log({walks})
for(const x of [-.67,.67])for(const speed of [1,3,6]){
 const p={x,y:31.00,level:'Peak'}
 for(let i=0;i<95;i++)walk(p,1,0,0,1/20,speed)
 assert(Math.abs(p.x)<.06&&p.y>34.22&&p.y<=34.261)
}

// G extends around the existing 526 landing. A complete sheet aft of
// the ladder ends at the locker. Follow the actual loft on both skins.
const wing=(x,s,k,w)=>floor(w,-s,k)+(floor(3.3,-s,k)-floor(w,-s,k))*Math.max(0,Math.abs(x)-w)/(3.3-w)
let rim=0,caps=0,panels=0,edges=0,aperture=0
for(const d of [0,.085]){
 let tip=-36.5
 for(let i=0;i<6;i++)tip=cast(0,-35,wing(0,tip,'g',1.86)-d,0,-1,0,3,hull).point.z
 console.log('G stem and depth',tip,d)
 for(let j=0;j<201;j++)for(const side of [-1,1]){
   const s=tip+(j+.36)*(B+.037-tip)/201
   const height=x=>wing(x,s,'g',1.86)-d
   let w=0
   for(let k=0;k<5;k++)w=width(s,height(w),side)
   for(const dx of [-.0005,.0005]){
     const p=cast(side*(w+dx),s,height(w+dx)+.02,0,0,-1,.04,ceiling)
     assert.equal(!!p,dx<0,[s,w,dx])
     if(p){
       near(p.point.y,height(w+dx))
       assert(p.face.normal.y*(d?-1:1)>.99)
     }
     rim++
   }
   for(let i=0;i<13;i++){
     const x=side*w*(i+.39)/13
     const original=s> -28.22&&s<B&&Math.abs(x)<1.86
     const cut=Math.abs(x+.48)<.47&&Math.abs(s+26.85)<.47
     const p=cast(x,s,height(x)+.025,0,0,-1,.05,ceiling)
     assert.equal(!!p,!original,[x,s])
     if(p)near(p.point.y,height(x))
     const old=cast(x,s,height(x)+.025,0,0,-1,.05,deck)
     assert.equal(!!old,original&&!cut,[x,s])
     if(old)near(old.point.y,height(x),.0015)
     if(cut)aperture++
     caps++
   }
 }
}
assert(aperture>100)
for(const side of [-1,1])for(const sign of [-1,1]){
 const s=B+.037*side
 for(let i=0;i<=60;i++){
   const h=floor(1.38,-s,'Peak')+.01+i*2.33/60
   const w=width(s,h,sign)
   for(const dx of [-.0005,.0005]){
     const p=cast(sign*(w+dx),s+.02*side,h,0,-side,0,.04,panel)
     assert.equal(!!p,dx<0,[side,h,w,dx])
     if(p)near(p.point.z,s)
     edges++
   }
   for(let j=0;j<17;j++){
     const x=sign*w*(j+.373)/17
     const p=cast(x,s+.02*side,h,0,-side,0,.04,panel)
     near(p?.point.z,s)
     assert(p.face.normal.z*side>.99)
     panels++
   }
 }
}
console.log({rim,caps,aperture,edges,panels})

// Visual pipe ends, bore and outlet. Each deck remains solid. The open
// lip is at working height beneath the forecastle, away from the bitts.
const base=wing(X,S,'Peak',1.38),g=wing(X,S,'g',1.86),c=floor(X,-S,'L')
const collar=[base,g-.085,g,c-.11,c]
let pipe=0,bolts=0
for(const sign of [-1,1])for(let j=0;j<121;j++){
 const h=base+.01+j*(c+.96-base)/120
 if((h>g-.085&&h<g)||(h>c-.11&&h<c))continue
 const p=cast(X+.20*sign,S,h,-sign,0,0,.20,air)
 assert(p&&p.distance>.069&&p.distance<.132,[h,p?.distance])
 if(collar.every(z=>Math.abs(z-h)>.07))near(p.distance,.128,.003)
 pipe++
}
for(const h of [base,c])for(let i=0;i<6;i++){
 const a=i*Math.PI/3
 const p=cast(X+.106*Math.cos(a),S-.106*Math.sin(a),h+.06,0,0,-1,.03,air)
 near(p?.point.y,h+.048)
 bolts++
}
for(const [z,list] of [[base,oldRoof],[g,ceiling],[c,deck]]){
 near(cast(X,S,z+.02,0,0,-1,.04,list)?.point.y,z,.002)
 near(cast(X,S,z-.14,0,0,1,.11,list)?.point.y,z-(z===c?.11:.085),.002)
}
near(cast(X,S,c+1.05,0,0,-1,.5,air)?.point.y,c+.75)
near(cast(X+.075,S,c+1.05,0,0,-1,.5,air)?.point.y,c+1.018)
for(const k of ['L','Peak'])assert(!clear(X,-S,k))
for(const m of air)for(const f of [...hull,...frames]){
 assert(!m.geometry.boundsTree.intersectsGeometry(f.geometry,m.matrixWorld.clone().invert().multiply(f.matrixWorld)))
}
for(const speed of [1,3,6])for(const sign of [1,-1]){
 const p={x:sign===1?0:-.74,y:30.8,level:'L'}
 for(let i=0;i<30;i++)walk(p,1,0,-sign*Math.PI/2,.74/travelSpeed(speed)/30,speed)
 near(p.x,sign===1?-.74:0)
}
console.log({pipe,bolts})
// Measure the revised reservation at the nominal atlas elevation,
// distinct from the locally graded walking surface.
const store=atlas.spaces.find(o=>o.id==='Orlop001')
near(store.box[0],-35.674,.001)
near(store.box[1],A)
let inset=Infinity
for(const [s,l,r,z] of store.strip){
 near(l,-r)
 near(z,-16)
 for(const sign of [-1,1])inset=Math.min(inset,width(s,z,sign)-r)
}
console.log({inset})
assert(inset>.10)
if(!process.argv.includes('--geometry628')){
 const connected=new Set([graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)])
 for(const i of connected)for(const j of graph[i].slice(4))connected.add(j)
 for(const path of extra)for(const [x,s,k] of path){
    assert(graph.some(([u,t,l],i)=>l===k&&connected.has(i)&&Math.hypot(u/10-x,t/10-s)<.18),[x,s])
 }
 assert.deepEqual(store.access,['X210','X211'])
 for(const n of [211,212])assert.equal(atlas.links.find(r=>r.id==='X'+n).kind,'review')
}
// Gross floor area only. The ladder, air pipe, framing and body inset
// all consume space inside this boundary.
let start=-36.6
for(let i=0;i<5;i++)start=cast(0,-35,wing(0,start,'Peak',1.38),0,-1,0,3,hull).point.z
const ds=(B-.037-start)/800
let gross=0
for(let j=0;j<800;j++)for(const sign of [-1,1]){
 const s=start+ds*(j+.5)
 let w=0
 for(let i=0;i<4;i++)w=width(s,wing(w,s,'Peak',1.38),sign)
 gross+=w*ds
}
near(gross,25.45,.02)
console.log({gross})
