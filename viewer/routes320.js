export function routes320(nav){
 return nav.forward320.map(([,entry,s,eye])=>{
   const x=entry<0?-6.125:6.05
   return [[x,26.38,'d'],[x,s,'d'],[eye,s,'d']]
 })
}
