import {writeFileSync} from 'node:fs'
import {nav,views,shortcuts,q} from './walk.js'
const svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1550 640"><title>Second-class dining, reading and smoking rooms</title><style>text{font:17px system-ui;fill:#1b3545}.h{font:600 25px system-ui}.pin{font:bold 13px system-ui;fill:white;text-anchor:middle}</style><rect width="1550" height="640" fill="#faf9f4"/>']
const {library,smoke,saloon}=q.secondClass
function label(x,y,value,cls=''){svg.push(`<text x="${x}" y="${y}" class="${cls}">${value}</text>`)}
label(36,46,'Second class    /    The routes around the library','h')
label(36,79,'Forward ←      •      Port at top      •      Circles mark estimated door centres      •      Numbered pins open in Viewpoints as P1–P6')
for(const [i,[level,name,[fore,aft,w]]] of [['B','B    Smoking room',smoke],['C','C    Library',library],['j','D    Dining saloon',saloon]].entries()){
 const X=s=>Math.round(36+507*i+13*(s-151)),Y=x=>Math.round(340+13*x)
 label(X(151),134,name,'h')
 const rect=(a,b,l,r,fill)=>svg.push(`<rect x="${X(a)}" y="${Y(l)}" width="${Math.max(.9,13*(b-a))}" height="${Math.max(.9,13*(r-l))}" fill="${fill}"/>`)
 for(const [L,a,b,l,r] of nav.areas)if(L===level&&b>151&&a<188)rect(Math.max(a,151),Math.min(b,188),l,r,'#dfeae9')
 rect(fore,aft,-w,w,'#eee2cc')
 for(const [L,a,b,l,r] of nav.obstacles)if(L===level&&b>151&&a<188)rect(Math.max(a,151),Math.min(b,188),l,r,b-a>.6&&r-l>.6?'#b4a98e':'#3e5563')
 for(const [name,lo,hi,x,a,b,width] of nav.stairs){
   if(![lo,hi].includes(level)||Math.min(a,b)<151||Math.max(a,b)>188)continue
   for(let k=0;k<9;k++){
     const s=a+(b-a)*k/9
     rect(s,s+.075,x-width/2,x+width/2,'#23716e')
   }
 }
 for(const [L,s,x] of nav.secondRooms)if(L===level)svg.push(`<circle cx="${X(s)}" cy="${Y(x)}" r="6" stroke="#a45518" stroke-width="3" fill="#fffdf8"/>`)
 for(let n=1;n<=6;n++){
   const [,x,y,,,l]=views[shortcuts.indexOf('P'+n)]
   if(l!==level)continue
   svg.push(`<circle cx="${X(-y)}" cy="${Y(x)}" r="11" fill="#1b4457"/>`)
   label(X(-y),Y(x)+4,n,'pin')
 }
 for(let s=155;s<188;s+=5)label(X(s)-14,554,s)
}
label(36,604,'Stations in metres aft of the forecastle break. Schematic walking geometry. The after stair and the lift stair are separate.')
writeFileSync('docs/plan-23.svg',svg.join('\n')+'</svg>')
