export function routes325(nav){
 const [[,pantry],[,cloak]]=nav.pantry325
 const station=nav.stairs.find(row=>row[0]==='Stewards')[3]
 return [
   [[1.92,station],[4.6,station],[4.6,pantry],[8.05,pantry]],
   [[8.05,pantry],[8.05,cloak],[4.6,cloak]]
 ].map(path=>path.map(([x,s])=>[x,s,'A']))
}
