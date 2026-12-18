export function routes308(nav){
 return nav.branches308.map(([,entry,s,eye])=>{
   const hand=Math.sign(entry),axis=hand*3.65
   return [[hand*1.85,181.72],[hand*1.85,178.85],[axis,178.85],[axis,s],[eye,s]]
     .map(([x,t])=>[x,t,'j'])
 })
}
