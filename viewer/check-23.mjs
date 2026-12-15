import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,nav,q,walk,views,shortcuts} from './walk.js'
const {library,smoke,saloon}=q.secondClass
for(const [room,length,width] of [[library,40,58],[smoke,36,62]]){
 assert(Math.abs(room[1]-room[0]-.12-length*.3048)<.005)
 assert(Math.abs(2*room[2]-.12-width*.3048)<.005)
}
assert(Math.abs(saloon[1]-saloon[0]-70*.3048)<.005)
assert.equal(nav.secondRooms.length,11)
for(const [level,s,x,w,label,axis] of nav.secondRooms){
 const dx=+(axis==='x'),ds=1-dx
 for(const t of [-1,0,1]){
   const d=t*(w/2-.35)
   assert(clear(x+ds*d,-s+dx*d,level),label)
 }
 for(const pace of [1,3,6])for(const sign of [-1,1]){
   const pos={level,x:x-dx*sign*.48,y:-s+ds*sign*.48}
   for(let i=0;i<10;i++)walk(pos,sign,0,dx?Math.PI/2:Math.PI,.1/(1.4*pace),pace)
   assert(Math.abs((pos.x-x)*dx-(pos.y+s)*ds-sign*.52)<.01,label)
 }
}
for(const hand of [-1,1]){
 assert(!clear(hand*7.49,-176.9,'C'))
 assert(!clear(hand*4.5,-154.6,'B'))
}
for(let i=1;i<=6;i++){
 const [,x,y,,,level]=views[shortcuts.indexOf('P'+i)]
 assert(clear(x,y,level))
}
const glb=readFileSync('dist/form/after.glb')
const {nodes}=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
const chairs=nodes.filter(n=>n.name?.startsWith('SwivelChair'))
assert.equal(chairs.length,394)
assert.equal(new Set(chairs.map(o=>o.mesh)).size,1)
for(const o of chairs)assert(!clear(o.translation[0],-o.translation[2],'j'))
for(const name of ['Bookcase','Handrail','LongTable','Lift','Dado','PictureWindow'])
 assert(nodes.some(n=>n.name?.includes('Second.'+name+'.')),name)
console.log('11 thresholds both ways at three speeds, 6 starts, room dimensions and 394 shared swivel chairs passed')
