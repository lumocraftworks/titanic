import assert from 'node:assert/strict'
import {zone} from './walk.js'
import {inspectBank} from './bank116.mjs'

await inspectBank('n',Array.from({length:20},(_,i)=>189+i),['after','stern'])

for(const hand of [-1,1]){
 for(const [x,s] of [[3.55,181.42],[4.55,180.74],[7.45,186.185],[3.55,192.6575]])
   assert(zone(hand*x,-s,'n').includes('Third-class cabin passage'))
 assert(!zone(hand*1.8,-181.42,'n').includes('Third-class cabin passage'))
 assert(!zone(hand*5.5,-192.6575,'n').includes('passage'))
}
