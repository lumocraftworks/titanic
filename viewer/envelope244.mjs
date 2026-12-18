// A new through port removes the steel triangle used to check the forward
// accommodation envelope. Only reconstruct the envelope where the ray meets
// an explicitly cut pane. skin.py projects its rim 32 mm outboard of steel.
import assert from 'node:assert/strict'
import original from '../exterior/ports244.json' with {type:'json'}
import de from '../exterior/ports245.json' with {type:'json'}
import fg from '../exterior/ports246.json' with {type:'json'}
import upper from '../exterior/ports247.json' with {type:'json'}
import de250 from '../exterior/ports250.json' with {type:'json'}
import e259 from '../exterior/ports259.json' with {type:'json'}
import fg260 from '../exterior/ports260.json' with {type:'json'}
import e263 from '../exterior/ports263.json' with {type:'json'}
import fg264 from '../exterior/ports264.json' with {type:'json'}
import fg255 from '../exterior/ports255.json' with {type:'json'}
import fg251 from '../exterior/ports251.json' with {type:'json'}
const marks=[...original.filter(r=>['clear','lining13.463'].includes(r[5])),...de,...fg,...de250,...fg251,...fg255,...e259,...fg260,...e263,...fg264,...upper]
export function portEnvelope(ray,pane){
 const hit=ray.intersectObject(pane,false)[0]
 if(!hit)return
 const {x,y,z}=hit.point
 const hand=Math.sign(x)
 assert(marks.some(([side,s,h,D])=>side===hand&&Math.hypot(s-z,h-y)<=D*.384),
   'Unregistered gap at '+hit.point.toArray())
 return Math.abs(x)-.032
}
