// D-41, the cross-passage recess, upper racquets stair and E return.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {cast,name} from './check-250.mjs'
import {nav,q,zone,shortcuts,views,clear,useDoorCollision,floor,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {routes346} from './routes346.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const space=id=>atlas.spaces.find(o=>o.id===id)
const link=id=>atlas.links.find(o=>o.id===id)
const station=u=>74.77324-.01653399*u
const abscissa=v=>(v-2015)/60.66
const [corner,left,side,step]=nav.notch346
const [label,,out,back,a,b,entry]=nav.room346
const room=space('D144'),door=link('X1667'),flight=link('X102')
const line=readFileSync('docs/spaces/d291.csv','utf8').split('\n').find(r=>r.startsWith('D-41,')).split(',')
assert.deepEqual(line.slice(9,12),['1','2','inboard'])
assert.deepEqual(door.points,[['D',entry,out,'d']])
assert.deepEqual(door.spaces,['D008','D144'])
assert.equal(room.name,label)
assert.deepEqual(room.box,[a,corner,back,out])
assert.deepEqual(room.returnBox,[corner,b,back,left])
assert.deepEqual(room.aftBox,[b,step,side,left])
const [[,foot,x],[,top]]=flight.points
const near=(one,two,limit)=>assert(Math.abs(one-two)<limit,[one,two])
for(const [u,value] of [[line[4],a],[line[3],b],[3131,corner],[2954,top],[3047,step]])near(station(u),value,.11)
for(const [v,value] of [[line[5],back],[line[6],out],[2276,left],[2241,side]])near(abscissa(v),value,.12)
near(station(line[7]),entry,.15)
for(const [u,value] of [[5005,top],[5065,corner]])near(92.06+(3405.69-u)*.9144/22.08461,value,.30)
const n=nav.stairs.findIndex(row=>row[0]==='Racquets D')
assert.deepEqual(nav.stairs[n].slice(1),['CourtE','d',x,foot,top,flight.width])
assert.deepEqual(nav.stairs.find(r=>r[0]==='Racquets E').slice(1),['Gallery','CourtE',3.98,16.65,19.92,1.16])
assert.equal(nav.mirrors220.filter(o=>o.family==='D-41 washstand').length,1)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const leaves=sys.leaves.filter(d=>d.study===346)
assert.equal(leaves.length,1)
const d=leaves[0]
assert.equal(label,d.label)
assert.equal(door.width,d.w)
assert.equal(nav.fit346.length,5)
for(const [i,[,kind,X,S,w,l]] of nav.fit346.entries()){
 assert(!clear(X,-S,'d'))
 for(const [,,u,v,width,depth] of nav.fit346.slice(i+1))assert(Math.abs(X-u)>(w+width)/2||Math.abs(S-v)>(l+depth)/2,kind)
 const point=h=>new Vector3(X,floor(X,-S,'d')+h,S)
 const objects=cast(point(2.15),point(.06)).map(name)
 assert(objects.some(v=>v?.includes('.D346'+kind.replace(' ',''))),[kind,objects])
 for(const u of [-1,1])for(const v of [-1,1]){
   const dx=(X+u*w/2-d.hx)*d.us*d.turn,ds=(S+v*l/2-d.hs)*d.us
   assert(dx<-.07||ds<-.07||Math.hypot(dx,ds)>d.w+.045,kind)
 }
}
const [,X,Y,,,k]=views[shortcuts.indexOf('D41')]
assert(zone(X,Y,k).includes(label)&&clear(X,Y,k))
let walks=0
useDoorCollision(sys.blocks)
try{
 assert(!clear(out,-entry,'d'))
 sys.set(d,true)
 sys.advance(1)
 assert(clear(out,-entry,'d'))
 for(const path of routes346(nav))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const [[u,s,level],...steps]=route.map(p=>[...p])
   const p={x:u,y:-s,level},m={...p}
   for(const [a,b] of steps){
     const dx=a-m.x,ds=b+m.y,dist=Math.hypot(dx,ds),count=Math.ceil(dist/travelSpeed(speed)/.05)
     for(let i=0;i<count;i++)walk(m,1,0,Math.atan2(dx,-ds),dist/count/travelSpeed(speed),speed)
     assert(Math.hypot(m.x-a,m.y+b)<.001&&m.level===level,JSON.stringify({m,a,b}))
   }
   for(let j=0;steps.length&&j<900;j++)assert(!stepRoute(p,steps,.044,speed).blocked,JSON.stringify([d.label,p,steps]))
   assert(!steps.length)
   walks+=2
 }
}finally{useDoorCollision(null)}
console.log(walks,'directed recess and cabin walks')
let samples=0,minimum=Infinity
function probe(X,S,y){
 const p=h=>new Vector3(X,y+h,S)
 const down=cast(p(.07),p(-.07))[0],up=cast(p(.07),p(7))[0]
 assert(down&&Math.abs(down.distance-.07)<.004,[X,S,y,down?.distance,down&&name(down)])
 assert(up&&up.distance+.07>2.00,[X,S,y,up?.distance,up&&name(up)])
 minimum=Math.min(minimum,up.distance+.07)
 samples++
}
for(const [u,v,l,r] of [room.box,room.returnBox,space('D084').aftBox]){
 for(let X=l+.23;X<r-.23;X+=.12)for(let S=u+.23;S<v-.23;S+=.12){
   if(clear(X,-S,'d'))probe(X,S,floor(X,-S,'d'))
 }
}
const rise=floor(x,-top,'d')-floor(x,-top,'CourtE')
const count=Math.ceil(rise/q.maxRiser)
for(const X of [x-.21,x,x+.21]){
 for(let j=0;j<count;j++)for(const t of [.18,.5,.84]){
   const S=foot+(top-foot)*(j+t)/count
   probe(X,S,floor(X,-S,'CourtE')+rise*(j+1)/count)
 }
 // The first nosing projects 34 mm over the E approach.
 for(let S=20.25;S<foot-.034;S+=.07)probe(X,S,floor(X,-S,'CourtE'))
 const S=foot-.030,y=floor(X,-S,'CourtE')
 const lips=cast(new Vector3(X,y+1.9,S),new Vector3(X,y-.06,S))
 assert.equal(name(lips[0]),'shell.buff')
 near(lips[0].point.y,y+rise/count-.003,.003)
 assert(lips.some(o=>name(o)==='shell.deck'&&Math.abs(o.point.y-y)<.003))
}
console.log(samples,'floor and overhead probes, minimum headroom',minimum)
