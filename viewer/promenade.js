import {p,walk,ladder,travelSpeed,wellAxis} from './walk.js'

// Points in metres [starboard, station aft, arrival level]. Retain separate
// ladders and stairs so a vertical move is never drawn across open air.
export function bow(side){
 const x=side*10.18,w=side*p.stair_offset
 return [[side*11.9,24.55,'A'],[x,24.55,'A'],[x,16.35,'B'],[wellAxis,16.35,'B'],
   [wellAxis,6.3,'W'],[w,6.3,'W'],[w,-3,'W'],[side*10.42,-3,'W'],[side*10.42,-5,'W'],
   [side*8.9,-6.45,'W'],[side*5.25,-13,'W'],[side*5.25,-16.565,'W'],[side*.50,-16.565,'W'],[side*.50,-19,'W'],[0,-19,'W'],
   [-.47,-19,'W'],[-.47,-23.65,'W'],[-.56,-26,'W'],[-.56,-29,'W'],[-.65,-30.85,'W']]
}
export function midships(side){
 return [[side*11.9,109.7,'A'],[side*6.12,109.7,'A'],[side*6.12,106.45,'T'],
   [side*11.1,106.45,'T'],[side*11.1,112,'T'],[side*8.9,112,'T'],[side*8.9,162.6,'T']]
}
export function ladderFoot(side){
 return [[side*11.9,165.08,'A'],[side*8.57,165.08,'A'],[side*8.57,170.26,'A'],[side*9.35,170.26,'A']]
}
export function ladderHead(side){
 return [[side*9.35,169,'T'],[side*8.42,169,'T'],[side*8.42,162.6,'T'],[side*8.9,162.6,'T']]
}
export function second(side){
 return [[side*8.9,162.6,'T'],[-1.85,162.6,'T'],[-1.85,158.7,'K'],[1.85,158.7,'K'],
   [1.85,162.6,'J'],[-1.85,162.6,'J'],[-1.85,158.7,'H'],[1.85,158.7,'H'],
   [1.85,162.6,'B'],[side*10.8,162.6,'B'],[side*10.8,191,'C']]
}
export function stern(side){
 return [[side*6.85,191,'C'],[side*6.85,199.55,'P'],[side*2,199.55,'P'],[side*2,203,'P'],
   [side*1.25,203,'P'],[side*1.25,215,'P'],[side*1.05,215,'P'],[side*1.05,229,'P']]
}
export function promenade(side,station,route){
 const start=[side*11.9,station,'A']
 if(route==='bow')return [start,...bow(side)]
 const approach=route==='crew'?[...ladderFoot(side),...ladderHead(side)]:midships(side)
 return [start,...approach,...second(side).slice(1),...stern(side)]
}

// Keep the normal collision system active. A blocked route stops in place.
export function stepRoute(pos,points,dt,speed,doors){
 const [x,s,level]=points[0],dx=x-pos.x,dy=-s-pos.y
 const distance=Math.hypot(dx,dy)
 if(distance<.0001){
   if(level!==pos.level)return {blocked:true}
   points.shift()
   return {done:!points.length}
 }
 const to=ladder(pos)
 if(to&&level===to.level&&Math.hypot(to.x-x,to.y+s)<.001)return {to}
 const angle=Math.atan2(dx,dy)
 if(doors&&!doors.prepare(pos,dx,dy))return {angle,waiting:true}
 const limit=Math.min(dt,distance/travelSpeed(speed))
 const transition=walk(pos,1,0,angle,limit,speed)
 // Aft movement catches the ladder slightly before its nominal head.
 if(transition&&points[1]?.[2]===transition.level&&
   Math.hypot(points[1][0]-transition.x,points[1][1]+transition.y)<.001){
   points.shift()
   return {to:transition}
 }
 if(transition||Math.hypot(x-pos.x,s+pos.y)>distance-limit*travelSpeed(speed)+.0001)return {blocked:true}
 return {angle}
}

// Use a fixed departure only when the visitor is away from the side walk.
export function departure(pos,route){
 const station=-pos.y,offset=Math.abs(pos.x)
 // The B and C promenades have independent exits to the after well.
 // For the bow, return through the second-class stair and cross via Boat.
 const b=pos.level==='B'&&station>=162.6&&station<=182.5&&Math.abs(offset-10.8)<.55
 const c=pos.level==='C'&&station>=162.6&&station<=182.5&&Math.abs(offset-11.95)<.55
 if(b||c){
   const sign=Math.sign(pos.x),lane=sign*(b?10.8:11.95)
   const path=[[pos.x,station,pos.level],[lane,station,pos.level]]
   if(route==='stern')path.push([lane,191,'C'],...stern(sign))
   else{
     if(c)path.push([lane,162.6,'C'],[1.85,162.6,'C'],[1.85,158.7,'M'],[-1.85,158.7,'M'],[-1.85,162.6,'B'])
     else path.push([lane,162.6,'B'])
     path.push(...second(sign).slice(0,-2).reverse(),...midships(sign).reverse().slice(1),...bow(sign))
   }
   return {here:true,path}
 }
 const here=pos.level==='A'&&offset>=11.25&&offset<=12.6&&station>=24.55&&station<=167.8
 const side=here?Math.sign(pos.x):1
 const start=here?station:{bow:36,stern:118,crew:158}[route]
 const path=promenade(side,start,route)
 if(here)path.unshift([pos.x,station,'A'])
 return {here,path}
}

export function instruction([x,s,k]){
 if(k==='E')return x< -7?'Around the engine casing':'Scotland Road'
 if(k==='W')return s<-19?'Stem':s<-3?'Around the breakwater':s<0?'Forecastle stairs':'Forward well'
 if(k==='P')return s<200?'Poop deck stairs':'Stern'
 if(k==='C')return s>183?'After well':'Covered promenade'
 if(k==='B')return s<25?'Forward B Deck':'B Deck promenade'
 if(k==='A')return s>169?'Crew ladder':s>164?'Aft passage':s<26?'Forward landing':s===109.7?'Midships stairs':'A Deck promenade'
 if(k==='T')return s===169?'Crew ladder':s<110?'Midships stairs':s<160?'Boat Deck':'Second-class entrance'
 return 'Around the lift'
}
