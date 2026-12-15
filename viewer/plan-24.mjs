import {writeFileSync} from 'node:fs'
import {nav,views,shortcuts,q} from './walk.js'
const svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1320 752"><title>D Deck service routes, looking down, forward left</title><style>text{font:17px system-ui;fill:#183d45}.h{font:600 27px system-ui}.pin{font:bold 14px system-ui;fill:white;text-anchor:middle}.room{font:bold 15px system-ui;text-anchor:middle}</style><rect width="1320" height="752" fill="#faf8f1"/>']
const X=s=>+(46+23*(s-104)).toFixed(2),Y=x=>+(391+23*x).toFixed(2)
const text=(x,y,str,cls='')=>svg.push(`<text x="${x}" y="${y}" class="${cls}">${str}</text>`)
const rect=(a,b,l,r,fill)=>svg.push(`<rect x="${X(a)}" y="${Y(l)}" width="${X(b)-X(a)}" height="${Y(r)-Y(l)}" fill="${fill}"/>`)
text(46,45,'D Deck    /    Dining saloons and service routes','h')
text(46,79,'Forward ←     ·     Port above     ·     Orange rings mark inferred thresholds     ·     K1–K9 are viewer starts')
for(const [L,a,b,l,r] of nav.areas)if(['d','j'].includes(L)&&b>104&&a<157)
 rect(Math.max(a,104),Math.min(b,157),l,r,L==='j'||b<108?'#ecdfca':'#dfeae6')
for(const [L,a,b,l,r] of nav.obstacles)if(['d','j'].includes(L)&&b>104&&a<157)
 rect(Math.max(a,104),Math.min(b,157),l,r,b-a>.3&&r-l>.3?'#b5a98e':'#344e55')
for(let i=0;i<16;i++)rect(q.stewards[3]-.46,q.stewards[3]+.46,-1.29+.162*i,-1.265+.162*i,'#216962')
const line=(points,color)=>svg.push(`<polyline points="${points.map(([s,x])=>X(s)+','+Y(x)).join(' ')}" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`)
const {port,starboard,turn,alley,wash,saloonDoor}=q.galley
for(const x of [port,starboard]){
 const y=Math.sign(x)*saloonDoor
 line([[104,y],[122.9,y],[122.9,x],[125.8,x],[125.8,0]],'#117464')
}
line([[125.8,0],[136.8,0],[136.8,alley],[turn,alley],[turn,-1.8],[156,-1.8]],'#117464')
line([[125.8,starboard],[wash,starboard],[wash,9.6]],'#4c70ab')
line([[116.8244,-1.92],[116.8244,-saloonDoor]],'#4c70ab')
for(const [,s,x] of [...nav.serviceD,...nav.secondRooms.filter(v=>v[4]==='Saloon service lobby')])
 svg.push(`<circle cx="${X(s)}" cy="${Y(x)}" r="6" stroke="#b75718" stroke-width="3" fill="white"/>`)
for(let n=1;n<=8;n++){
 const [,x,y]=views[shortcuts.indexOf('K'+n)]
 svg.push(`<circle cx="${X(-y)}" cy="${Y(x)}" r="15" fill="#143c45"/>`)
 text(X(-y),Y(x)+5,'K'+n,'pin')
}
const {s:center,x:axis,r}=nav.spiral
svg.push(`<circle cx="${X(center)}" cy="${Y(axis)}" r="${23*r}" fill="#b7dbd5" stroke="#117464"/>`)
for(let i=0;i<14;i++){
 const a=2*Math.PI*i/14
 svg.push(`<path d="M${X(center)} ${Y(axis)} l${20*Math.cos(a)} ${20*Math.sin(a)}" stroke="#117464" fill="none"/>`)
}
text(X(142),Y(-2.1),'Up to K9','room')
for(const [s,x,name] of [[114,-9.35,'First-class pantry'],[131,-9.35,'Galley'],[143,-9.35,'Port passage'],[120.8,.1,'Casing'],[143,0,'Turbine hatch'],[143,1,'and dynamos'],[132.5,12.3,'Scullery'],[148,5.7,'Hospital side · closed'],[150,-9.35,'Pantry return']])
 text(X(s),Y(x),name,'room')
text(46,729,'Green    Saloon to saloon via service areas      /      Blue    Crew stair and wash-up branches      /      Blank areas are outside this walk.')
svg.push('</svg>')
writeFileSync('docs/plan-24.svg',svg.join('\n')+'\n')
