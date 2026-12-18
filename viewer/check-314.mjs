// Keep the upper F bath fit separate from the lower engineering station.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,clear} from './walk.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const space=id=>atlas.spaces.find(o=>o.id===id)
const gate=id=>atlas.links.find(o=>o.id==='X'+id)
const near=(a,b)=>Math.abs(a-b)<.0001
const [inner,outer,front]=q.passage.bathPassage
const line=q.passage.bathUpperF
const [start,end]=q.passage.bathCubicles
const width=(end-start)/13
const slide=nav.leaves.find(o=>o.gate305==='X154')
assert(near(atlas.bulkheads.F-line,2*.9144))
assert(near(gate(153).points[0][1],line))
assert(near(line-front,2*.9144)&&near(front-end,3*.9144))
assert(near(slide.s,line-.115)&&near(slide.x,inner))
assert.deepEqual(gate(996).spaces,['F023'])
assert(gate(996).points[0][1]>front&&gate(996).points[0][1]<line)
assert.deepEqual(space('F023').box,[front,line,2.05,14])
assert.deepEqual(space('F024').box,[start,end,5.48,6.85])
assert.deepEqual(space('F076').box,[end,front,5.48,6.85])
for(const n of ['F032','F033','F080','F081'])assert(near(space(n).box[0],line))
for(const n of ['F022','F023','F024','F028','F032','F033','F080','F081','F076']){
 for(const t of space(n).strip)assert(t[2]<=14&&t[1]<t[2])
}
const pieces=nav.leisureFit.filter(([k,n])=>k==='Bath'&&n==='Cubicle seat')
assert.equal(pieces.length,13)
for(let i=0;i<15;i++){
 const mark=gate(705+i)
 const [,s,x]=mark.points[0]
 assert(near(x,6.85))
 if(i<13){
   const c=start+(i+.5)*width
   assert(near(s,c+.10)&&near(pieces[i][3],c))
   const gap=i===0?.045:i===12?.038:.021
   assert(width/2-gap-pieces[i][5]/2>.01)
 }else assert(near(s,end+(i-12.5)*(front-end)/2))
 for(const delta of [-.01,0,.01])for(let j=0;j<=50;j++){
   const u=6.35+j*.0226
   assert(clear(u,-s-delta,'Bath'),[mark.id,u,s,delta])
 }
}
const cooling=outer-(3.5/2+17)*.3048
const edge=slide.x+slide.slide+slide.w/2+.036
assert(cooling<edge&&cooling>edge-slide.w)
assert(nav.obstacles.some(([k,a,b,l,r])=>k==='Bath'&&near(a,line-.275)&&near(b,line-.046)&&l<cooling&&r>edge))
assert(!clear(cooling,-line+.22,'Bath')&&!clear(cooling,-line-.35,'Bath')&&clear(cooling-.38,-line-.35,'Bath'))
console.log('15 stall thresholds, 2295 approach samples. Aft-face interference avoided',edge-cooling)
import {evidence} from './evidence.js'
for(const place of ['Swimming bath','Bath passage','Bath lobby']){
 const note=evidence('F Deck · '+place)
 assert(note.links.length===2&&note.summary==='Use documented · layout estimated')
}
const note=evidence('F Deck · Bath passage',slide)
assert(note.items.some(([k,text])=>k==='Mechanism'&&text.includes('forward face')))
