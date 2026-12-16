import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,nav,q,walk,zone,views,shortcuts} from './walk.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.equal(nav.suiteRooms.length,9)
assert.equal(nav.suiteDoors.length,12)
for(const [name,a,b,l,r] of nav.suiteRooms){
 const match=atlas.spaces.find(o=>o.deck==='C'&&o.name===name)
 assert.deepEqual(match.box,[a,b,l,r])
 assert(match.access.length)
 assert(zone((l+r)/2,-(a+b)/2,'C').includes(name))
}
for(const [level,s,x,w,label,axis] of nav.suiteDoors){
 const ref=atlas.links.find(o=>o.name===label&&o.grade.includes('court plan'))
 assert.deepEqual(ref.points,[[level,s,x]])
 assert.equal(ref.spaces.length,2)
 const dx=+(axis==='x'),ds=1-dx
 for(const speed of [1,3,6])for(const dir of [-1,1]){
   const pos={x:x-dx*.36*dir,y:-s+ds*.36*dir,level}
   for(let i=0;i<8;i++)walk(pos,dir,0,dx?Math.PI/2:Math.PI,.09/(1.4*speed),speed)
   assert(Math.abs((pos.x-x)*dx-(pos.y+s)*ds-dir*.36)<.003,label)
 }
}
for(const key of ['C74','C76','CBATH','C78','C80']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level))
}
console.log('Nine C spaces and 12 paired thresholds passed at three speeds both ways')

const {floor,move}=await import('./walk.js')
assert.deepEqual(q.plant.limits,['K','L','M'].map(k=>atlas.bulkheads[k]))
assert.equal(q.plant.stroke,75*.0254)
assert.deepEqual(nav.plant.bores.map(r=>r[2]),[97,54,84,97,97,54,84,97])
for(const [x,s,h,u,v,z] of nav.plant.shaftLines){
 const [station,offset,rise]=q.screws[x?'wing':'centre']
 const t=(station-s)/(v-s)
 assert(Math.abs(x+(u-x)*t-Math.sign(x)*offset)<.001)
 assert(Math.abs(h+(z-h)*t-rise)<.001)
}
for(const code of ['ENG','CYL','TUR','EST']){
 const [,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert(clear(x,y,level))
 assert.equal(floor(x,y,level),q.levels[level])
}
const [x,a,b,w]=q.plant.stair
const pos={x,y:.5-a,level:'ER'}
move(pos,0,a-b-1)
assert.equal(pos.level,'EP')
move(pos,0,b-a+1)
assert.equal(pos.level,'ER')
for(const [,offset,s,width] of nav.plantGates){
 assert(clear(offset,-s,'ER'))
 assert(!clear(0,-s,'ER'))
 for(const sign of [-1,1])assert(!clear(offset+sign*width/2,-s,'ER'))
}
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const data=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
const vertices=group=>scene.getObjectByName('afterPlant'+group).geometry.attributes.position
// Check the outer casting rim of each of the eight cylinders in the exported mesh.
const P=vertices('Mainport')
for(const [X,S,bore] of nav.plant.bores){
 const radius=bore*.0127+.231
 const angles=new Set()
 for(let i=0;i<P.count;i++){
   if(Math.abs(P.getY(i)-q.keel-12.93)>.001)continue
   const dx=P.getX(i)-X,ds=P.getZ(i)-S
   if(Math.abs(Math.hypot(dx,ds)-radius)<.001)angles.add(Math.round(Math.atan2(ds,dx)*12/Math.PI))
 }
 assert.equal(angles.size,24,'Casting at '+[X,S])
}
const steps=vertices('Platformsport')
const heights=new Set()
for(let i=0;i<steps.count;i++){
 if(Math.abs(Math.abs(steps.getX(i)-x)-w/2)>.001)continue
 const h=(steps.getY(i)-q.levels.ER)*18/(q.levels.EP-q.levels.ER)
 if(Math.abs(h-Math.round(h))<.001&&h>.5)heights.add(Math.round(h))
}
assert.equal(heights.size,18)
assert(vertices('Turbineport').count>1000)
console.log('Shaft projections, eight exported cylinder rims, L doorway and 18 gallery treads passed')
