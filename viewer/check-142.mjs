import {inspectBank} from './bank116.mjs'
import {inspectTiers} from './tiers134.mjs'
const ids=[151,152,153,154,155,156]
await inspectTiers(ids,'E',['amidships','after'])
await inspectBank('E',ids,['amidships','after'])
