export function routes328(nav){
 const at=nav.lockers328[0][1]-.57
 return [-3.96,3.96].flatMap(u=>nav.lockers328.map(([,s,,,,x])=>
   [[u,at,'B'],[x,at,'B'],[x,s+.50,'B']]))
}
