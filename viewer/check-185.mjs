import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {nav,q,clear,move} from './walk.js'

const pumps=nav.aux49.filter(([name])=>name==='Hotwell')
assert.equal(pumps.length,4)
const groups=pumps.map(()=>[])
const scenes=[]
for(const zone of ['amidships','after']){
const b=readFileSync('dist/form/'+zone+'-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
scenes.push(scene)
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 const name=o.userData.name??''
 if(!/(Weir185|Branch185|SteamPair100)\./.test(name))return
 const v=o.geometry.attributes.position
 for(let i=0;i<v.count;i++){
   const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
   if(name.includes('SteamPair100')&&p.z<126.65)continue
   const j=pumps.findIndex(([,x,s,w,l])=>Math.abs(x-p.x)<w/2&&Math.abs(s-p.z)<l/2)
   assert(j>=0,[name,p.x,p.z])
   const [,x,s]=pumps[j]
   groups[j].push([name,(p.x-x)*Math.sign(x),s-p.z,p.y-q.levels.ER])
 }
})
}
const near=(x,y)=>Math.abs(x-y)<.0001
for(const [j,points] of groups.entries()){
 const [,x,s,,,spec]=pumps[j]
 assert.deepEqual(spec,{bore:14,stroke:24,steam:14})
 function ring(part,u,v,h,r,count=12,axis='h'){
   const matches=points.filter(([m,X,Y,Z])=>m.includes(part)&&
     (axis==='h'?near(Z,h)&&near(Math.hypot(X-u,Y-v),r):
      axis==='u'?near(X,u)&&near(Math.hypot(Y-v,Z-h),r):
      near(Y,v)&&near(Math.hypot(X-u,Z-h),r)))
   assert(matches.length>=count,[part,u,v,h,r,matches.length])
 }
 const stroke=spec.stroke*.0254,low=.27+stroke,high=low+.81,mid=(low+high)/2
 ring('Weir185.iron',0,0,low,.2128,24)
 ring('Weir185.iron',0,0,high,.2178,24)
 ring('Weir185.port',-.371,0,high+.341,.079,20,'u')
 for(const sign of [-1,1]){
   ring('Weir185.port',0,0,mid+sign*.029,.089,24)
   for(const side of [-1,1])
     ring('Branch185.buff',sign*.302,side*.302,.222,.032,6)
 }
 assert((high-low-stroke)/2>.041+.029)
 for(const h of [.295,.69]){
   ring('Branch185.port',.353,0,h,.086,16,'u')
   ring('SteamPair100.iron',.319,0,h,.054,12,'v')
   for(let i=0;i<6;i++){
     const a=i*Math.PI/3
     ring('Branch185.buff',.372,.073*Math.cos(a),h+.073*Math.sin(a),.009,6,'u')
   }
 }
 const eye=new Vector3(10.15*Math.sign(x),q.levels.ER+1.65,s)
 const goal=new Vector3(x-.089*Math.sign(x),q.levels.ER+mid,s)
 const ray=new Raycaster(eye,goal.clone().sub(eye).normalize(),0,eye.distanceTo(goal)+.05)
 const hit=ray.intersectObjects(scenes,true)[0]
 assert(hit?.object.userData.name.includes('Weir185.'),hit?.object.userData.name)
 assert(clear(eye.x,-s,'ER')&&!clear(x,-s,'ER'))
}
for(const hand of [-1,1]){
 const pair=pumps.filter(([,x])=>Math.sign(x)===hand).sort((a,b)=>a[2]-b[2])
 const p={x:hand*10.64,y:-pair[0][2],level:'ER'}
 for(const i of [1,0]){
   const step=(-pair[i][2]-p.y)/24
   for(let t=0;t<24;t++)move(p,0,step)
   assert(near(p.x,hand*10.64)&&near(p.y,-pair[i][2]))
 }
}
console.log('Four equal-bore Weir drives, 16 hold-downs, eight branch faces, 48 studs and both aisle returns')
