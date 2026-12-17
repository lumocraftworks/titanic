// Mechanical checks on the live door system. A closed target test alone
// cannot prove a complete room route or the historical existence of a leaf.
import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,move} from './walk.js'
import {doorSystem} from './doors.js'
import {check as probe,results} from './check-mesh.mjs'
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(sys.blocks)
const issues=[],counts={}
for(const d of sys.leaves){
 const level=d.level||({room:'C',suite:'B',officer:'T',gym:'T',lamp:'L'})[d.kind]
 if(['press','front','shell'].includes(d.kind))continue
 assert(level,d.family)
 const axis=(a,b=0)=>({x:d.x+a*d.us+b*d.ux,y:-d.s+a*d.ux-b*d.us,level})
 const side=dir=>{
   const p=axis(dir*.36)
   if(d.across&&Math.abs(p.x)>Math.abs(d.x))p.level=d.across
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
   const ok=clear(a.x,a.y,a.level)
   move(a,b.x-a.x,b.y-a.y)
   check(ok&&Math.hypot(b.x-a.x,b.y-a.y)<.001&&a.level===b.level,'cross')
 }
 for(let i=-9;i<=9;i++)probe(side(i/9))
 sys.set(d,false);sys.advance(1)
}
useDoorCollision(null)
assert.deepEqual(issues,[])
assert.deepEqual(counts,{closed:985,target:1970,released:985,cross:1970})
console.log('Walkable door checks',counts)
results()
