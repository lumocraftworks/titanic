import {inspectBank} from './bank116.mjs'
import {inspectTiers} from './tiers134.mjs'
const ids=[143,144,145,146,147,148,149,150]
await inspectTiers(ids,'E',['bridge','amidships','after'])
await inspectBank('E',ids,['bridge','amidships','after'])

// The two bays straddling the class break have tested walls but no trial fit.
await inspectBank('E',[141,142],['bridge','amidships'])
