import assert from 'node:assert/strict'
import {walkLink,readWalk} from './location.js'
import {nav,q,views} from './walk.js'

const base='https://rmstitanic.app/explore/?start=7&view=Orbit&boats=open#old'
function roundTrip(x,y,level,standing){
 const yaw=Math.PI+.05,pitch=-.182
 const url=new URL(walkLink({x,y,level},yaw,pitch,standing,true,base))
 assert.equal(url.hash,'')
 assert.deepEqual([...url.searchParams.keys()].sort(),['boats','dry','walk'])
 assert.deepEqual(readWalk(url.searchParams,q.levels,nav.stairs),{x,y,level,yaw,pitch,standing})
}
for(const [,x,y,,,level] of views)roundTrip(x,y,level,true)
for(const [i,[,,,axis,a,b,,cross]] of nav.stairs.entries()){
 const middle=(a+b)/2
 roundTrip(cross?middle:axis,cross?-axis:-middle,i,false)
}
for(const walk of ['bad','null','{}','[1,2,"__proto__",0,0,true]','[1,2,-1,0,0,true]',
                   '[1,2,0,1e999,0,true]','[0,0,"A",1,0,2]']){
 assert.equal(readWalk(new URLSearchParams({walk}),q.levels,nav.stairs),null)
}
