// The two short returns terminate at the ladies’ lavatory. Exercise both
// entrances independently. No transit line through the funnel casing.
export function routes363(){
 const lines=[]
 for(const k of [-1,1]){
   const x=k<0?-6.125:6.05
   const turn=[x,46.24],tub=[k*3.74,46.24],approach=[x,49.12]
   for(const s of [44.83,47.68])lines.push([approach,turn,tub,[tub[0],s]])
   lines.push([approach,turn,[k*2.58,46.24],[k*2.58,47.41],[0,47.41]])
   const service=k<0?43.34:43.21
   lines.push([approach,[x,service],[k*4.18,service]])
 }
 return lines.map(line=>line.map(([x,s])=>[x,s,'d']))
}
