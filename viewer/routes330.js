export function routes330(nav){
 return nav.side330.flatMap(([,a,b,,,x])=>
   [-3.96,3.96].map(lane=>[[lane,b+.57,'B'],[x,b+.57,'B'],[x,b+.35,'B']]))
}
