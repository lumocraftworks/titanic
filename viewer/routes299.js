// Approach from the Grand on port, cross to starboard and reach the court.
export function routes299(){
 const port=[[-5.8,57.1],[-4.65,57.1],[-4.65,50.7],[-6.125,50.7],[-6.125,26.38]]
 const cross=[...port,[6.05,26.38]]
 const path=rows=>rows.map(([x,s])=>[x,s,'d'])
 return [
   // Link the two arch approaches across the lift lobby. Include
   // DARCH337 in the tested walks so the atlas can route from it.
   path([...port.slice(0,3),[-2.1,50.7],[4.65,50.7],[4.65,57.1],[5.8,57.1]]),
   path([...port,[-6.125,19.94]]),
   path([...cross,[6.05,50.7],[4.65,50.7],[4.65,57.1],[5.8,57.1]]),
   [...path([...cross,[6.05,20.68],[3.98,20.68]]),[3.98,16,'CourtE']]
 ]
}
