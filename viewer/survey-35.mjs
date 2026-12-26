// Local standing tests complement the line survey. Neither is a doorway proof.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {clear,nav,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const {levels,rooms}=JSON.parse(readFileSync(0,'utf8'))
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
for(const d of doors.leaves)if(d.kind!=='press'&&d.kind!=='wardrobe')doors.set(d,true)
doors.advance(1)
useDoorCollision(doors.blocks)
const areas=nav.areas.filter(([k])=>!/^\d+$/.test(k))
// W covers both the raised forecastle (B) and forward well (C).
areas.push(['W',-38.1,0,-14,14])
function probe({deck,box}){
 const options=areas.filter(([level,a,b])=>(level==='W'&&b<=0?'B':level==='EP'&&a>158?'Orlop':levels[level])===deck)
 if(!options.length)return ['No walking level']
 let overlap=false
 for(const [l,s,t,x,y] of options){
   const a=Math.max(s,box[0]+.15),b=Math.min(t,box[1]-.15)
   const u=Math.max(x,box[2]+.15),v=Math.min(y,box[3]-.15)
   if(a>=b||u>=v)continue
   overlap=true
   const nx=Math.ceil((v-u)/.25),ns=Math.ceil((b-a)/.25)
   for(let i=0;i<nx;i++)for(let j=0;j<ns;j++){
     const X=u+(v-u)*(i+.5)/nx,S=a+(b-a)*(j+.5)/ns
     if(clear(X,-S,l))return ['Standing point only',l,+X.toFixed(5),+S.toFixed(5)]
   }
 }
 return [overlap?'No clear sample':'No walking area']
}
for(const r of rooms){
 if(!r.status){
   const [status,level,x,s]=probe(r)
   Object.assign(r,{status,level,x,s})
 }
 delete r.box
}
assert(rooms.every(r=>r.status))
writeFileSync('output/room-probes35.json',JSON.stringify(rooms))
