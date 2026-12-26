// Keep the same endpoint test for the local walk and its Boat Deck connection.
// Narrow returns extend beyond the core rectangle in rooms36.csv.
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const returns=new Map([['R36-322','E093'],['R36-128','E095'],['R36-130','E097'],
 ['R36-132','E100'],['R36-134','E102'],['R36-136','E104'],['R36-325','E106']]
 .map(([id,key])=>[id,atlas.spaces.find(o=>o.id===key).returnBox]))
export function inRoom(id,a,b,l,r){
 const boxes=[[a,b,l,r]]
 if(returns.has(id))boxes.push(returns.get(id))
 return (x,s)=>boxes.some(([u,v,L,R])=>x>L&&x<R&&s>u&&s<v)
}
