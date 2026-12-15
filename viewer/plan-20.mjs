import {writeFileSync} from 'node:fs'
import {nav,views,shortcuts} from './walk.js'
// Two overlapping panels. Port is up and ship stations increase to the right.
const svg=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 1260">
<title>A Deck public rooms and tested walks</title>
<style>text{font-family:system-ui,sans-serif;fill:#143147;font-size:18px}.tag{font-weight:bold;fill:white;text-anchor:middle;font-size:14px}.title{font-weight:700;font-size:33px}.small{font-size:15px}</style>
<rect width="1440" height="1260" fill="#fcfaf4"/>
<text x="60" y="54" class="title">A Deck   /   First-class public rooms</text>
<text x="60" y="90">Bow to left · Port above · Metres aft of forecastle break · Viewer geometry and collision limits</text>`]
for(const [first,y,title] of [[45,385,'Forward Grand     /     Starboard gallery     /     Reading and writing room     /     Lounge'],
                              [98,935,'Port gallery     /     After Grand     /     Smoking room     /     Verandahs']]){
 svg.push(`<text x="60" y="${y-231}" font-weight="600">${title}</text>
 <clipPath id="panel${first}"><rect x="60" y="${y-210}" width="1320" height="420"/></clipPath>
 <g clip-path="url(#panel${first})"><g transform="translate(${60-20*first} ${y}) scale(20)">
 <rect x="${first}" y="-10.5" width="66" height="21" fill="#ede9df"/>`)
 for(let s=first;s<=first+66;s++){
   svg.push(`<path d="M${s} -10.5v21" stroke="white" stroke-width="${s%5?.025:.08}"/>`)
 }
 for(const [level,a,b,l,r] of [...nav.obstacles,...nav.wells]){
   if(level!=='A'||a>first+66||b<first||l>10.5||r< -10.5)continue
   const seat=nav.salon.some(([,x,s])=>Math.abs((a+b)/2-s)+Math.abs((l+r)/2-x)<.001)
   svg.push(`<rect x="${a}" y="${l}" width="${b-a}" height="${r-l}" fill="${seat?'#bb9267':'#647684'}"/>`)
 }
 for(const points of ['56.63,3.91 56.63,4.12 93.85,4.12 93.85,-4.07 135.41,-4.07 135.41,-3.44',
   '82.35,4.12 82.35,-6 77.4,-6','93.85,4.12 108.32,4.12',
   '132,-4.07 132,-4.24 146.7,-4.24 146.7,-5.6 161,-5.6',
   '135.61,-4.07 135.61,4.24 146.7,4.24 146.7,-4.24','161,5.6 152.4,5.6']){
   svg.push(`<polyline points="${points}" stroke="#00837c" stroke-width=".23" fill="none" stroke-linejoin="round"/>`)
 }
 svg.push('</g>')
 for(let i=1;i<=10;i++){
   const [,x,s]=views[shortcuts.indexOf('A'+i)]
   svg.push(`<g transform="translate(${60-20*(first+s)} ${y+20*x})"><circle r="16" fill="#153650" stroke="white" stroke-width="2"/><text y="5" class="tag">A${i}</text></g>`)
 }
 svg.push('</g>')
 for(let s=Math.ceil(first/5)*5;s<=first+66;s+=5)svg.push(`<text class="small" text-anchor="middle" x="${60+20*(s-first)}" y="${y+233}">${s}</text>`)
}
svg.push(`<text x="60" y="1228">Teal lines mark walking routes · Blue circles are viewer starts · Ochre marks furniture and columns · Grey marks other obstructions</text></svg>`)
writeFileSync('docs/views/review20/plan.svg',svg.join('\n'))
