import {nav} from './walk.js'
// Start on surveyed lines and return along the same path. The pantry
// approach stops before the guided spiral takes over.
export function routes77(roundTrip){
 const approach=nav.spiral.x-nav.spiral.path
 for(const h of [-1,1]){
   const x=11.55*h
   roundTrip([[11.9*h,60.92,'A'],[x,60.92,'A'],[x,165.08,'A'],[11.9*h,165.08,'A']])
   roundTrip([[3.1*h,162.6,'B'],[3.05*h,163.45,'B']])
   roundTrip([[6.7*h,206.8,'C'],[5.75*h,206.75,'C']])
 }
 roundTrip([[approach,137.81,'d'],[approach,137.96,'d']])
 for(const hand of [-1,1])roundTrip([[hand*.79,61.5,'B'],[hand*.79,62.04,'B'],[0,62.04,'B'],[0,63.9,'B']])
 roundTrip([[-8.2,200.4,'C'],[-8.36,200,'C']])
 roundTrip([[2.2,21.4,'Gallery'],[3.048,21.45,'Gallery']])
 roundTrip([[3.6,27.7,'T'],[3.55,28.55,'T']])
 roundTrip([[-3.6,175.7,'C'],[0,175.9,'C']])
 roundTrip([[3.3,139.1,'B'],[2.61,139.55,'B']])
}
