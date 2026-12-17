import {inspectBank} from './bank116.mjs'
const ids=Array.from({length:34},(_,i)=>i+9).filter(i=>i!==29&&i!==30).flatMap(i=>[i,i+42])
await inspectBank('l',ids,['after','stern'])
import {inspectTiers} from './tiers134.mjs'
await inspectTiers(ids,'l',['after','stern'])
