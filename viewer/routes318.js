// Inspect the *underside* of a shut hatch. No deck transitions or ladders.
// The two holds alongside the pipe tunnel have separate inspection aisles.
// Follow the side of the trial ladder projection in plan/access.py.
import q from '../exterior/controls.json' with {type:'json'}

export const covers318=q.cargo37.flatMap(([n,k,a,b,,h,u,v,x,r,lane])=>
 (n===4?[-1,1]:[1]).map(hand=>{
   const s=(u+v)/2
   const key=n===4?hand===1?'4S':'4P':String(n)
   const target=hand*(x+r-.32)
   const side=hand*lane
   const start=s>=(a+b)/2?-1:1
   const view=s+start*(n===4?1.8:2.1)
   const yaw=Math.atan2(hand*x-side,view-s)
   const height=n===3?q.levels.Mail+q.cover594[0]-q.cover594[1]-q.levels[k]:n===6?3.90:h
   const pitch=Math.atan2(height-1.4,Math.hypot(hand*x-side,view-s))
   return {key,n,view:[`Cargo · No. ${key} · closed cover below hatch`,side,-view,yaw,pitch,k],
     path:[[side,(a+b)/2,k],[side,s,k],[target,s,k]]}
 }))
