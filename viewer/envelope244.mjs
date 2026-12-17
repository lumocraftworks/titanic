// A new through port removes the steel triangle used to check the forward
// accommodation envelope. Only reconstruct the envelope where the ray meets
// an explicitly cut pane. skin.py projects its rim 32 mm outboard of steel.
import assert from 'node:assert/strict'
import marks from '../exterior/ports244.json' with {type:'json'}
export function portEnvelope(ray,pane){
 const hit=ray.intersectObject(pane,false)[0]
 if(!hit)return
 const {x,y,z}=hit.point
 const hand=Math.sign(x)
 assert(marks.some(([side,s,h,D,,review])=>['clear','lining13.463'].includes(review)&&side===hand&&Math.hypot(s-z,h-y)<=D*.384),
   'Unregistered gap at '+hit.point.toArray())
 return Math.abs(x)-.032
}
