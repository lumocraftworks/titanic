// Keep the same endpoint test for the local walk and its Boat Deck connection.
// Narrow returns extend beyond the core rectangle in rooms36.csv.
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const returns=new Map([['R36-322','E093'],['R36-128','E095'],['R36-130','E097'],
 ['R36-132','E100'],['R36-134','E102'],['R36-136','E104'],['R36-325','E106']]
 .map(([id,key])=>[id,atlas.spaces.find(o=>o.id===key).returnBox]))
// R36-295 records the doorway flank. The forward room is the atlas core.
returns.set('R36-295',atlas.spaces.find(o=>o.id==='F002').box)
returns.set('R36-355',atlas.spaces.find(o=>o.id==='G100').box)
const watches=new Map([['R36-296','G002'],['R36-297','G003']]
 .map(([id,key])=>[id,atlas.spaces.find(o=>o.id===key)]))
const seamen=atlas.spaces.find(o=>o.id==='E005')
export function inRoom(id,a,b,l,r){
 const boxes=[[a,b,l,r]]
 if(returns.has(id))boxes.push(returns.get(id))
 if(id==='R36-209')boxes.push(seamen.returnBox,seamen.aftBox)
 const watch=watches.get(id)
 if(watch)boxes.push(watch.box,watch.returnBox)
 return (x,s)=>boxes.some(([u,v,L,R])=>x>L&&x<R&&s>u&&s<v)
}
