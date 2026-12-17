import assert from 'node:assert/strict'
import {nav} from './walk.js'

// The four pilot suites use cabins26 geometry instead of fit28. Identify
// their collision footprints by dimensions and require a full inventory.
export function pilotFixtures([room,a,b,l,r]){
 const side=room==='C-76'?-1:1
 const items=nav.obstacles.filter(([deck,u,v,x,y])=>deck==='C'&&u>a&&v<b&&x>l&&y<r).map(([,u,v,x,y])=>{
   const w=y-x,h=v-u,s=(u+v)/2
   const match=(room==='C-80'?[
     [1.01,2.04,'Bed',x< -11?1:-1,0],[.72,1.68,'Sofa',1,0],[.918,.5,'Vanity',1,1],
     [.625,.625,'Table',-1,0],[.49,.49,'Seat',-1,0]
   ]:[[2.04,1.01,'Bed',s<(a+b)/2?-1:1,1],[.72,1.68,'Sofa',-1,0],
     [.918,.56,'Vanity',-side,1],[.625,.625,'Table',-1,0],[.49,.49,'Seat',-1,0]])
     .find(([W,H])=>Math.abs(W-w)<.001&&Math.abs(H-h)<.001)
   assert(match,room)
   return [room,match[2],(x+y)/2,s,w,h,match[3],match[4]]
 })
 assert.deepEqual(items.map(t=>t[1]).sort(),['Bed','Bed','Seat','Sofa','Table','Vanity'])
 return items
}
