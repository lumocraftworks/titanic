export function routes326(nav){
 const routes=[]
 for(const [name,a,b,l,r,wall,s] of nav.rooms326){
   const side=Math.sign(wall),x=side<0?-6.125:6.05,mid=wall-side*1.16
   const approach=[[x,26.38],[x,s],[mid,s]]
   // Stop beside the pillow, at the washstand and at the dressing table.
   for(const path of [[[mid,a+1.61]],[[mid,b-.49],[wall-side*1.47,b-.49]],[[mid,a+.80]]]){
     routes.push([...approach,...path].map(([x,t])=>[x,t,'d']))
   }
 }
 return routes
}
