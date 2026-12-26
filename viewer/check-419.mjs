import assert from 'node:assert/strict'
import {nav,views,shortcuts} from './walk.js'
import {route419} from './route410.js'
import {checkLink} from './connection-check.mjs'
import {checkBaths,checkHardware} from './bath-check.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const {system,group}=await checkLink(419,'X1761',['C244','C245'],['C-77','C-79'],10.95,117.55,route419,1)
assert.deepEqual(views[shortcuts.indexOf('CLINK419')].slice(1,3),[10.95,-116.67])
for(const [id,label,room,s] of [['X561','C-77','C244',116.89],['X562','C-79','C245',120.16]]){
 const gate=atlas.links.find(g=>g.id===id)
 assert.equal(gate.name,label)
 assert.deepEqual(gate.spaces,['C023',room])
 assert.deepEqual(gate.points,[['C',s,8.33]])
 const leaf=system.leaves.find(d=>d.label===label)
 assert.equal(leaf.us,1)
 assert.equal(leaf.turn,1)
 const beds=nav.fit28.filter(([name,kind])=>name===label&&kind==='Bed')
 assert.deepEqual(beds.map(([,,x,s,w,h])=>Math.max(w,h)),[1.97,1.97])
}
const a=120.79,u=121.67,v=122.75,t=123.56
const gates=[
 ['Starboard bath 79','C247','C245','X564',a,11.80,.86,1,[11.80,120.31],[11.80,121.89]],
 ['Starboard WC 79','C246','C247','X563',v,12.42,.66,1,[12.42,121.87],[12.42,123.23]],
 ['Starboard bath 81','C377','C248','X1759',t,10.25,.86,1,[10.25,124.04],[10.25,122.48]],
 ['Starboard WC 81','C378','C377','X1760',u,9.65,.66,-1,[9.65,122.48],[9.65,121.19]]
]
await checkBaths(gates,u,v,10.22,11.85,'bath 81','bath 79',
 [[118.55,'C-79'],[120.35,'C-79'],[121.30,'Starboard bath 79'],[123.10,'Starboard WC 79'],
  [124,'C-81'],[125.85,'C-81']],[121.4825,122.8675])
checkHardware(gates,system,group)
