// Each room enters from the transverse passage. Include both alleys
// and stop where each of the five fitted pieces can be approached.
export function routes357(nav){
 return nav.fit357.map(([name,label])=>{
   const [,,,,,,wall,x]=nav.rooms357.find(o=>o[0]===name)
   const k=Math.sign(x),alley=x<0?-6.125:6.05
   const path=[[alley,26.38],[alley,19.90],[x,19.90]]
   if(label==='Wardrobe')path.push([x,wall+.70],[k*2.065,wall+.70])
   else{
     path.push([x,wall+1.075])
     const [u,v]={
       'Berths 1 and 2':[1.83,22.30],
       'Berth 3':[1.21,22.30],
       'Dressing table':[1.11,21.025],
       'Washstand':[1.64,22.91]
     }[label]
     path.push([k*u,wall+1.075],[k*u,v])
   }
   return path.map(([u,v])=>[u,v,'d'])
 })
}
