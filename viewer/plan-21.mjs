import {writeFileSync} from 'node:fs'
import {q,nav} from './walk.js'

const {afterHall:[hall,fore],ventEnd,hearth,smokeDoor:door}=q.publicA
const [drum,end,cafe]=q.court
const [bar,pantry]=q.smokeBar.service
const scale=34,X=s=>64+(s-128)*scale,Y=x=>598+x*scale
const svg=[`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 1120">
<title>A Deck smoking room and verandahs, December 2026 study</title>
<style>text{font:18px system-ui,sans-serif;fill:#19344a}.title{font-size:37px;font-weight:650}.note{font-size:16px}.label{font-size:17px;text-anchor:middle;font-weight:600}.white{fill:white}.red{fill:#ac482c}</style>
<rect width="1500" height="1120" fill="#faf9f5"/>
<text x="64" y="60" class="title">A Deck   /   Where the missing five metres went</text>
<text x="64" y="99">Forward to left   ·   Port above   ·   Station in metres aft of the forecastle break   ·   Model geometry</text>
<defs><clipPath id="bounds"><rect x="64" y="152" width="1360" height="891"/></clipPath></defs>
<g clip-path="url(#bounds)"><rect x="64" y="152" width="1360" height="891" fill="#eeece4"/>`]
function rect(a,b,l,r,color){
 svg.push(`<rect x="${X(a)}" y="${Y(l)}" width="${scale*(b-a)}" height="${scale*(r-l)}" fill="${color}"/>`)
}
function label(s,x,text,cls=''){
 svg.push(`<text x="${X(s)}" y="${Y(x)+6}" class="label ${cls}">${text}</text>`)
}
function path(points,color,width=6,dash=''){
 svg.push(`<polyline points="${points.map(([s,x])=>X(s)+','+Y(x)).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-dasharray="${dash}"/>`)
}
rect(fore,drum,-7.95,7.95,'#fffdf8')
rect(151,drum,-7.95,7.95,'#fce6c8')
rect(hearth,157.8,-3.15,3.15,'#f0dcb6')
for(const hand of [-1,1])rect(drum,end,...[hand*3.15,hand*9.75].sort((a,b)=>a-b),'#e5f2eb')
for(let s=128;s<=168;s++)path([[s,-14],[s,14]],'#ffffff',s%5?1:3)
for(const [level,a,b,l,r] of [...nav.obstacles,...nav.wells]){
 if(level!=='A'||b<128||a>168)continue
 const seat=nav.salon.some(([,x,s])=>Math.abs((a+b)/2-s)+Math.abs((l+r)/2-x)<.001)
 rect(a,b,l,r,seat||b-a<.8&&r-l<.8?'#bc9664':'#607486')
}
const teal='#00746b',amber='#b15b00'
path([[128,-4.07],[132,-4.07],[132,-door],[150.62,-door],[150.62,-cafe],[165.08,-cafe],[165.08,-11.9],[128,-11.9]],teal)
path([[135.61,-door],[135.61,door],[150.62,door],[150.62,-door]],teal)
path([[128,11.9],[165.08,11.9],[165.08,cafe],[drum+1.36,cafe]],teal)
path([[150.62,-door],[bar,-door],[bar,-2.58],[pantry,-2.58],[pantry,1.87],[155.37,1.87]],amber,5)
path([[pantry,-2.58],[pantry,-3.8],[pantry+.26,-3.8],[pantry+.26,-cafe]],amber,5)
path([[151,-11.3],[151,11.3]],'#ac482c',3,'10 6')
label(151,-12.54,'Former division · 151.00','red')
label(132.39,0,'After Grand','white')
label((fore+ventEnd)/2,0,'Fourth funnel casing','white')
label(148.38,-2.65,'Smoking room')
label(156.24,-1.09,'Bar')
label(156.17,1.29,'Pantry')
label(161.2,0,'Stair bypass','white')
label(160.44,-10.78,'Port verandah')
label(160.44,10.78,'Starboard verandah')
label(156.69,-7.20,'Revolving door')
label(152.95,.01,'Hearth')
label(154.05,10.94,'5.30 m recovered','red')
svg.push('</g>')
for(const [s,title] of [[fore,'136.20 · Entrance'],[drum,'156.30 · Drum'],[end,'164.60 · Café exits']]){
 label(s,-13.66,title)
 path([[s,-13.12],[s,-9.79]],'#19344a',2)
}
svg.push('<text x="64" y="1087">Teal marks passenger walks. Ochre marks service access. Grey includes stair openings, walls and conservative bay limits.</text></svg>')
writeFileSync('docs/views/review21/plan.svg',svg.join('\n'))
