export function routes331(nav){
 return nav.tandem331.map(([name,key,a,b,l,r,t,x])=>{
   const [,entry,s]=nav.forward320.find(([id])=>id===key)
   return [[entry<0?-6.125:6.05,s,'d'],[x,s,'d'],[x,t+(t<a?1.10:-1.10),'d']]
 })
}

export function routes360(nav){
 return nav.rooms360.map(([,key,a,b,l,r,t,x])=>
   [[x<0?-6.125:6.05,19.90,'d'],[x,19.90,'d'],[x,t+.98,'d']])
}

export function routes361(nav){
 return nav.rooms361.map(([,key,a,b,l,r,t,x])=>[[x<0?-6.125:6.05,19.90,"d"],[x,19.90,"d"],[x,t-.91,"d"]])
}
