// Branch centres and clear offsets inside the new doorways.
// 1764 lights the first cross passage. It has no cabin door.
import assert from 'node:assert/strict'
import {floor,walk,travelSpeed,clear} from './walk.js'
const paths={
 1740:['A3',170.02,[8.47,168.35],[8.47,166.10]],
 1755:['A4',170.02,[10.87,168.32],[10.87,168.80]],
 1764:[null,169.75],
 1776:['B4',170.02,[10.87,171.45]],
 1796:['B4',170.02,[10.87,171.45],[11.97,171.45],[11.97,173.35]],
 1828:['C3',181.825,[10.22,180.24],[10.22,179.025]],
 1839:['C3',181.825,[10.22,180.24],[10.22,179.025],[11.67,179.025]]
}
export function visit558(doors,id,mode,h,speed,hz){
 const [key,s,...points]=paths[id]
 const d=key?doors.leaves.find(o=>o.bay558===key):null
 const p={x:3.74,y:-s,level:'E'}
 const steps=points.concat([mode.slice(0,2)])
 let targets=0,sweep=0
 function go([x,t]){
   const dx=x-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
   for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),time/n,speed)
   assert(p.level==='E'&&Math.hypot(p.x-x,p.y+t)<.001&&clear(p.x,p.y,'E'),[id,x,t,p.x,-p.y])
 }
 function swing(open){
   const e={x:p.x,z:-p.y,y:floor(p.x,p.y,'E')+h},dx=d.x-e.x,dz=d.s-e.z,n=Math.hypot(dx,dz)
   assert.equal(doors.target(e,{x:dx/n,z:dz/n},'E'),d,id)
   assert(doors.set(d,open,e),id)
   targets++
   for(let j=0;j<40;j++){
      doors.advance(1/90,e)
      sweep++
      assert(clear(p.x,p.y,'E'),[id,j,p.x,-p.y])
   }
   assert.equal(d.progress,+open)
 }
 if(d){
   go([d.x,s])
   swing(true)
   go(steps[0])
   if(key==='B4')go([11.14,171.45])
   swing(false)
 }
 for(const point of steps)go(point)
 for(const point of steps.slice().reverse())go(point)
 if(d){
   if(key==='B4')go([11.14,171.45])
   swing(true)
   go(steps[0])
   go([d.x,s])
   swing(false)
 }
 go([3.74,s])
 return {targets,sweep}
}
