import {writeFileSync} from 'node:fs'
import {nav,q} from './walk.js'
const [start,entry,end,screen,width]=q.passenger.restaurant
const [divide,limit,t,back,cross,ret,serve]=q.passenger.serviceB
const X=s=>50+(s-129)*23,Y=x=>396+x*23
const doc=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1350 810"><title>B Deck dining and service circulation</title><style>text{font:17px system-ui;fill:#1b3746} .title{font-size:25px;font-weight:bold} .small{font-size:14px}</style><rect width="1350" height="810" fill="#faf9f4"/>']
function line(x,y,text,cls=''){doc.push(`<text x="${x}" y="${y}" class="${cls}">${text}</text>`)}
for(const staff of [false,true]){
 const ink=staff?'#ad4f14':'#006d72'
 doc.push(`<g transform="translate(${staff?667:0},0)">`)
 line(50,40,staff?'02    Kitchen and pantry':'01    After Grand to the café','title')
 line(50,68,'← Forward'); line(315,68,'Port'); line(580,68,'Aft →')
 function box(a,b,l,r,color){doc.push(`<rect x="${X(a)}" y="${Y(l)}" width="${23*(b-a)}" height="${23*(r-l)}" fill="${color}"/>`)}
 box(129,start,-7.35,7.35,'#e4eae8')
 box(start,entry,-width,divide,'#f4dcc9')
 box(start,entry,divide,limit,'#fce9d8')
 box(start,entry,limit,width,'#d9ebeb')
 box(entry,end,-width,screen,'#f0e6ce')
 box(entry,end,screen,width,'#d9ebeb')
 for(const [level,a,b,l,r] of nav.obstacles){
  if(level!=='B'||a<129||b>end+.1||l< -13.5||r>13.5)continue
  box(a,b,l,r,b-a<.2||r-l<.2?'#475967':'#b8aa95')
 }
 function path(pts){doc.push(`<polyline points="${pts.map(([s,x])=>X(s)+','+Y(x)).join(' ')}" stroke="${ink}" stroke-width="5" fill="none" stroke-linejoin="round"/>`)}
 if(staff)path([[153,ret],[cross,ret],[cross,serve],[153,serve],[153,5.7]])
 else path([[135.41,0],[135.41,5.7],[149,5.7],[149,11],[141,11],[141,5.7]])
 for(const [l,s,x,,name] of staff?nav.restaurantService:nav.passenger){
  if(l==='B'&&s>=start&&s<end)doc.push(`<circle cx="${X(s)}" cy="${Y(x)}" r="6" fill="${ink}" stroke="white"><title>${name}</title></circle>`)
 }
 line(53,166,'Kitchen →')
 line(53,188,'Pantry below ↓','small')
 line(53,589,'Reception →')
 line(53,632,'Café Parisien →')
 line(53,386,'After Grand')
 line(50,710,'Dining room     ·     Stations 143.0–154.6 m aft of the forecastle break','small')
 line(50,735,'Starboard     ·     Circles mark estimated thresholds     ·     23 units per metre','small')
 line(50,767,staff?'Test loop only. Direction of service and return is uncertain.':'Both entries open to reception. The sliding connection is inferred.','small')
 doc.push('</g>')
}
writeFileSync('docs/plan-22.svg',doc.join('\n')+'</svg>')
