// Mechanical checks on the live door system. A closed target test alone
// cannot prove a complete room route or the historical existence of a leaf.
import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,move} from './walk.js'
import {doorSystem} from './doors.js'
import {check as probe,results} from './check-mesh.mjs'
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(sys.blocks)
import {walk,travelSpeed} from './walk.js'
import fs from 'node:fs'
const issues=[],counts={},returns=[]
let turn=0,walks=0
for(const d of sys.leaves){
 const level=d.level||({room:'C',suite:'B',officer:'T',gym:'T',lamp:'L'})[d.kind]
 if(d.kind==='wardrobe'){
   // Check 392 tests operation and approach. Opening a wardrobe must
   // never allow the visitor to walk through the cabinet.
   assert(!clear(d.x,-d.s,level),d.label)
   sys.set(d,true);sys.advance(1)
   assert(!clear(d.x,-d.s,level),d.label)
   sys.set(d,false);sys.advance(1)
   continue
 }
 if(['press','front','shell'].includes(d.kind))continue
 assert(level,d.family)
 const axis=(a,b=0)=>({x:d.x+a*d.us+b*d.ux,y:-d.s+a*d.ux-b*d.us,level})
 const side=dir=>{
   const p=axis(dir*.36)
   if(d.gate530){
     if(p.x>0)p.level=d.across
   }else if(d.gate521){
     // No. 3 opens across a transverse threshold beside the pipe tunnel.
     if(-p.y<21.82)p.level=d.across
   }else if(d.across&&Math.abs(p.x)>Math.abs(d.x))p.level=d.across
   if(d.family==='GrandService'&&p.x> -4.32)p.level='e'
   if((d.kind==='lamp'||level==='L')&&d.s===0&&p.y<0)p.level='W'
   return p
 }
 const check=(ok,type)=>{
   if(!ok)issues.push([type,d.family,d.label,d.x.toFixed(2),d.s.toFixed(2)])
   counts[type]=(counts[type]||0)+1
 }
 check(sys.blocks(d.x,d.s,level),'closed')
 for(const dir of [-1,1]){
   const p=side(dir)
   check(sys.target({x:p.x,z:-p.y,y:d.z+1.52},{x:-d.us*dir,z:d.ux*dir},p.level)===d,'target')
 }
 sys.set(d,true);sys.advance(1)
 check(!sys.blocks(d.x,d.s,level),'released')
 for(const dir of [-1,1]){
   const a=side(dir),b=side(-dir)
   // Visitor has just come through. Can they continue straight to
   // 80 cm from the leaf or turn 30 cm to either side and return?
   const back={x:dir*d.us,y:dir*d.ux}
   const exits=[[back.x*.44,back.y*.44],[d.ux*.3,-d.us*.3],[-d.ux*.3,d.us*.3]]
   const options=exits.map(([x,y])=>{
     const p={...a}
     move(p,x,y)
     if(Math.hypot(p.x-a.x-x,p.y-a.y-y)>.001)return false
     move(p,-x,-y)
     return p.level===a.level&&Math.hypot(p.x-a.x,p.y-a.y)<.001
   })
   if(!options[0])turn++
   // 508. On J's service side the 360 mm probe is still beside the
   // projecting jamb. Test the full dogleg from that same position,
   // out to the longitudinal alley and back, before recording a failure.
   if(d.gate508&&-a.y>109.74&&!options.some(Boolean)){
     const p={...a},x=Math.sign(a.x)*4.32,y=-110.11
     options.push([[a.x,y],[x,y],[a.x,y],[a.x,a.y]].every(([u,v])=>{
       move(p,u-p.x,v-p.y)
       return p.level===a.level&&Math.hypot(p.x-u,p.y-v)<.001&&clear(p.x,p.y,a.level)
     }))
   }
   if(!options.some(Boolean))returns.push([a.level,d.family,JSON.stringify(d.label.replaceAll('"','""')),d.x.toFixed(3),d.s.toFixed(3),dir])
   for(const pace of [1,3,6]){
     const p={...a}
     const trip=walk(p,1,0,Math.atan2(-back.x,-back.y),.72/travelSpeed(pace),pace)
     assert(!trip&&p.level===b.level&&Math.hypot(p.x-b.x,p.y-b.y)<.001,JSON.stringify({p,b,pace}))
     walks++
   }
   const ok=clear(a.x,a.y,a.level)
   move(a,b.x-a.x,b.y-a.y)
   check(ok&&Math.hypot(b.x-a.x,b.y-a.y)<.001&&a.level===b.level,'cross')
 }
 for(let i=-9;i<=9;i++)probe(side(i/9))
 sys.set(d,false);sys.advance(1)
}
useDoorCollision(null)
assert.deepEqual(issues,[])
assert.deepEqual(counts,{closed:1229,target:2458,released:1229,cross:2458})
console.log('Walkable door checks',counts)
results()

const table=['level,family,name,x,station,side',...returns.map(r=>r.join(',')),''].join('\n')
const file='docs/spaces/turns230.csv'
console.log(walks,'walks,',turn,'short straight approaches,',returns.length,'tight returns')
if(process.argv.includes('--record230'))fs.writeFileSync(file,table)
else assert.equal(table,fs.readFileSync(file,'utf8'))
