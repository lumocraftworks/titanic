// Check the player's selection as well as the byte comparison in check-375.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {deckPieces,plantRegion} from './sections.js'
import {floor,nav,walk,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'

const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const prefix='amidships-deck-'
const select=(h,s)=>deckPieces(decks,'amidships',h,undefined,s)
// Machinery door batches keep their labels across the vertical split.
const lower=prefix+'lower'
const pumpGLB=readFileSync('dist/form/'+lower+'.glb')
const members=JSON.parse(pumpGLB.toString('utf8',20,20+pumpGLB.readUInt32LE(12))).nodes.map(n=>n.name)
for(const name of ['LowerLeaf.deck','LowerLeaf.iron','FixedJamb.LowerLeaf.chalk','FixedJamb.LowerLeaf.iron']){
 assert(members.includes('amidships.'+name),name)
}
for(const eye of [1.15,1.65]){
 assert(select(floor(3.15,-107.98,'ER')+eye,107.98).includes(lower))
 assert(select(floor(0,-107.98,'E')+eye,107.98).includes(lower))
 assert(!select(floor(0,-107.98,'B')+eye,107.98).includes(lower))
}
let faces=0
for(const [name,[lo,hi,a,b]] of Object.entries(decks.amidships)){
 if(a==null)continue
 const glb=readFileSync('dist/form/'+name+'.glb')
 const g=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)))
 const nodes=g.nodes.map(n=>n.name)
 assert(!nodes.some(n=>/Leaf|Sash|Pane|Scuttles/.test(n)),name)
 if(name.startsWith(prefix+'fit-fire')){
   for(const family of ['Pressure96','Level96','Furnace92','Smokebox92','Order96'])
     assert(nodes.some(n=>n.startsWith('amidships.'+family+'.')),name+' '+family)
   for(const h of [-21,-18,-15])for(const s of [a,b])assert(select(h,s).includes(name))
   faces++
 }
}
assert(faces>=5)
// Require No. 4's firing fronts before dismissing the loading guard.
// The forward floor lies outside the normal two-metre overlap.
for(const code of ['BOILER4','FIRE76','LADDER4P','LADDER4S']){
 const [,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert.equal(plantRegion(nav,level,-y),'amidships')
 for(const eye of [1.15,1.65])
   assert(select(floor(x,y,level)+eye,-y).includes(prefix+'fit-fire7'))
}
assert.equal(plantRegion(nav,'B',59.81),null)
assert.equal(plantRegion(nav,'ER',120),'after')
for(const s of [76,90,105]){
 for(const eye of [1.15,1.65]){
   const lounge=select(floor(0,-s,'A')+eye,s)
   assert(lounge.includes(prefix+'lounge')&&lounge.includes(prefix+'prom'))
   const dining=select(floor(0,-s,'d')+eye,s)
   assert(dining.includes(prefix+'service')&&!dining.includes(prefix+'lounge'))
 }
}
const [,x,y,yaw,,level]=views[shortcuts.indexOf('BMID')]
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const dt of [.016,.05,.1]){
   const pos={x,y,level},seen=new Set()
   for(const [dir,end] of [[-1,76],[1,117],[-1,89]]){
     for(let i=0;i<500&&dir*(-pos.y-end)<0;i++){
       walk(pos,0,dir,yaw,dt,6)
       for(const eye of [1.15,1.65]){
         const bays=select(floor(pos.x,pos.y,level)+eye,-pos.y).filter(n=>n.includes('-fit-b'))
         assert(bays.length>0&&bays.length<8)
         bays.forEach(n=>seen.add(n))
       }
     }
     assert(dir*(-pos.y-end)>=0)
   }
   assert.equal(seen.size,12)
 }
}finally{useDoorCollision()}
console.log('Amidships 12 B Deck groups, both eye heights, open-room views and',faces,'firing groups')
