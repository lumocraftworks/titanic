// D landing to both ends and back via the narrow transverse return.
export function routes306(){
 const path=line=>line.map(([x,s])=>[x,s,'j'])
 const arm=hand=>[[hand*1.85,181.72],[hand*1.85,178.85],[hand*3.65,178.85]]
 const routes=[]
 for(const hand of [-1,1])for(const s of [176.54,198.4])routes.push(path([...arm(hand),[hand*3.65,s]]))
 // C to E without cutting across the central landing on D.
 routes.push([[1.85,181.72,'C'],[1.85,185.43,'o'],[-1.85,185.43,'o'],
   ...path([...arm(-1),[-3.65,191.98],[3.65,191.98],...arm(1).reverse()]),
   [1.85,185.43,'p'],[-1.85,185.43,'p'],[-1.85,181.72,'k']])
 return routes
}
