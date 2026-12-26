// Inspection approaches only. None supplies a new passage across the boundary.
export const approaches216=[
 ['X869','N',-4.27,206.52,-3.72,206.515],
 ['X870','N',4.27,204.16,3.72,204.14],
 ['X878','m',-3.679,77.124,-3.38,76.3214],
 // X1110 now crosses the full passage. See lowerPaths and check-464.
 ['X1128','k',.831,162.6,.8477,161.95]
]
export function routes216(roundTrip){
 for(const [,k,u,t,x,s] of approaches216)roundTrip([[u,t,k],[x,s,k]])
}
