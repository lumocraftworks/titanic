// Branch walks join surveyed C passage centre lines. Positive station runs aft.
export function cDeckPaths(nav,q){
 const paths=[]
 for(const hand of [-1,1]){
  const add=(...points)=>paths.push(points.map(([x,s])=>[hand*x,s,'C']))
  const lane=q.passenger.alley[0],aft=q.passenger.afterCross
  const [fore,,mid]=q.passenger.crossings
  const [a,run,,landing]=q.grand.forward
  const cross=a+landing+run+1.14
  add([0,cross],[5.8,cross],[lane,cross],[lane,135.41],[0,135.41])
  add([5.8,cross],[5.8,57.1],[5.8,18.99],[0,18.99])
  add([lane,cross],[lane,57.1],[5.8,57.1])
  add([5.8,18.99],[11.015,18.99])
  // Include explicit turns at the aft doors so decimetre sampling
  // cannot skip their junction on the long after passage.
  const lastDoor=hand<0?'C-148':'Starboard steward'
  const lastStation=nav.roomDoors.find(row=>row[4]===lastDoor)[1]
  add([lane,135.41],[lane,lastStation],[6.55,lastStation])
  if(hand<0)for(const [,station] of nav.suiteDoors.slice(0,4))
   add([lane,station-1],[lane,station],[8.81,station])
  add([5.8,22.75],[1.4,22.75])
  const branches=nav.roomDoors.filter(([,s,x,,label])=>x*hand===6.45&&s<48&&label.includes(' branch '))
  // Use the room edges, since the crossings vary in width. Include
  // the outermost jamb and locker approach in the passage path.
  const branchAt=new Map()
  for(const [,t,,,label] of branches){
    const [,a,b]=nav.accommodation.find(r=>r[0]===label)
    branchAt.set(a,t)
    branchAt.set(b,t)
    const xs=nav.roomDoors.filter(([,s,x,,,axis])=>axis==='s'&&(s===a||s===b)&&x*hand>6.45)
      .map(([,s,x])=>x*hand)
    const turn=nav.branchReturns[label]
    add([5.8,t],[Math.max(...xs,turn?11.54:0),t])
    if(turn)branchAt.set(turn[1],t)
  }
  if(hand<0){
   const [,a,b]=nav.accommodation.find(r=>r[0]==='Port branch 36')
   const [,t]=nav.roomDoors.find(r=>r[4]==='Port branch 36')
   branchAt.set(a,t)
   branchAt.set(b,t)
   add([5.8,t],[12.02,t])
  }
  else add([9,53.39],[9,51.15])
  if(hand<0){
   for(const [,s,x,,name] of nav.suiteDoors){
    if(name.startsWith('Wardrobe ')){
     const sign=name.endsWith('74')?1:-1
     add([lane,s-sign*.64],[-x,s-sign*.64],[-x,s+sign*.37])
    }
    if(name.startsWith('Private '))add([10.705,s],[-x+.37,s])
   }
  }
  for(const [name,u,s] of [...nav.cabinStarts,...nav.serviceStarts]){
   if(hand*u<=0)continue
   const x=Math.abs(u)
   const [,t,v,,,axis]=nav.roomDoors.find(d=>d[4]===name)
   const number=Number(name.match(/ (\d+)/)?.[1])
   const entrance=id=>[...nav.roomDoors,...nav.suiteDoors].find(d=>d[4]==='C-'+id)[1]
   if(name.includes('wardrobe')){
    const at=entrance(number+(name.endsWith('aft')?2:0))
    const bend=[57,61,64,68].includes(number)?at+(name.endsWith('aft')?-.77:.18):at
    add([lane,at],[9.15,at],[9.15,bend],[x,bend],[x,s])
   }else if([11.18,11.92].includes(Math.abs(v))){
    const at=entrance(number)
    const bend=[61,68].includes(number)?at+.18:at
    const turn=hand>0&&number!==61?at-.74:bend
    add([lane,at],[8.87,at],[8.87,bend],[9.68,bend],[9.68,turn],[10.64,turn],[10.64,s],[x,s])
   }else if(name in nav.bathStrips407){
    // Walk through the associated cabin and turn clear of the open WC leaf.
    const line=number===79?[[lane,entrance(79)],[9.50,entrance(79)],[9.50,119.67],[11.80,119.67],
        [11.80,121.27],[11.80,121.87],[12.42,121.87]]
     : number===81?[[lane,entrance(81)],[10.25,entrance(81)],[10.25,123.08],[10.25,122.43],[9.65,122.43]]
     : number===83?[[lane,entrance(83)],[10.10,entrance(83)],[10.10,130.43],[10.10,131.02],[9.65,131.02]]
     : number===85?[[lane,entrance(85)],[8.81,entrance(85)],[8.81,133.82],[11.55,133.82],
        [11.55,132.24],[11.55,131.635],[12.42,131.635]]
     : name.endsWith('89')
     ? [[lane,entrance(89)],[9.50,entrance(89)],[9.50,141.66],[11.75,141.66],
        [11.75,143.24],[11.75,143.40],[12.42,143.40]]
     : [[lane,entrance(91)],[9.95,entrance(91)],[9.95,145.02],[9.95,144.37],[9.65,144.37]]
    add(...(name.includes('WC')?line:line.slice(0,-3)),[x,s])
   }else if(name.includes('private bath')){
    if(axis==='x'){
     const at=entrance(number)
     add([6.55,at],[6.55,at-.06],[5.67,at-.06],[5.67,86.91],[3.78,86.91],[3.78,s],[x,s])
    }
    else add([x,q.passenger.crossings[1]],[x,s])
   }else if(name==='Starboard Marconi and postal staff'){
    add([lane,s],[x,s])
   }else if(name==='Port pantry passage'){
    add([lane,s],[x,s],[1.92,s],[1.92,q.stewards[3]])
   }else if(name==='Port barber shop'){
    add([lane,129.7],[x,129.7],[x,s])
   }else if(name==='Starboard maids and valets station'){
    // The aisle steps in around the outboard sofa. Enter from the
    // aft stair lobby and leave by the pantry at the forward end.
    add([lane,129.7],[3.60,129.7],[3.60,127.51],[6.46,127.51],
        [6.46,124.36],[5.58,124.36],[5.58,121.94],[6.46,121.94],
        [6.46,118.87],[x,118.87],[x,s],[1.92,s])
   }else if(name==='Starboard maids and valets saloon'){
    add([lane,129.7],[x,129.7],[x,s])
   }else if(Math.abs(v)===2.8)add([4.67,45.6],[4.08,45.6],[4.08,s],[x,s])
   else if(axis==='x'){
    if([7.03,8.33,8.85].includes(Math.abs(v)))add([lane,s],[x,s])
    else if([5.15,6.45].includes(Math.abs(v)))add([5.8,s],[x,s])
    else if(Math.abs(v)===9.38)add([9,s],[x,s])
    else if(name==='Starboard doctor bedroom')add([6.55,157.23],[5.8,157.23],[5.8,s],[x,s])
    else if(name.endsWith('light locker'))add([11.31,s],[x,s])
   }else if(t===18.45||t===19.53)add([x,18.99],[x,s])
   else if(t===23.3)add([x,22.75],[x,s])
   else if(branchAt.has(t))add([x,branchAt.get(t)],[x,s])
   else if(t<=51.5)add([x,t+(s<t?.52:-.52)],[x,s])
   else if(t===57.73)add([x,57.1],[x,s])
   else if(t===151.02)add([1.5,aft],[1.5,151.47],[x,151.47],[x,s])
   else if(t===100.6)add([1.54,mid],[1.54,100.12],[x,100.12],[x,s])
   else if(t===82.12)add([1.65,fore],[1.65,82.57],[x,82.57],[x,s])
   else for(const cross of [...q.passenger.crossings,aft])
    if(Math.abs(Math.abs(t-cross)-.5)<.001)add([x,cross],[x,s])
  }
 }
 return paths
}
