import assert from 'node:assert/strict'
import {cars218,height218,near218,ride218} from './lift218.js'
import {clear} from './walk.js'
let routes=0,fronts=0
assert.equal(cars218.length,4)
for(const c of cars218){
 const stops=c.dir===1?'ABCde':'TBCjkl'
 assert.equal(c.levels.join(''),stops)
 for(const k of stops){
   const p={x:c.x,y:-c.s+c.dir*(c.dir===1?.71:1.13),level:k}
   assert(clear(p.x,p.y,k))
   assert.equal(near218(p),c)
   fronts++
   for(const target of stops)if(target!==k)for(const speed of [1,3,6]){
     let r=ride218(c,k,target)
     function advance(phase){
       for(let i=0;i<1300&&r.phase!==phase;i++){
         const old=r.y
         r.tick(.05,true,speed)
         assert(Math.abs(old-r.y)<=.05*.508*speed+1e-6)
         if(old!==r.y)assert.equal(r.gate,0)
         if(r.inside>0&&r.inside<1)assert.equal(r.gate,1)
         if(r.gate>0)assert.equal(r.y,height218(c,r.at))
       }
       assert.equal(r.phase,phase)
     }
     assert(!r.go(target))
     advance('board')
     r.act()
     advance('choose')
     assert.equal(r.inside,1)
     assert(!r.go(c.dir===1?'T':'A'))
     assert(r.go(target))
     r.tick(.25,true,speed)
     r.tick(.05,true,speed,true)
     assert.equal(r.phase,'open')
     advance('arrived')
     assert.equal(r.at,k)
     // Start a second ride for normal dispatch after testing the interlock.
     r.act()
     advance('done')
     r=ride218(c,k)
     advance('board');r.act();advance('choose')
     assert(r.go(target))
     advance('ride')
     const start=r.y
     r.tick(.15,false,speed)
     assert.equal(r.y,start)
     advance('arrived')
     assert.equal(r.at,target)
     assert.equal(r.gate,1)
     r.act();advance('done')
     assert(!r.gate&&!r.inside)
     routes++
   }
 }
}
assert.equal(routes,270)
console.log(fronts,'passenger lift landings and',routes,'rides, closed-gate travel, obstruction and streaming holds checked')
