import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav,q} from './walk.js'
const meshes=new Map()
async function load(name){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh){o.material.side=DoubleSide;meshes.set(o.userData.name,o)}})
}
await load('shell')
const minimum={}
for(const [id] of nav.boats){
 const key=String(id).padStart(typeof id==='number'?2:1,'0')
 const obj=meshes.get('shell.Boat.'+key+'.chalk')
 const v=obj.geometry.attributes.position
 const level=['A','B'].includes(id)?'F':'T'
 let low=Infinity
 for(let i=0;i<v.count;i++){
   const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(obj.matrixWorld)
   low=Math.min(low,p.y-floor(p.x,-p.z,level))
 }
 minimum[key]=+low.toFixed(3)
}
console.log('Hull clearances (m)',minimum)
let contact=0,ends=0
const deck=meshes.get('shell.deck')
for(const [id,x,s,L] of nav.boats){
 const folded=typeof id==='string',key=folded?id:String(id).padStart(2,'0')
 assert(minimum[key]>(folded?q.foldedBed[0]:.4),key)
 if(id<=2)continue
 const level=['A','B'].includes(id)?'F':'T'
 const cradle=meshes.get('shell.Cradle.'+key+'.deck')
 for(const j of [-1,1]){
   const u=s+j*L*(folded?q.foldedBed[1]:.27)
   const top=floor(x,-u,level)
   const ray=new Raycaster(new Vector3(x,top-.09,u),new Vector3(0,1,0),0,1)
   const surface=ray.intersectObject(deck).find(h=>Math.abs(h.point.y-top)<.01)
   const foot=ray.intersectObject(cradle)[0]
   assert(surface&&foot&&Math.abs(surface.point.y-foot.point.y)<.01,key)
   contact++
 }
}
const wall=meshes.get('shell.chalk')
// The two lobby modules must meet between pairs and close above each head.
for(const side of [-1,1])for(const s of [56.67,58.23,59.74,59.76,61.86]){
 const door=s===56.67||s===61.86,x=side*8.06
 for(const h of [1.12,1.68,2.14,2.24]){
   const ray=new Raycaster(new Vector3(x-.25,floor(x,-s,'B')+h,s),new Vector3(1,0,0),0,.5)
   assert.equal(ray.intersectObject(wall).length===0,door&&h<2.12,[x,s,h].join())
 }
}

for(const [a,b,widths] of [[48,59.75,{A:8.6,B:8.06,T:7.65}],[129,136.2,{A:9.05,B:7.35}]]){
 for(const [level,width] of Object.entries(widths)){
   const first=level==='A'&&a===48?55.878:a // Study 289, aft wall of A-34/35
   for(const sign of [-1,1])for(const s of [first,level==='T'?(sign<0?65.8:62):level==='A'&&a===48?q.publicA.forward[0]:b])for(const h of [.12,1.13,1.7,2.41]){
     const x=sign*((s===136.2&&level==='A'?q.smokeBase:width)-.42)
     const dir=s===first?-1:1
     const ray=new Raycaster(new Vector3(x,floor(x,-s,level)+h,s-dir*.22),new Vector3(0,0,dir),0,.19)
     // B now continues directly into the forward entrance return.
     const open=level==='B'&&(s===59.75||s===48) // the narrow strips now span station 48
     assert.equal(ray.intersectObject(wall).length===0,open,[s,x,h,level].join())
     ends++
   }
   if(a===129&&level==='B')continue
   for(const sign of [-1,1])for(const h of [1.12,1.68]){
     const s=a===48?(level==="A"?60.92:level==="B"?56.67:58.23):132,x=sign*width
     const ray=new Raycaster(new Vector3(x-.25,floor(x,-s,level)+h,s),new Vector3(1,0,0),0,.5)
     assert(!ray.intersectObject(wall).length,'Door '+[x,s,h])
   }
 }
}
console.log(contact,'bearing checks and',ends,'wall probes passed. Side entrances open.')
// Check that the material batches really contain the corresponding hardware
// on both sides, including the section change at 65 m.
for(const file of ['bridge','fine-bridge','amidships','fine-amidships','after','well','stern','bow'])await load(file)
let fittings=0
for(const side of [-1,1]){
 for(const [first,n] of [[30.1,13],[48.87,29]])for(let i=0;i<n;i++){
   const s=first+i*1.3716
   const part=(s<65?'bridge':'amidships')+'.Detail.SashHardware.'+Math.floor(s/6)+'.buff'
   const p=new Vector3(side*12.77,floor(13.12,-s,'A')+1.052,s+.32)
   assert(new Raycaster(p,new Vector3(side,0,0),0,.28).intersectObject(meshes.get(part)).length,part)
   fittings++
 }
 for(const [level,x,s] of [['A',9.53,39],['B',9.63,72],['C',8.91,171],['U',9.8975,4],['V',4.355,201]]){
   const section=s<15?'well':s<65?'bridge':s<128?'amidships':s<184?'after':'stern'
   const part=section+'.Returns.'+level+'.port'
   const p=new Vector3(side*(x-.14),floor(x,-s,level)+.074,s)
   assert(new Raycaster(p,new Vector3(side,0,0),0,.28).intersectObject(meshes.get(part)).length,part)
 }
}
console.log(fittings,'sash pulls and paired wall trims on A, B, C and D passed')
// A narrow return can occlude all the glass even when its arch is visible.
let panes=0
for(const [kind,x,stations] of [['GrandBay',8.6,[57.28,59.10,62.75,64.60]],['Saloon',9.05,[130.5,133.5]]]){
 const glass=meshes.get('shell.'+kind+'.glass')
 for(const sign of [-1,1])for(const s of stations){
   const ray=new Raycaster(new Vector3(sign*(x+.35),floor(x,-s,'A')+1.42,s),new Vector3(-sign,0,0),0,.5)
   const pane=ray.intersectObject(glass)[0],face=ray.intersectObject(wall)[0]
   assert(pane&&(kind==='GrandBay'?!face:face&&pane.distance<face.distance-.015),kind+' obscured at '+s)
   if(kind==='Saloon')assert(Math.abs(s-132)>.84+.4+.1)
   panes++
 }
}
for(const x of [-5.61,-4.10]){
 const s=q.publicA.forward[0]
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'A')+1.42,s+.35),new Vector3(0,0,-1),0,.5)
 assert(ray.intersectObject(meshes.get('shell.GrandEnd.glass')).length&&!ray.intersectObject(wall).length)
 panes++
}
console.log(panes,'Grand Staircase panes clear the exterior walls')
// Cross the forward streaming seam in compact mode. The pull on each
// side of the seam must still be ray-pickable at both eye heights.
const {Scene}=await import('three')
const {stream}=await import('./stream.js')
const {assets}=await import('./sections.js')
globalThis.window={bundled:Object.fromEntries(assets.map(k=>[k,readFileSync('dist/form/'+k+'.glb','base64')]))}
const world=new Scene()
const manager=await stream(world,{shadowMap:{}})
for(const s of [64.9,65.1])for(const sign of [-1,1])for(const h of [1.12,1.68]){
 const eye=new Vector3(sign*11.9,floor(11.9,-s,'A')+h,s)
 for(let i=0;i<100;i++){
   if(manager.update(s,false,true,eye)&&!manager.pending.size)break
   await new Promise(resolve=>setTimeout(resolve,20))
 }
 manager.closeDetail(eye)
 for(const [file,i] of [['fine-bridge-high',11],['fine-amidships',12]]){
   const t=48.87+1.3716*i
   const p=new Vector3(sign*12.77,floor(13.12,-t,'A')+1.052,t+.32)
   const ray=new Raycaster(p,new Vector3(sign,0,0),0,.28)
   const live=manager.live.get(file).userData.close.filter(o=>o.visible&&!o.isInstancedMesh)
   assert(ray.intersectObjects(live).length,file+' at '+s)
 }
}
manager.update(96,true,true)
assert.equal(manager.live.size,0)
assert(world.getObjectByName('shell'))
delete globalThis.window
console.log('Compact mode keeps both sets of pulls visible across 65 m, then releases local geometry')
