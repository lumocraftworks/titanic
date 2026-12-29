import {nav,clear} from './walk.js'
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {check,crossing} from './check-dhatch.mjs'
check(2,'BUNKER610','DHatch610',1.8288,.508,.6096)
const link=id=>atlas.links.find(r=>r.id===id)
const middle=link('X123'),lower=link('X129')
assert.equal(middle.kind,'hatch')
assert.equal(lower.kind,'hatch')
assert.equal(link('X292').kind,'proposed door')
assert.deepEqual(middle.points.find(([k])=>k==='D'),['D',9.3,0])
assert.deepEqual(lower.points[0],['Orlop',11.2288,0])
assert.deepEqual(middle.points.at(-1),lower.points[0])
crossing()

// Exhibit 14b. Hold registration and forecastle registration give
// different centres, yet preserve the measured spacing to drawing precision.
const weather=[694.5,404.25].map(x=>(787-x)*198.9582/7997)
const projected=[412,120].map(x=>6.6316+(309-x)*15.5448/629)
const shifts=projected.map((x,i)=>x-weather[i])
assert(shifts.every(d=>Math.abs(d-1.78)<.02))
assert(Math.abs(shifts[0]-shifts[1])<.03)
const aft=lower.points[0][1]+middle.length/2
assert(Math.abs(aft-13.0576)<.0001)
const winches=nav.obstacles.filter(([k,a,b,l,r])=>k==='W'&&a<12&&a>11&&Math.abs(l+r)<3)
assert.equal(winches.length,2)
for(const [,a,,l,r] of winches){
 const x=(l+r)/2
 assert(clear(x,-(a+9.3+middle.length/2)/2,'W'))
 assert(Math.abs(aft-a-1.2676)<.001)
 assert(Math.abs(a-weather[1]-middle.length/2-.439)<.001)
}
console.log({weather,projected,shifts})
