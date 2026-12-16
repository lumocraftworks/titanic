import assert from 'node:assert/strict'
import {q,walk,clear} from './walk.js'
import {crewLevels} from './crew37.js'
import {check,results} from './check-mesh.mjs'
export function checkCrew(traces=[]){
 const c=q.crew37
 let n=0
 for(const hand of [-1,1])for(const dir of [-1,1])for(const pace of [1,3,6]){
   const order=dir===1?crewLevels:[...crewLevels].reverse()
   const x=hand*(c.x-dir*c.path*Math.sin(c.gate))
   for(const [i,level] of order.slice(0,-1).entries()){
     const pos={level,x,y:-c.landing}
     assert(clear(x,pos.y,level))
     let trip
     for(let j=0;j<20&&!trip;j++)trip=walk(pos,1,0,Math.PI,1/30,pace)
     assert.equal(trip?.to.level,order[i+1])
     const {to}=trip
     assert(clear(to.x,to.y,to.level))
     const steps=Math.ceil(trip.length/.022)
     let last
     for(let j=0;j<=steps;j++){
       const xyz=trip.at(j/steps),[u,h,s]=xyz
       if(last)assert(Math.hypot(...xyz.map((a,k)=>a-last[k]))<=trip.length/steps+.0001)
       check({x:u,y:-s,level:'crew'+level},h)
       last=xyz
     }
     if(pace===1)traces.push([[x,c.landing,level],[to.x,c.landing,to.level]])
     n++
   }
 }
 console.log(n,'paired spiral traversals')
}
if(process.argv[1].endsWith('check-37.mjs')){checkCrew();results()}
