// Endpoints are tested meeting points. Never insert these illustrative
// sections into the survey graph as continuous ship geometry.
export function sections(nav){
 const rows=[]
 function add(id,label,x,s,k,u,t,h,stair=false){
   rows.push({id,label,base:{x,y:-s,level:k},top:{x:u,y:-t,level:h},stair})
 }
 for(const [n,x,s,t] of nav.ladders51){
   const end=s+Math.sign(t-s)*1.94
   if(x<0){
     const [u,v]=[null,[-8.9,113],[-11.1,108],[-11.1,77],[-11.1,72.3],[-3.5,42.7],[-3.6,37]][n]
     add('FIDLEY'+n,'No. '+n+' boiler casing',x,end,'Bunker',u,v,'T')
   }else add('WORK'+n,'No. '+n+' to working passage',x,end,'Bunker',-5.78,s,'E')
 }
 add('GRATING','Reciprocating engine gratings',.45,138.83,'ER',-8.9,135,'T')
 add('TURBINEEXIT','Turbine room gratings',-4.08,153,'ER',-8.9,153,'T')
 add('DYNAMOEXIT','Electrical generating room',1.25,160.12,'ER',-5.78,160.12,'E')
 add('SHAFTEXIT','Shaft tunnel',2.2987,186.5,'ER',-3.70,186.5,'E')
 // Wilding 19925 distinguishes the after tunnel from the E escape.
 // These are inspection points, not a surveyed trunk or hatch.
 add('TAILEXIT','After tunnel',1.18,199.6,'ER',1.8,215.4,'C')
 add('PIPEEXIT','Forward pipe tunnel',0,14.32,'Pipe',-5.78,14.32,'E')
 add('ENGINEEREXIT','Engineers’ casing route',-8.54,139.52,'E',-8.9,139.52,'T')
 add('ESCAPESTAIR','Stair forward of engine casing',-5.78,119.1,'E',-8.9,119.1,'T',true)
 return rows
}
export function cutawayTitle({up,row,to}){
 if(up)return 'Cutaway · '+({T:'to Boat Deck',E:'to E Deck',C:'to steering gear · C'})[to.level]
 return 'Cutaway · return to '+(row.id.startsWith('WORK')?'boiler '+row.id.slice(4):row.label)
}
export function sectionAt(rows,pos){
 for(const row of rows)for(const end of [row.base,row.top]){
   if(end.level===pos.level&&Math.hypot(pos.x-end.x,pos.y-end.y)<(end.level==='Bunker'?.37:.54))
     return {row,up:end===row.base,to:end===row.base?row.top:row.base}
 }
}
// Local section coordinates. Alternate the openings to leave a solid
// grating at the foot of each succeeding flight.
export function cutaway({row,up,to},floor){
 const {base,top,stair}=row
 const height=p=>floor(p.x,p.y,p.level)
 const rise=height(top)-height(base)
 const count=Math.max(1,Math.round(rise/2.85)),step=rise/count
 const flights=[],points=[],run=stair?2.68:0
 for(let i=0;i<count;i++){
   const sign=i%2?-1:1,x=sign*.59,y=i*step,z=sign*run/2
   flights.push({x,y,z,step})
   points.push([x,y,z],[x,y+step,-z])
 }
 const lengths=points.map((p,i)=>i?Math.hypot(...p.map((v,j)=>v-points[i-1][j])):0)
 const length=lengths.reduce((a,b)=>a+b)
 function at(t){
   let d=(up?t:1-t)*length
   for(let i=1;i<points.length;i++){
     if(d<=lengths[i])return points[i-1].map((a,j)=>a+(points[i][j]-a)*d/lengths[i])
     d-=lengths[i]
   }
   return points.at(-1)
 }
 return {section:row,flights,length,up,to,at,t:0,rise}
}

// From an E Deck landing, follow Scotland Road around the engine casing.
// The port passage jogs outboard between stations 123.8 and 148.1.
// Follow the outboard side of each service opening from the current
// landing. WORK5 already emerges on the aft side of the linen stair.
export function serviceTurns(s){
 const turns=[]
 for(const [a,b,x] of [[38.3,42.5,-6.40],[69.7,73.55,-6.54]]){
   if(s<=a)turns.push([-5.78,a,'E'],[x,a,'E'],[x,b,'E'],[-5.78,b,'E'])
 }
 return turns
}
// Temporary return aft of No. 6 reconnects the O lane to the after stair.
export const port543=[[-5.78,163.32,'E'],[-3.70,163.32,'E'],[-3.70,188.28,'E'],[-3.36,188.28,'E'],[-3.36,199.39,'E'],[-5.78,199.39,'E']]
export function workingPassage(landing){
 const s=-landing.y
 const path=[[landing.x,s,'E'],...serviceTurns(s)]
 if(s>199.39)path.push(...[...port543].reverse())
 else if(s>188.28)path.push(...port543.slice(0,4).reverse())
 else if(s>163.32)path.push(port543[1],port543[0])
 if(s>148.1)path.push([-5.78,148.1,'E'],[-8.54,148.1,'E'],[-8.54,123.8,'E'],[-5.78,123.8,'E'])
 path.push([-5.78,119.1,'E'])
 return path
}
