import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'
const meshes=[]
for(const region of ['amidships']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('88.'))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
// Project duct centrelines without claiming a historical upper route.
// The CSV has only the main rectangle. Study 305 retained the forward
// service strip as the return of the L-shaped bath passage. Study 322
// places +4.23 m in the cooling room beyond the landing wall at +3.7719.
const rooms=JSON.parse(readFileSync('docs/spaces/manifest.json','utf8')).spaces
const expected={6:[98,103],5:[21,23],4:[30,35],3:[39,40],2:[42,43],1:[49,51]}
assert.equal(nav.drops80.length,12)
for(const [n,x,s] of nav.drops80){
 const id='F'+String(expected[n][Number(x>0)]).padStart(3,'0')
 const room=rooms.find(v=>v.id===id)
 const [a,b,l,r]=id==='F023'?room.returnBox:room.box
 assert(a<s&&s<b&&l<x&&x<r,id)
 // Only project. The physical No. 6 trunk ends below the F Deck cabin.
 if(n===6&&x<0){
   // Study 574 moved the forward bunker face 2.65 m. The old
   // projection intersected a berth. The new one clears the nearest
   // footprint, but does not prove a vertical route through F.
   assert(nav.fit492.some(([,u,t,w,h])=>Math.abs(x-u)<w/2&&Math.abs(s+2.65-t)<h/2))
   const margin=Math.min(...nav.fit492.map(([,u,t,w,h])=>
     Math.hypot(Math.max(0,Math.abs(x-u)-w/2),Math.max(0,Math.abs(s-t)-h/2))))
   assert(Math.abs(margin-.760)<.001)
   assert(nav.drops80.find(row=>row[0]===6&&row[1]===x)[3]<room.strip[0][3]-.5)
 }
}
for(const x of [-6.48,-4.23,4.23,6.48]){
 const oil=x+.551
 const height=meshes.filter(([name,u,s])=>name.includes('FanFace88.buff')&&Math.abs(u-oil)<.021&&Math.abs(s-76.081)<.021).sort((a,b)=>b[3]-a[3])[0]
 assert(height,'oil cap '+x)
 const floor=height[3]-1.502
 assert(meshes.some(([name,u,s,h])=>name.includes('FanFace88.port')&&Math.abs(s-76.169)<.002&&Math.abs(u-x)<.041&&Math.abs(h-floor-.97)<.065))
 assert(!clear(oil,-76.081,'m'))
 const pos={x:oil,y:-77.66,level:'m'}
 for(const sign of [1,-1]){
   for(let j=0;j<20;j++)move(pos,0,sign*.0335)
   assert(Math.abs(pos.y+(sign>0?76.99:77.66))<.001)
 }
}
console.log('12 F Deck projections and four fan lubrication walks passed')
