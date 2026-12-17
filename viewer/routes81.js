import {nav} from './walk.js'
// Supplemental approaches begin on previously sampled walks.
export function routes81(roundTrip){
 const approach=nav.spiral.x-nav.spiral.path
 roundTrip([[4.24,150.62,'A'],[4.24,155.47,'A'],[6.5,155.47,'A']])
 for(const h of [-1,1]){
   const x=4.25*h
   roundTrip([[x,156,'j'],[x,165.35,'j'],[0,165.35,'j'],[0,163.1,'j']])
 }
 roundTrip([[approach,140.7,'B'],[-3.65,140.7,'B'],[-3.65,137.92,'B'],[-2.14,137.92,'B']])
}
