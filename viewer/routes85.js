// Cross the original shared edges from existing walks, then rejoin them.
export function routes85(roundTrip){
 function cross(k,from,x,s,span=.55){
   roundTrip([[from,s-span,k],[x,s-span,k],[x,s+span,k],[from,s+span,k]])
 }
 cross('R',-5.66,-1.8,88.1,.35)
 cross('T',-8.9,-8.24,65.8)
 // X1019 lies inside the stepped Grand return. Approach through the
 // port entrance, round the gallery and cross behind the handrail.
 roundTrip([[-8.15,58.23,'T'],[-4.2,58.23,'T'],[-4.2,64.92,'T'],[2.42,64.92,'T']])
 roundTrip([[5.9,57.1,'C'],[5.9,56.185,'C'],[7,56.185,'C'],[7,57.1,'C']])
 for(const h of [-1,1]){
   for(const s of [90.9,102.65])cross('T',h*11.1,h*11.49,s)
   cross('T',h*11.1,h*9.365,111.25)
   cross('T',h*8.9,h*8.165,114.8)
   for(const s of [119,130])cross('T',h*8.9,h*9.64,s)
   cross('T',h*8.42,h*6.47,165.4)
   cross('A',h*11.9,h*11.425,48)
   cross('B',h*10.8,h*11.3145,175.6928)
   cross('C',h*10.8,h*8.2,187.2,.35)
 }
 roundTrip([[-8.9,112,'T'],[-5.28,110.02,'T']])
 roundTrip([[-4.65,22.45,'T'],[-4.65,23.15,'T'],[-1.35,23.15,'T'],[-1.35,21.6,'T']])
 roundTrip([[0,173,'A'],[0,176.85,'A']])
 for(const h of [-1,1])roundTrip([[11.9*h,24.55,'A'],[11.425*h,24.55,'A'],[11.425*h,20.5,'A'],[0,20.5,'A']])
}
