import {inspectBank} from './bank116.mjs'
import {inspectTiers} from './tiers134.mjs'
const ids=Array.from({length:24},(_,i)=>258+i)
await inspectBank('f',ids,['bridge'])
await inspectTiers(ids,'f',['bridge'])
