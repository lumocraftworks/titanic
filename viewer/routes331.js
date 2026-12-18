export function routes331(nav){
 return nav.tandem331.map(([name,key,a,b,l,r,t,x])=>{
   const [,entry,s]=nav.forward320.find(([id])=>id===key)
   return [[entry<0?-6.125:6.05,s,'d'],[x,s,'d'],[x,t+(t<a?1.10:-1.10),'d']]
 })
}
