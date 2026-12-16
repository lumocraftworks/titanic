import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {q,nav,guidance,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {routes34} from './routes34.js'
for(const x of [-3.58,3.56])assert.match(guidance({x,y:-208.06,level:'C'}),/stair down to D/)
assert.match(guidance({x:3.5,y:-48.52,level:'B'}),/Lifts are stationary/)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const leaves=doors.leaves.filter(d=>d.kind==='public'&&d.level==='C'&&d.family.startsWith('Third'))
assert.equal(leaves.length,8)
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const d of leaves){
 assert(!clear(d.x,-d.s,'C'))
 const link=links.find(t=>t.kind===(d.family==='ThirdFront'?'door':'threshold')&&t.spaces.includes('C070')&&Math.hypot(t.points[0][2]-d.x,t.points[0][1]-d.s)<.41)
 assert.equal(link?.spaces.length,2,d.label)
 for(const j of [-1,1]){
   const dir={x:j*d.us,z:-j*d.ux}
   const eye={x:d.x-dir.x*.42,z:d.s-dir.z*.42,y:d.z+1.55}
   assert.equal(doors.target(eye,dir,'C')?.label,d.label)
 }
}
for(const d of leaves)doors.set(d,true)
for(let i=0;i<24;i++){
 doors.advance(.015)
 for(const d of leaves)for(let j=0;j<=32;j++){
   const x=d.hx+d.dx*d.w*j/32,s=d.hs+d.ds*d.w*j/32
   for(const [,name,X,S,w,h] of nav.thirdFit)
     assert(Math.abs(x-X)>w/2+.05||Math.abs(s-S)>h/2+.05,d.label+' hits '+name)
 }
}
const paths=routes34(q)
for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:route[0][2]}
 assert(clear(pos.x,pos.y,pos.level))
 for(const [x,s,level] of route.slice(1)){
   const dx=x-pos.x,ds=s+pos.y,len=Math.hypot(dx,ds),n=Math.ceil(len/(.022*speed))
   for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,-ds),len/(1.4*speed*n),speed)
   assert(Math.hypot(pos.x-x,pos.y+s)<.01&&pos.level===level,JSON.stringify({pos,x,s,level}))
 }
}
console.log(paths.length*6,'directed walks at 1×, 3× and 6× passed')
