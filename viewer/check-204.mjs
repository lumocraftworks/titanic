import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,floor,walk,travelSpeed,clear} from './walk.js'

const parts=new Map(),hull=[]
for(const region of ['shell','bow','well','after','stern']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const key=o.userData.name
   const loft=o.parent?.userData.name==='Hull | station loft'
   if(!o.isMesh||!loft&&!/^shell\.Hold[1-6]\.(deck|chalk)$|\.HoldFrame204\.iron$/.test(key))return
   o.material.side=DoubleSide
   // Equal-sized hold strips can share GLTF index buffers. Preserve their ordering.
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   if(loft)hull.push(o)
   else parts.set(key,o)
 })
}
let rays=0,joins=0,steel=0,minimum=Infinity,walks=0
function ray(key,x,s,z,dx,ds,dy,limit=.35){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,limit)
 r.firstHitOnly=true
 rays++
 return r.intersectObjects(key==='hull'?hull:[parts.get(key)],false)[0]?.distance
}
const eq=(v,w,msg,e=.001)=>assert(Math.abs(v-w)<e,[msg,v,w])
assert.equal(nav.frames204.length,6)
for(const [no,k,a,b,inner,H,u,v,offset,r,lane] of q.cargo37){
 const [id,heights,frames]=nav.frames204[no-1]
 assert.equal(id,no)
 const base=s=>no===1?floor(q.cargo563[2],-s,'Peak')-H-q.cargo563[0]:q.levels[k]
 const shell='shell.Hold'+no+'.chalk'
 const deck='shell.Hold'+no+'.deck'
 const bars=['bow','bow','well','after','stern','stern'][no-1]+'.HoldFrame204.iron'
 const step=[24,36,36,36,36,27][no-1]*.0254
 const anchor=[-22.6292,-8.9132,6.6316,158.422,177.6244,194.0836][no-1]
 assert(frames[0]>a&&frames.at(-1)<b)
 if(no===6){
   assert.equal(frames.length,19)
   for(const [j,s] of frames.entries())eq(s-(j?frames[j-1]:anchor),(j<10?33:30)*.0254,no)
 }else if(no===2){
   // Study 626. Count from C at 95F. The trial changes spacing at 107F.
   assert.equal(frames.length,18)
   eq(6.6316-frames.at(-1),33*.0254,no)
   for(let i=1;i<frames.length;i++)eq(frames[i]-frames[i-1],(i<=6?30:33)*.0254,no)
 }else{
   eq((frames[0]-anchor)/step,Math.round((frames[0]-anchor)/step),no)
   for(let i=1;i<frames.length;i++)eq(frames[i]-frames[i-1],step,no)
 }
 const stations=[a,...frames,u,v,b].sort((i,j)=>i-j)
 for(const h of [-1,1]){
   function side(s,t){
     const z=base(s)
     const origin=no===1&&s>b?nav.return596.inner+.04:inner+.04
     const d=ray(shell,h*origin,s,z+t,h,0,0,15)
     assert(d,[no,h,s,t])
     return origin+d
   }
   // Probe both sides of each end closure, within 5 mm of its
   // intersection with the adjacent lining, including between rings.
   for(const [end,sign] of [[a,1],[no===1?nav.return596.end:b,-1]])for(let j=1;j<heights.length;j++){
     for(const ratio of [.025,.25,.5,.75,.975]){
       const t=heights[j-1]+ratio*(heights[j]-heights[j-1])
       const z=base(end),X=side(end+sign*.0005,t)-.005
       for(const d of [-1,1]){
         eq(ray(shell,h*X,end-d*.006,z+t,0,d,0,.013),.006,[no,end,h,t,d])
         joins++
       }
     }
   }
   for(let j=1;j<stations.length;j++){
     const s=(stations[j]+stations[j-1])/2,z=base(s)
     for(const t of [.01,...heights.slice(1,-1),H-.01]){
       const x=side(s,t),limit=ray('hull',0,s,z+t,h,0,0,16)
       assert(limit>x+.05,[no,h,s,t,limit,x])
       minimum=Math.min(minimum,limit-x)
     }
     // At No. 1 the eye eases over the cover. Probe the physical surface.
     const plate=no===1?z+(s>u&&s<v&&lane<r?q.cargo563[1]:0):floor(h*lane,-s,k)
     eq(ray(deck,h*lane,s,plate+.115,0,0,-1),.115,[no,s,'floor'])
     if((no===1||no===2||no===3||no===6)&&s>u&&s<v){
       assert.equal(ray(shell,h*lane,s,z+H-.12,0,0,1),undefined)
       eq(ray(shell,h*(r+.05),s,z+H-.12,0,0,1),.12,[no,s,'roof beside opening'])
     }else eq(ray(shell,h*lane,s,z+H-.12,0,0,1),.12,[no,s,'roof'])
   }
   for(const S of frames){
     const z=base(S+.030),opening=u-.08<S&&S<v+.08
     // Check the 10-inch beam soffit and the trimmed bay at each hatch.
     const sample=opening?offset+r+.28:inner+.33
     eq(ray(bars,h*sample,S+.03,z+H-.34,0,0,1),.086,[no,S,h,'channel'])
     if(opening){
       const X=offset||inner+.29
       assert.equal(ray(bars,h*X,S+.03,z+H-.34,0,0,1),undefined)
     }
     // At a side section, compare both ends of the web against the
     // local projected depth of its 254 mm channel.
     const j=heights.indexOf(H*.47)
     assert(j>0)
     const hs=heights[j-1],he=heights[j+1],t=heights[j]
     const B=side(S+.0002,t)
     const slope=(side(S+.0002,he)-side(S+.0002,hs))/(he-hs)
     const depth=.254*Math.hypot(1,slope)
     const origin=B-depth-.06
     eq(ray(bars,h*origin,S+.024,z+t+.0002,h,0,0),.06,[no,S,h,'inner flange'],.002)
     eq(ray(bars,h*(B+.06),S+.024,z+t+.0002,-h,0,0),.06,[no,S,h,'outer flange'],.002)
     steel++
   }
   // No. 5 port turns inboard before the closed 571 casing.
   const detour=no===5&&h<0
   if(detour)assert(!clear(h*lane,-b+.54,k))
   const path=detour?[[h*lane,a+.54],[h*lane,192.25],[-1.32,192.25],[-1.32,b-.54]]:
     [[h*lane,a+.54],[h*lane,b-.54]]
   for(const multiplier of [1,3,6]){
     const p={x:h*lane,y:-(a+.54),level:k}
     for(const [x,t] of [...path.slice(1),...path.slice(0,-1).reverse()]){
       const dx=x-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(multiplier),n=Math.ceil(time*30)
       for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),time/n,multiplier)
       assert(p.level===k&&Math.hypot(p.x-x,p.y+t)<.001,[no,t,p.x,p.y])
     }
     walks++
   }
   assert(!clear(h*lane,-a,k)&&!clear(h*lane,-b,k))
 }
 if(inner)assert(!clear(0,-(a+b)/2,k))
}
console.log(rays,'probes,',joins,'end seam samples,',steel,'frame sides,',walks,'longitudinal returns, minimum sampled lining to hull gap',minimum.toFixed(3),'m')
