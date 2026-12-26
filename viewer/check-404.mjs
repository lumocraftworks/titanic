// Exhibit 14b. Outboard entrances and interior approaches, starboard aft.
import assert from 'node:assert/strict'
import {q,nav,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const paths=cDeckPaths(nav,q),lane=q.passenger.alley[0]
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
function walk(path){
 for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
  const [[x,s,level],...steps]=line,pos={x,y:-s,level}
  for(let j=0;steps.length&&j<10000;j++)
   assert(!stepRoute(pos,steps,j%2?.016:.08,speed).blocked,JSON.stringify({pos,next:steps[0],speed}))
  assert.equal(steps.length,0)
 }
}
function approaches(d,[a,b,l,r],furniture,fore,aft){
 // The projected openings need furniture-free space and a route from the
 // cabin door. Their centre points are on the room side of the partitions.
 const queue=[[8.81,d.s]],seen=new Set()
 for(const [x,s] of queue){
  for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const u=Math.round(x*20)+dx,v=Math.round(s*20)+ds,key=v*400+u
   if(seen.has(key)||u/20<=l||u/20>=r||v/20<=a||v/20>=b)continue
   seen.add(key)
   if(clear(u/20,-v/20,'C'))queue.push([u/20,v/20])
  }
 }
 for(const [x,s] of [[fore,a+.49],[aft,b-.49]]){
  for(const [,type,u,v,w,h] of furniture)
   assert(Math.abs(x-u)>=w/2+.51||Math.abs(s-v)>=h/2+.49,d.label+' approach near '+type)
  assert(queue.some(([u,v])=>Math.hypot(x-u,s-v)<.04),d.label+' access to '+x)
 }
}
const readings=[
 ['C-87','C253','X567',5017,4881,4906,138.90,136.88,[136.8,138.65],9.82,10.21],
 ['C-89','C254','X568',4881,4742,4773,142.14,140.22,[140.5,142.3],10.21,11.75]
]
useDoorCollision(doors.blocks)
for(const [name,id,opening,c0,c1,arc,fit,old,lights,fore,aft] of readings){
 const room=atlas.spaces.find(o=>o.id===id),link=atlas.links.find(g=>g.id===opening)
 assert.equal(room.name,name)
 assert.deepEqual(link.spaces,['C046',id])
 assert.deepEqual(link.points,[['C',fit,8.33]])
 const [a,b]=room.box
 assert(Math.abs(a+(c0-arc)*(b-a)/(c0-c1)-fit)<.10)
 const d=doors.leaves.find(d=>d.label===name&&d.kind==='room')
 assert(Math.abs(d.s-fit)<.001&&Math.abs(d.x-8.33)<.001&&d.us===1,name)
 const furniture=nav.fit28.filter(p=>p[0]===name)
 assert.deepEqual(furniture.map(p=>p[1]).sort(),['Basin','Bed','Bed','Desk','Press','Seat','Sofa'])
 assert(furniture.filter(p=>p[1]==='Bed').every(([,,,,w,h])=>Math.max(w,h)===1.97))
 assert.deepEqual(nav.cabinLights.filter(o=>o.room===name).map(o=>o.s),lights)
 const [,,,press,,h]=furniture.find(p=>p[1]==='Press')
 assert(lights.every(t=>Math.abs(t-press)>h/2+.275))
 const eye={x:lane,y:d.z+1.6,z:d.s}
 assert(!clear(d.x,-d.s,'C'))
 assert.equal(doors.target(eye,{x:1,z:0},'C'),d)
 assert(doors.set(d,true,eye))
 for(let j=0;j<48;j++){
  doors.advance(1/120,eye)
  for(let k=0;k<=40;k++){
   const x=d.hx+d.dx*d.w*k/40,s=d.hs+d.ds*d.w*k/40
   for(const [,type,u,v,w,h] of furniture)
    assert(Math.abs(x-u)>=w/2+.09||Math.abs(s-v)>=h/2+.09,name+' sweep near '+type)
  }
 }
 assert(d.dx>.99&&clear(d.x,-d.s,'C')&&!clear(d.x,-old,'C'),name)
 const path=paths.find(p=>p[0][0]===lane&&p[0][1]===fit&&Math.abs(p.at(-1)[0]-8.81)<.001)
 assert(path,name)
 walk([[lane,135.41,'C'],...path])
 approaches(d,room.box,furniture,fore,aft)
 doors.set(d,false)
 doors.advance(1)
}
useDoorCollision(null)
console.log('Two door swings, four lights, four future approaches and 12 walks in both directions passed')
