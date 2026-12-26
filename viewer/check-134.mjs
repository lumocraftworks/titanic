// The 496 fit retains the old review identifiers. Its rotating stacks
// and smaller leaves use the new tier, washstand and walk checks in 496.
import {inspectBank} from './bank116.mjs'
const ids=Array.from({length:24},(_,i)=>258+i)
await inspectBank('f',ids,['bridge'])
