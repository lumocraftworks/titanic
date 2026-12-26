import {route411} from './route410.js'
import {checkLink} from './connection-check.mjs'
import {checkBaths} from './bath-check.mjs'
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
for(const [id,name,at] of [['C249','C-83',129.36],['C252','C-85',133.63]]){
 const gate=atlas.links.find(g=>g.name===name&&g.spaces.includes(id))
 assert.deepEqual(gate.spaces,['C044',id])
 assert.deepEqual(gate.points,[['C',at,8.33]])
}
assert(Math.abs(9.82-(8.33+(10045-9989)*5.24/214))<.125)
const {system,group}=await checkLink(411,'X1749',['C252','C253'],['C-85','C-87'],9.82,136.20,route411)
const a=129.95,u=130.75,v=131.89,t=132.72
const gates=[
 ['Starboard bath 83','C251','C249','X587',a,10.10,.86,-1,[10.10,129.36],[10.10,131.02]],
 ['Starboard WC 83','C250','C251','X586',v,9.65,.66,1,[9.65,131.02],[9.65,v+.48]],
 ['Starboard bath 85','C375','C252','X1750',t,11.55,.86,-1,[11.55,133.82],[11.55,131.635]],
 ['Starboard WC 85','C376','C375','X1751',u,12.42,.66,-1,[12.42,131.635],[12.42,u-.48]]
]
await checkBaths(gates,u,v,11.85,10.22,'bath 83','bath 85',
 [[127.70,'C-83'],[129.50,'C-83'],[130.40,'Starboard WC 85'],[132.25,'Starboard bath 85']],[129.93,131.79])

// A narrower gate left the handle inside the 420 mm walking envelope.
// Check the actual open joinery, including hardware, against each path axis.
for(const [name] of gates){
 const leaf=system.leaves.find(d=>d.label===name)
 system.set(leaf,true)
 system.advance(1)
 system.sync(group)
 let clearance=Infinity
 for(const {ranges,p} of group.userData.doors)for(const r of ranges){
  if(r.leaf!==leaf)continue
  for(let i=r.start;i<r.end;i+=3)clearance=Math.min(clearance,(leaf.x-p[i])*leaf.ux)
 }
 assert(Number.isFinite(clearance)&&clearance>.21,name+' clearance '+clearance)
 console.log(name,'open panel and hardware clear the centre by',clearance)
}
