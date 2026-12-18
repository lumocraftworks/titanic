// The watch fittings share the bow stream with their existing hardware.
// Check the packing and the request boundary for both viewer sizes.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {regionPlan} from './stream.js'
function watch(name){
 const bytes=readFileSync('dist/form/'+name+'.glb')
 const g=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)))
 const rows={}
 for(const o of g.nodes){
   if(!o.name?.match(/^[^.]+\.Watch(Rack|Wash)\./))continue
   const key=o.name.slice(name.length+1)
   assert(!(key in rows))
   rows[key]=g.meshes[o.mesh].primitives.reduce((n,p)=>n+g.accessors[p.indices].count/3,0)
 }
 return rows
}
assert.deepEqual(watch('shell'),{})
const bow=watch('bow')
assert.deepEqual(bow,{
 'WatchRack.iron':25704+12528,
 'WatchRack.chalk':1296+1296,
 'WatchRack.deck':1296,
 'WatchWash.chalk':2656+96,
 'WatchWash.iron':280,
 'WatchWash.port':480
})
const {watchRacks}=JSON.parse(readFileSync('dist/form/routes.json'))
assert.equal(watchRacks.length,54)
let count=0
for(const compact of [true,false])for(const velocity of [-8.4,0,8.4]){
 for(const [,s,,d] of [...watchRacks,[0,-9.15,0,3.52]])for(const k of [-1,0,1]){
   const plan=regionPlan(s+k*d/2,compact,velocity,()=>false)
   assert(plan.required.includes('bow')&&plan.wanted.includes('bow'))
   count++
 }
 if(velocity<=0)assert(regionPlan(15.24,compact,velocity,()=>false).wanted.includes('bow'))
}
console.log(count,'required bow samples,',Object.values(bow).reduce((a,b)=>a+b),'watch triangles grouped')
