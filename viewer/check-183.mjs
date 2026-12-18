import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear} from './walk.js'
import {doorSystem} from './doors.js'
const parts=new Map(),objects=[]
for(const region of ['shell','room-bridge-3','bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
   objects.push(o)
 })
}
let count=0
function hit(name,x,s,h,dx,ds,dy,limit=.4){
 count++
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObject(parts.get(name),false)[0]?.distance
}
function near(v,t,tol,info){
 assert(Math.abs(v-t)<tol,[info,v,t])
}
for(const id of ['C-40','C-42','C-44','C-46']){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 const [,s,x,w,,axis]=nav.roomDoors.find(t=>t[4]===id)
 const light=nav.cabinLights.find(t=>t.room===id)
 const z=(X,S)=>floor(X,-S,'C')
 for(let i=0;i<20;i++)for(let j=0;j<20;j++){
   const X=l+.12+(r-l-.24)*i/19,S=a+.12+(b-a-.24)*j/19
   near(hit('shell.deck',X,S,z(X,S)+.1,0,0,-1),.1,.004,id+' floor')
   near(hit('shell.chalk',X,S,z(X,S)+2.4,0,0,1),.137,.004,id+' cap')
 }
 for(const cross of [true,false])for(const d of [-1,1]){
   const line=cross?d<0?l:r:d<0?a:b
   const shell=cross&&d<0&&light
   const dx=cross?d:0,ds=cross?0:d
   for(let j=0;j<=40;j++){
     const t=cross?a+.11+(b-a-.22)*j/40:l+.11+(r-l-.22)*j/40
     if(!cross&&line===s&&Math.abs(t-x)<w/2)continue
     if(shell&&Math.abs(t-light.s)<light.w)continue
     const X=cross?line:t,S=cross?t:line
     for(const side of [-1,1]){
       const offset=shell&&side>0?.13:.09
       for(const H of [.008,1.4,2.52]){
         const name=shell?'shell.CabinLining.chalk':'shell.chalk'
         near(hit(name,X+side*dx*offset,S+side*ds*offset,z(X,S)+H,-side*dx,-side*ds,0),offset-(shell&&side>0?.01:.05),.001,[id,line,side,H])
       }
     }
   }
 }
}
const base=count
for(const id of ['C-40','C-42','C-44','C-46']){
 const [,s,x,w,,axis]=nav.roomDoors.find(t=>t[4]===id)
 for(const sign of [-1,1])for(const i of [-.425,-.3,0,.3,.425]){
    const X=x+i
    for(const H of [.048,.3,1.15,2.03,2.05,2.12,2.166,2.18,2.26,2.4]){
      const names=['shell.deck','shell.chalk','shell.buff','bridge.RoomLeaf.deck','shell.CabinHead70.deck']
      assert(names.some(name=>hit(name,X,s-.14*sign,floor(x,-s,'C')+H,0,sign,0,.28)!==undefined),[id,sign,i,H])
    }
 }
}
const trim='room-bridge-3.Return183.chalk'
for(const id of ['C-40','C-42','C-44','C-46']){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 const [,s,x,w]=nav.roomDoors.find(t=>t[4]===id)
 for(const side of [-1,1])for(const across of [true,false]){
   const u=across?(side<0?l:r):(side<0?a:b)
   const dx=across?side:0,ds=across?0:side
   for(let i=1;i<12;i++){
     const t=across?a+(b-a)*i/12:l+(r-l)*i/12
     const X=across?u:t,S=across?t:u
     for(const [H,D] of [[.08,.016],[.148,.023],[2.397,.018],[2.433,.033],[2.458,.049],[2.50,.065]]){
       const dist=hit(trim,X-.17*dx,S-.17*ds,floor(X,-S,'C')+H,dx,ds,0,.16)
       if(!across&&s===u&&H<.2&&Math.abs(t-x)<=w/2+.078){
         assert.equal(dist,undefined)
       }else near(dist,.12-D,.0005,[id,t,H])
     }
   }
 }
}
const heater='room-bridge-3.Heater183.'
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
assert.deepEqual(nav.heaters183.map(t=>t[0]),['C-40','C-42'])
for(const [id,x,s,w,h] of nav.heaters183){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===id)
 const d=doors.leaves.find(t=>t.label===id)
 const H=floor(x,-s,'C')
 assert(!clear(x,-s,'C'))
 assert(x+w/2<d.hx-.1&&s-h/2>a+.073&&x-w/2>l+.073)
 const [,,,S,,length]=nav.fit28.find(t=>t[0]===id&&t[1]==='Bed')
 near(S-length/2-s-h/2,.065,.001,id)
 assert(clear(x+1.055,-54.52,'C'))
 const eye=new Vector3(x+1.055,floor(x+1.055,-54.52,'C')+1.60,54.52)
 for(const h of [.0675,.09,.18,.25,.32,.396])for(const v of [-.1,-.05,0,.05,.1]){
   const ray=new Raycaster(eye,new Vector3(x+.06,floor(x,-s,'C')+h,s+v).sub(eye).normalize(),0,2.2)
   ray.firstHitOnly=true
   const name=ray.intersectObjects(objects,false)[0]?.object.userData.name
   assert(name?.startsWith(heater),[id,h,v,name])
   count++
 }
 for(const side of [-1,1]){
   for(let i=0;i<11;i++){
     const v=hit(heater+'chalk',x+.17,s+side*.056,H+.169+.017*i,-1,0,0)
     near(v,.104,.0005,[id,'upper grille',i])
   }
   for(const end of [-1,1]){
     const X=x+side*.048,T=s+end*.094
     near(hit(heater+'iron',X,T,floor(X,-T,'C')-.08,0,0,1),.078,.0005,id)
   }
 }
 for(let i=0;i<4;i++)
   near(hit(heater+'buff',x+.17,s,H+.0675+.023*i,-1,0,0),.1035,.0005,[id,'lower grille',i])
 for(let i=-12;i<=12;i++)
   near(hit(heater+'buff',x,s+i*.009,H+.5,0,0,-1),.1015,.0005,[id,'top',i])
 for(let i=-8;i<=8;i++)
   near(hit(heater+'buff',x+.17,s+i*.013,H+.154,-1,0,0),.099,.0005,[id,'rim',i])
}
console.log(base,'enclosure samples and',count-base,'door, lining and heater rays in four cabins')
