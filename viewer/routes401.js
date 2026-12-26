// From the E cross passage and each starboard stair lane to the forward
// passenger alley. Join the existing lift approach at its survey station.
export function routes401(q){
 const {starboard:[x],liftApproach}=q.passage
 const stations=[14.32,23.27]
 const turn=[x,stations[0],'E'],cabin=[x,stations[1],'E']
 return [
  [[0,stations[0],'E'],turn,cabin],
  ...[5.7029,6.9771].map(u=>[[u,9.98,'U'],[u,stations[0],'E'],turn,cabin]),
  [cabin,[x,liftApproach,'E'],[5.3,liftApproach,'E']]
 ]
}
