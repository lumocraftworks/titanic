import assert from 'node:assert/strict'
import {clear,nav,q,views,shortcuts,walk,floor} from './walk.js'
const [a,b,c]=q.galley.bands
for(const [length,feet] of [[b-q.passenger.dining[1],56],[c-b,45],[q.secondClass.saloon[0]-c,54]])
 assert(Math.abs(length-feet*.3048)<.01)
for(const [s,h] of [[115.8344,3.2004],[137.05,3.048],[151.6,2.8956],[183.18,2.8956]])
 assert(Math.abs(floor(0,-s,'C')-floor(0,-s,'d')-h)<1e-6)
for(let i=1;i<=7;i++){
 const [,x,y,,,level]=views[shortcuts.indexOf('K'+i)]
 assert(clear(x,y,level))
}
for(const [x,s] of [[0,120],[0,142],[4.2,150],[5,144],[-6.05,142]])assert(!clear(x,-s,'d'))
assert(!clear(4,-153,'j'))
assert.equal(nav.serviceD.length,10)
for(const [level,s,x,w,name,axis] of nav.serviceD){
 const dx=+(axis==='x'),ds=1-dx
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
console.log('D heights, three lengths, seven starts, closed casings and ten doorways at three speeds passed')
