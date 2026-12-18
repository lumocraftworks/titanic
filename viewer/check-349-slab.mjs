// Run on the exported D support independently of the passage fit.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,hull,P,vertical} from './check-335.mjs'
import {clear,floor,nav,q} from './walk.js'
const [hatch,flight,heel,rear]=q.wellStairs.aft.stations
const scale=(1225-824)/(heel-hatch),station=x=>hatch+(1225-x)/scale
assert(Math.abs(station(978)-flight)<.06)
assert(Math.abs(station(694)-rear)<.06)
assert(Math.abs(q.levels.C-q.levels.V-9.5*.3048)<1e-5)
console.log('D comparative px/m',scale,'landing rear',station(694),'swing centres near',station(733))
const end=215.75
const [,lo,hi,x,s]=nav.lifts52.find(([name])=>name==='Afterpeak E')
assert([lo,hi].includes('C')&&[lo,hi].includes('N'))
assert(s-.47-end>.35&&rear<P&&P<end)
function support(u,t){
 const z=floor(u,-t,'V'),v=vertical(u,t,z-.15,z+.04).filter(o=>o.id==='shell.deck')
 assert(v.some(o=>Math.abs(o.p.y-z)<.01)&&v.some(o=>Math.abs(o.p.y-z+.115)<.01),[u,t,z])
}
function skin(width,t){
 const z=floor(width,-t,'V')-.115
 const edge=cast(new Vector3(0,z,t),new Vector3(Math.sign(width)*15,z,t)).find(hull)
 assert(edge)
 const gap=Math.abs(edge.p.x)-Math.abs(width)
 assert(gap>1.25,[width,t,gap])
 return gap
}
let checks=0,margin=Infinity
for(let i=0;i<=130;i++){
 const t=rear+.002+(end-rear-.004)*i/130
 for(let j=-12;j<=12;j++){
   support(j*4.395/12,t)
   checks++
 }
 for(const hand of [-1,1])margin=Math.min(margin,skin(hand*4.40,t))
}
for(const t of [rear-.003,rear+.003,P])for(const u of [-4.39,-.77,0,.77,4.39])support(u,t)
for(const t of [end+.005,s-.47,s,s+.47]){
 const z=floor(x,-t,'V')
 assert(!vertical(x,t,z-.15,z+.03).some(o=>o.id==='shell.deck'))
 assert(!clear(x,-t,'V'))
}
console.log(checks,'D grid samples, minimum hull margin',margin.toFixed(3),'m. Peak ladder clear.')
export {support,skin,station}
