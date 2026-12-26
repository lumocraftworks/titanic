// Cold starts, vertical exclusions and overlap for the two forward firing floors.
// check-375 compares split geometry against the original combined bridge file.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {deckPieces,fittingReach} from './sections.js'
import {floor,views,shortcuts} from './walk.js'
import {fires499,coded418} from './codec418.mjs'
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const select=(h,s)=>deckPieces(decks,'bridge',h,undefined,s)
assert.equal(fittingReach,9)
assert.deepEqual(Object.keys(decks.bridge).filter(k=>k.includes('-fit-fire')).sort(),fires499)
for(const [i,key] of fires499.entries()){
 const [lo,hi,a,b]=decks.bridge[key]
 assert(coded418.has(key))
 const buf=readFileSync('dist/form/'+key+'.glb')
 const nodes=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12))).nodes.map(n=>n.name)
 for(const family of ['Pressure96','Level96','Furnace92','Smokebox92','Order96'])
   assert(nodes.some(n=>n.startsWith('bridge.'+family+'.')),key+' '+family)
 for(const h of [lo,-20,hi]){
   for(const s of [a-9,a,b,b+9])assert(select(h,s).includes(key))
   for(const s of [a-9.01,b+9.01])assert(!select(h,s).includes(key))
 }
 const room=6-i
 for(const code of ['BOILER'+room,'LADDER'+room+'P','LADDER'+room+'S']){
   const [,x,y,,,level]=views[shortcuts.indexOf(code)]
   for(const eye of [1.15,1.65]){
     const required=select(floor(x,y,level)+eye,-y)
     assert(required.includes(key)&&required.includes('bridge-deck-hold'),code)
     assert(!select(floor(x,y,'f')+eye,-y).includes(key))
     if(code.startsWith('BOILER')&&room===6)assert(!required.includes(fires499[1]))
   }
 }
}
console.log('Two forward firing floors, four ladder approaches, seated and standing')
