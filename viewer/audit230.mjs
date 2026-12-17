// Replay each surveyed path at up to a 50 ms frame interval, without teleporting
// between waypoints. Surface collisions are checked separately by check-mesh.
import {walk,travelSpeed} from './walk.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const speeds=[1,3,6]
const fmt=n=>Number(n.toFixed(3))
const exceptions=new Map()
let paths=0,passes=0
export function replay(path,level){
 paths++
 for(const speed of speeds){
  const p={x:path[0][0],y:-path[0][1],level}
  let ok=true
  for(const [x,s,k] of path){
   const dx=x-p.x,dy=-s-p.y,d=Math.hypot(dx,dy)
   if(d<1e-7&&p.level===k)continue
   const n=Math.max(1,Math.ceil(d/(travelSpeed(speed)*.05)))
   let trip
   for(let i=0;i<n&&!trip;i++)trip=walk(p,1,0,Math.atan2(dx,dy),d/n/travelSpeed(speed),speed)
   if(trip||Math.hypot(p.x-x,p.y+s)>.001||p.level!==k){
    const key=[paths,trip?'guided transition':'missed waypoint',p.level,fmt(p.x),fmt(-p.y),k,fmt(x),fmt(s)].join(',')
    if(!exceptions.has(key))exceptions.set(key,[])
    exceptions.get(key).push(speed)
    ok=false
    break
   }
  }
  if(ok)passes++
 }
}
export function report(){
 const rows=[...exceptions].map(([k,v])=>k+','+v.join(' '))
 const body=['trace,review,level,x,station,target_level,target_x,target_station,speeds',...rows,''].join('\n')
 console.log(paths,'directed traces',passes,'complete pace trials',rows.length,'review locations')
 const file='docs/spaces/replay230.csv'
 if(process.argv.includes('--record230'))fs.writeFileSync(file,body)
 else assert.equal(body,fs.readFileSync(file,'utf8'))
}
