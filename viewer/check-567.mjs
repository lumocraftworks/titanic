// Study 567. Compare diagram measurements with the exported crew route.
// A lowering trial tests the current casing. It does not locate a historic one.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const q=JSON.parse(readFileSync('exterior/controls.json'))
const {B,C,D}=JSON.parse(readFileSync('docs/spaces/manifest.json')).bulkheads
const hull=[],parts=[],plate=[]
const f=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
scene.updateMatrixWorld(true)
scene.traverse(m=>{
 if(!m.isMesh)return
 const key=m.userData.name||m.name
 const group=key.startsWith('Hull_stations')?hull:key==='shell.TankTop563.deck'?plate:
   ['shell.deck','shell.chalk','shell.iron'].includes(key)?parts:null
 if(!group)return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 m.raycast=acceleratedRaycast
 group.push(m)
})
const ray=(x,s,z,u,w,l,ms)=>new Raycaster(new Vector3(x,z,s),new Vector3(u,w,0),0,l).intersectObjects(ms,false)
const width=(s,z,h=1)=>Math.abs(ray(0,s,z,h,0,10,hull)[0].point.x)
const ft=.3048,bottom=q.keel+5.25*ft,full=10.5*ft,threshold=3.25*ft
const fix=v=>Number(v.toFixed(4)),show=xs=>xs.map(fix)
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
near(C-B,51*ft)
near(D-C,51*ft)
const m=(D-B)/(1482-228),m2=(D-B)/(1393-205)
const centre=B+(1393-1362)*m2
for(const [column,r,d,k] of [[1388,99.5,204.5,233.5],[829,97.5,197.5,226.5],[247,94,189.5,219.5]]){
 const rise=(k-d)*full/(k-r)
 assert(rise>.68&&rise<.78)
 near((k-r)*m,full,.13)
 console.log('column, rise at equal axes, rise at 10 ft 6 in, clear height',show([column,(k-d)*m,rise,full-rise]))
}
console.log('Plate V spiral centre and three passage widths',show([centre,106*m2,104.5*m2,101.5*m2]))
const current=q.levels.Pipe,trial=bottom+28*.0254,roof=bottom+full
near(q.crew37.height,full)
for(const s of [-11.7,-11.45,-11,-10.02,-9.4]){
 const top=ray(.01,s,current+.25,0,-1,2,plate)[0].point.y
 near(top,bottom)
 const floor=ray(.01,s,current+.25,0,-1,2,parts)
 near(floor[0].point.y,current)
 near(floor.at(-1).point.y-top,1.389)
 for(const h of [-1,1]){
   near(Math.abs(ray(0,s,current+.005,h,0,3,parts).at(-1).point.x),2.185)
   assert.equal(ray(0,s,current-.65,h,0,3,parts).length,0)
 }
}
const hits=ray(.01,-6,current+.1,0,1,4,parts)
near(hits[0].point.y,current+full)
near(hits.at(-1).point.y,current+full+.07)
for(const h of [-1,1]){
 near(Math.abs(ray(0,-6,current+1,h,0,1,parts)[0].point.x),q.crew37.half-.025)
}
for(const [name,z] of [['2 ft',bottom+2*ft],['28 in',trial],['2½ ft',bottom+2.5*ft],['current',current]]){
 let wall=Infinity,contact=0,flat=Infinity
 for(const hand of [-1,1])for(let i=0;i<=256;i++){
   const t=-11.73+i*.01,g=width(t,z,hand)-2.185
   wall=Math.min(wall,g)
   if(g<0)contact++
   flat=Math.min(flat,width(t,z-.085,hand)-2.16)
 }
 if(name==='current'){
   assert(wall>0&&wall<threshold&&flat>0)
   assert.equal(contact,0)
 }else{
   assert.equal(contact,514)
   assert(wall<-.50&&flat<-.55)
 }
 console.log(name,'min wall and slab margin, breaches, max half width at B with 3 ft 3 in gap',show([wall,flat,contact,width(B,z)-threshold]))
}
const excess=[.094,.058,.041].map((r,i)=>trial+2.46+i*.212+r+.029-roof)
assert(excess.every(e=>e>0))
console.log('trial sleeve excess, door pocket over roof, step to ER',show([...excess,trial+1.96+2.04-roof,q.levels.ER-trial]))
