export function routes346(nav){
 const s=nav.room346.at(-1)
 const path=points=>points.map(([x,t])=>[x,t,'d'])
 const door=[[6.05,26.38],[6.05,s],[4.35,s]]
 return [
   path([[3.64,26.38],[3.64,24.87]]),
   path([...door,[4.35,21.18]]),
   path([...door,[4.35,s+.08],[3.96,s+.08],[3.96,23.25]])
 ]
}
