import {writeFileSync} from 'node:fs'
import {clear,nav,p,q} from './walk.js'

// Same horizontal scale throughout. Gaps between panels separate overlapping levels.
export function drawRoutes(traces){
 const panels=[
   ['WL','Forecastle and forward well',-38.1,15.24],
   ['BHJK','B Deck · private walks and second-class stair turns',15.24,183.3],
   ['A','A Deck · promenade',19,187.16],
   ['T','Boat Deck · bridge and officers’ walk',19.8,169.6],
   ['FRSQ','Officers’ roof, raised roofs and compass platform',23,165],
   ['UVdj','D Deck · promenades and stair halls',-7,210],
   ['ENekzw','E Deck · working passage, starboard alley and connections',-7,210],
   ['fhlm','F Deck · third-class dining landings and end stairs',-7,210],
   ['gin','G Deck · lower landings',-7,210],
   ['12345678opqr','Intermediate turns · Grand and second class',48,188],
   ['CPDMI','C Deck, after well, poop and docking bridge',48,231],
 ]
 const legend=1818+(panels.length-8)*207, rows=Math.ceil((nav.stairs.length+6)/4)
 const footer=legend+52+26*rows
 const svg=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1700 ${footer+90}" width="1700" height="${footer+90}">
 <style>text{font-family:system-ui,sans-serif;fill:#16334b} .h{font-size:20px;font-weight:600} .b{font-size:15px} .n{font-size:12px;fill:white;font-weight:700;text-anchor:middle}</style>
 <rect width="100%" height="100%" fill="#f7f5ee"/>
 <text x="54" y="55" font-size="31" font-weight="700">Titanic   /   Exterior access study 16</text>
 <text class="b" x="55" y="86">Bow to left   ·   Port above   ·   Stations in metres aft of forecastle break   ·   0.5 m grid samples   ·   Inspection access includes crew routes</text>
 <text class="b" x="55" y="114">Pale blue  Open in movement model      Green  Round trips including bow to stern      Orange  Flights and ladders      Violet  E Deck thresholds      Blank  Outside walk area or obstructed</text>`]
 const X=s=>Math.round((s+38.1)*5.68+65)
 const stairs=nav.stairs.map(([name,l,h,c,u,v,w,axis])=>[name,l,h,axis?c:(u+v)/2,axis?(u+v)/2:c])
 for(const side of [-1,1]){
   stairs.push(['Forecastle steps','W','W',p.stair_run/2,side*p.stair_offset])
   stairs.push(['Officers’ ladder','T','F',q.roofLadder[1],side*q.roofLadder[0]])
   stairs.push(['Vertical ladder','A','T',q.ladder[1],side*q.ladder[0]])
 }
 for(let i=0;i<panels.length;i++){
   const [levels,title,a,b]=panels[i],y=242+207*i+(i?20:0),Y=x=>Math.round(y+x*5.68)
   svg.push(`<text class="h" x="55" y="${y-93}">${title}</text>`)
   for(let s=-30;s<=230;s+=10){
     svg.push(`<path stroke="#e2dfd3" d="M${X(s)} ${y-82}v164"/>`)
     if(!i)svg.push(`<text class="b" x="${X(s)-10}" y="${y+98}">${s}</text>`)
   }
   let cells=''
   for(let x=-14;x<=14;x+=.5){
     let start
     for(let s=a;s<=b+1;s+=.5){
       if(s<=b&&[...levels].some(l=>clear(x,-s,l))){start??=s;continue}
       if(start!==undefined){cells+='M'+X(start)+' '+Y(x)+'H'+X(s);start=undefined}
     }
   }
   svg.push(`<path fill="none" stroke="#b9d4df" stroke-width="3.2" d="${cells}"/>`)
   for(const path of traces){
     let points='',last=''
     for(const [x,s,l] of path){
       if(typeof l!=='string'||!levels.includes(l)){last='';continue}
       const pt=X(s)+' '+Y(x)
       if(pt!==last)points+=(last?'L':'M')+pt
       last=pt
     }
     if(points)svg.push(`<path fill="none" stroke="#00765b" stroke-width="2.8" d="${points}"/>`)
   }
   const markers=[]
   if(levels.includes('E'))for(const [,x,u,v] of nav.portals){
     const cx=X((u+v)/2),cy=Y(x)
     markers.push([cx,cy])
     svg.push(`<path fill="#743998" stroke="white" d="M${cx} ${cy-6}l6 6 -6 6 -6 -6Z"/>`)
   }
   stairs.forEach(([,l,h,s,x],k)=>{
     if(!levels.includes(l)&&!levels.includes(h))return
     let cx=X(s),cy=Y(x)
     while(markers.some(([u,v])=>Math.hypot(u-cx,v-cy)<22))cx+=22
     markers.push([cx,cy])
     svg.push(`<path stroke="#ad4b14" d="M${X(s)} ${Y(x)}H${cx}"/><circle cx="${cx}" cy="${cy}" r="10.5" fill="#ad4b14"/><text class="n" x="${cx}" y="${cy+4}">${k+1}</text>`)
   })
 }
 svg.push(`<text class="h" x="55" y="${legend}">Connections   /   S starboard, P port, CL centreline</text>`)
 stairs.forEach(([name,l,h,s,x],i)=>{
   const side=Math.abs(x)<.01?'CL':x>0?'S':'P'
   svg.push(`<text class="b" x="${55+410*Math.floor(i/rows)}" y="${legend+35+26*(i%rows)}">${i+1}   ${name} · ${side} · ${s.toFixed(1)} m · ${l}–${h}</text>`)
 })
 svg.push(`<text class="b" x="55" y="${footer}">T Boat   ·   W fore decks   ·   C main C / well   ·   P poop   ·   D docking bridge   ·   F/R/S roofs   ·   Q compass   ·   I/M/H/J/K turns · L forward C · U/V/d/j D Deck · E/N/e/k/z/w E Deck</text>`,
 `<text class="b" x="55" y="${footer+28}">f/h/l/m F Deck · g/i/n G Deck · 1–7 and o–r half landings. Overlapping paths share panels. Follow the numbered connections to change levels. The map includes crew routes and open gates for inspection.</text></svg>`)
 writeFileSync('docs/views/routes16.svg',svg.join('\n'))
}
