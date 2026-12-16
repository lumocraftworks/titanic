import assert from 'node:assert/strict'
import {clear,nav,q,views,shortcuts,walk,floor} from './walk.js'
const [,b,c]=q.galley.bands
for(const [length,feet] of [[b-q.passenger.dining[1],56],[c-b,45],[q.secondClass.saloon[0]-c,54]])
 assert(Math.abs(length-feet*.3048)<.01)
for(const [s,h] of [[115.8344,3.2004],[137.05,3.048],[151.6,2.8956],[183.18,2.8956]])
 assert(Math.abs(floor(0,-s,'C')-floor(0,-s,'d')-h)<1e-6)
for(let i=1;i<=9;i++){
 const [,x,y,,,level]=views[shortcuts.indexOf('K'+i)]
 assert(clear(x,y,level))
}
for(const [x,s] of [[0,120],[0,142],[3.88,150],[5,144],[-6.05,142]])assert(!clear(x,-s,'d'))
assert(clear(4.2,-150,'d')) // Attendants’ room beyond the new partition.
assert(!clear(4,-153,'j'))
assert.equal(nav.serviceD.length,11)
for(const [level,s,x,w,name,axis] of nav.serviceD){
 const dx=+(axis==='x'),ds=1-dx
 if(name==='Restaurant spiral stair')continue
 const seam=s===q.secondClass.service[0]
 for(const speed of [1,3,6])for(const dir of [-1,1]){
   const pos={x:x-dx*.45*dir,y:-s+ds*.45*dir,level:seam&&dir>0?'d':level}
   for(let i=0;i<10;i++)walk(pos,dir,0,dx?Math.PI/2:Math.PI,.1/(1.4*speed),speed)
   assert(Math.abs((pos.x-x)*dx-(pos.y+s)*ds-dir*.55)<.002,name)
   assert.equal(pos.level,seam&&dir<0?'d':level)
 }
 for(const sign of [-1,1]){
   assert(!clear(x+sign*ds*(w/2+.02),-s+sign*dx*(w/2+.02),level),name)
 }
}
const {x,s,r,path}=nav.spiral
for(const side of [-1,1]){
 const top={level:'B',x:x-path+side*.43,y:-(s+r+.45)}
 assert(!walk(top,1,0,0,.18,6))
 assert(-top.y>s+r)
}
assert(!clear(x,-s,'C'))
assert(!clear(x,-s,'B'))
console.log('D heights, three lengths, nine starts, closed casings and ten doorways at three speeds passed')

// Isolate the upright oven fronts from the circular hotplates by height.
// Count their distinct centres in each working face of the exported mesh.
const {readFileSync}=await import('node:fs')
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const file=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
const range=scene.getObjectByName('afterGalleyRangeport')
assert(range)
const P=range.geometry.attributes.position
const faces=new Map()
for(let i=0;i<P.count;i++){
 const x=P.getX(i),s=P.getZ(i)
 const h=P.getY(i)-floor(x,-s,'d')
 if(h>.4)continue
 const key=Math.round(x*4)
 if(!faces.has(key))faces.set(key,new Set())
 faces.get(key).add(s.toFixed(3))
}
assert.deepEqual([...faces.values()].map(v=>v.size/2).sort(),[4,5,5,5])
const iron=scene.getObjectByName('afterGalleyRangeiron').geometry
iron.computeBoundingBox()
const frontage=4*(iron.boundingBox.max.z-iron.boundingBox.min.z)
assert(Math.abs(frontage-96*.3048)<.001)
console.log('Four range faces, 19 oven fronts and 96 ft combined frontage passed')
