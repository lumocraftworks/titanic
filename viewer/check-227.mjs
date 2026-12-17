import assert from 'node:assert/strict'
import {Vector3,Box3} from 'three'
import {stairAhead,project227,roomDistance} from './stream.js'
import {floor,nav} from './walk.js'

// A changed elevation must not be discarded by the old floor-only filter.
const room=new Box3(new Vector3(4,0,23),new Vector3(7,2,26))
const start=new Vector3(0,-6,24)
assert.equal(roomDistance([room],start,start,false),Infinity)
assert.equal(roomDistance([room],start,new Vector3(5,1,24),false),0)
for(const sign of [-1,1]){
 const eye=new Vector3(sign*5,1,40)
 const door={x:sign*6,s:41}
 assert.deepEqual(project227(eye,8.4,0,false,door).toArray(),[sign*6,1,41])
 assert(project227(eye,0,-sign*8.4,true,{x:88,s:40}).distanceTo(new Vector3(sign*(5-12.6),1,40))<1e-6)
}
let count=0
for(const row of nav.stairs)for(const up of [true,false]){
 const [,lo,hi,axis,a,b,,cross]=row
 const [from,to,k,d]=up?[a,b,lo,hi]:[b,a,hi,lo]
 const x=cross?from:axis,s=cross?axis:from
 const destX=cross?to:axis,destS=cross?axis:to
 const eye=new Vector3(x,floor(x,-s,k)+1.65,s)
 const landing=stairAhead([row],floor,eye,k,0,0)
 assert(landing&&landing.x===destX&&landing.z===destS)
 assert(Math.abs(landing.y-floor(destX,-destS,d)-1.65)<1e-6)
 const flight=stairAhead([row],floor,new Vector3(x,floor(x,-s,0)+1.65,s),0,to-from,to-from)
 assert(flight&&flight.x===destX&&flight.z===destS)
 count++
}
console.log(count,'landing projections, lateral movement, nearby doors and destination floor checked')
