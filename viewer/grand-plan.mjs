// Show the actual navigation outline against the same rise pattern as grand.py.
import {writeFileSync} from 'node:fs'
import {nav,q} from './walk.js'
const sheet=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 750" width="1160" height="750">
<style>text{font-family:system-ui,sans-serif;fill:#16334b;font-size:17px}.title{font-size:30px;font-weight:600}.label{font-size:21px;font-weight:600}.note{font-size:15px}</style>
<rect width="1160" height="750" fill="#f8f6ee"/>
<text class="title" x="44" y="51">Grand Staircases   /   Upper openings</text>
<text x="44" y="86">Titanic   ·   Study 14   ·   Bow to the right, as in Exhibit 14   ·   Model dimensions in metres</text>`]
for(const [key,[a,run,w,len,r]] of Object.entries(q.grand)){
 const fore=key==='forward',level=fore?'T':'A'
 const [,,end,,,arc]=nav.wells.find(row=>row[0]===level&&row[1]===a)
 const {bow,flare,apron}=q.grandCurves[key]
 const m=a+len,b=m+run,cx=fore?293:863,cy=375
 const P=(x,s)=>[cx+65*((a+end)/2-s),cy+65*x].map(n=>n.toFixed(2)).join(',')
 function stroke(pts,color='#9f542c',size=1.6,fill='none'){
   sheet.push(`<path d="M${pts.join(' L')}" fill="${fill}" stroke="${color}" stroke-width="${size}" stroke-linejoin="round"/>`)
 }
 const title=fore?'Forward · Boat Deck over A':'After · A Deck over B'
 sheet.push(`<text class="label" text-anchor="middle" x="${cx}" y="143">${title}</text>`)
 const edge=[P(-w,a),...arc.slice().reverse().map(([x,s])=>P(-x,s)),...arc.map(([x,s])=>P(x,s)),P(w,a),P(-w,a)]
 stroke(edge,'#155562',4,'#e2edea')
 stroke([P(-w,b),P(w,b)],'#a4bab7')
 const steps=nav.stairs.filter(st=>st[0]==='Grand '+key)
 const [,lo,hi]=steps.at(-1)
 const n=Math.ceil((q.levels[hi]-q.levels[lo])/q.maxRiser)
 const fan=(t,f)=>P(f*(r+flare*(1-t)**1.55),b-run*t+bow*(1-t)*(1-f*f))
 for(let i=0;i<=n;i++)stroke(Array.from({length:25},(_,k)=>fan(i/n,k/12-1)))
 if(fore)stroke([fan(0,0),fan(1,0)],'#874123',3)
 for(const side of [-1,1]){
   stroke(Array.from({length:n+1},(_,k)=>fan(k/n,side)),'#874123',3)
   const count=Math.ceil((q.levels[level]-q.levels[hi])/q.maxRiser)
   for(let j=0;j<=count;j++){
     const x=side*(r+(w-r)*j/count)
     stroke([P(x,m),P(x,a)])
   }
 }
 sheet.push(`<text x="${cx}" y="620" text-anchor="middle">Aft sweep ${apron.toFixed(2)} m  ·  Widening per side ${flare.toFixed(2)} m</text>`)
}
sheet.push(`<path d="M44 662H174M44 655V669M109 655V669M174 655V669" stroke="#16334b" stroke-width="2"/>
<text x="192" y="668">2 m</text><text x="335" y="668" style="fill:#155562">Blue outline · opening</text>
<text x="603" y="668" style="fill:#874123">Brown · stairs below</text>
<text class="note" x="44" y="716">The deck plans establish the different profiles. Sweep, flare and step counts are fitted estimates. Both diagrams use the same scale.</text></svg>`)
writeFileSync('docs/views/grand14.svg',sheet.join('\n'))
