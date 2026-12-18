// Approach from the Grand on port, cross to starboard and reach the court.
export function routes299(){
 const port=[[-5.8,57.1],[-5.8,50],[-6.125,49],[-6.125,26.38]]
 const cross=[...port,[6.05,26.38]]
 const path=rows=>rows.map(([x,s])=>[x,s,'d'])
 return [
   path([...port,[-6.125,19.94]]),
   path([...cross,[6.05,49],[5.8,50],[5.8,57.1]]),
   [...path([...cross,[6.05,20.68],[3.98,20.68]]),[3.98,16,'CourtE']]
 ]
}
