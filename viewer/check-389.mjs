// Study 389. D Deck third-class comparison. No trial changes the ship.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {cast,hull} from './check-335.mjs'
import {nav,q,floor} from './walk.js'

const round=n=>n.toFixed(3)
function edge(k,s,h){
 let x=k*4.40
 for(let i=0;i<8;i++){
   const y=floor(x,-s,'V')+h
   const hit=cast(new Vector3(0,y,s),new Vector3(k*16,y,s)).find(hull)
   assert(hit,'Missing shell at '+[k,s,h])
   if(Math.abs(x-hit.p.x)<1e-4)return Math.abs(hit.p.x)
   x=hit.p.x
 }
 assert.fail('Unstable section at '+[k,s,h])
}
// Local columns on the 13,000 px comparative D sheet, 450,310 crop.
const [A,B]=[Math.min(...nav.rooms374.map(r=>r[1])),Math.max(...nav.rooms374.map(r=>r[2]))]
const [C,D]=[Math.min(...nav.rooms370.map(r=>r[1])),Math.max(...nav.rooms370.map(r=>r[2]))]
assert.deepEqual([A,B,C,D],[212.1,215.75,217,220])
assert(Math.abs(q.levels.C-q.levels.V-9.5*.3048)<1e-5)
// Take both sides to the shell, even beyond the model's present floor.
// Midpoint strip integration at 25 mm. No deduction for wall thickness.
const cache=new Map()
function widths(s,h){
 const id=[s.toFixed(5),h].join(':')
 if(!cache.has(id))cache.set(id,[-1,1].map(k=>edge(k,s,h)))
 return cache.get(id)
}
function area(a,b,half,h=0,step=.025){
 if(a===b)return 0
 const n=Math.round((b-a)/step)
 let sq=0
 for(let i=0;i<n;i++)for(const x of widths(a+(b-a)*(i+.5)/n,h)){
   assert(x>half)
   sq+=x-half
 }
 return sq*(b-a)/n
}
const sets=[[-.115,.025],[0,.025],[0,.05],[.33,.025]].map(([h,step])=>{
 const inner=area(A,B,1.78,h,step),aft=area(C,D,1.08,h,step)
 return [inner,aft,inner+aft]
})
const unit=15*.3048**2,deck=18*.3048**2
const measured=sets[1][2]
assert(Math.abs(sets[2][2]-measured)<.005)
assert(Math.floor(measured/unit)===42)
assert(sets[0][2]<measured&&sets[3][2]<50*unit)
const passage=72*92.5*.3048/(1594-259)
const shifted=area(A,B,passage)+area(C,D,.66)
const cross=area(B,C,1.78)
let forward=A
while(measured+area(forward,A,1.78)<50*unit)forward-=.025
console.log('389 both sides, m²',sets.map(r=>r.map(round)),'shifted',round(shifted),'cross',round(cross),'forward limit',round(forward))
assert(measured+cross<unit*50)
assert(forward<211.4&&forward>211.2)
assert(nav.obstacles.some(([k,a,b,l])=>k==='V'&&a<forward&&Math.abs(b-211.4)<1e-5&&l>1.78))
const partial=shifted+area(B,C-.7,passage)
let entry=A
while(partial+area(entry,A,passage)<50*unit)entry-=.025
console.log('389 optimistic 700 mm return',round(partial),'additional move to',round(entry))
const optimistic=partial+area(entry,A,passage)
assert(partial<50*unit&&optimistic>=50*unit)
const [, ,bathEnd]=nav.rooms378[0]
const [, ,turnEnd]=nav.obstacles.find(([k,a,b,l,r])=>k==='V'&&l===4.4&&r===5.78&&Math.abs(b-211.79)<1e-4)
assert.equal(bathEnd,211.4)
assert(entry>bathEnd&&entry-bathEnd-.08<.50)
assert(Math.abs(entry-.04-turnEnd-.145)<.001)
assert(Math.floor(shifted/unit)===45&&Math.floor(partial/unit)===49)
assert(measured>40*unit&&measured<44*unit)
assert(optimistic<50*deck)
console.log('389 gross',round(optimistic),'bath approach',round(entry-211.4-.08))

// Diagram uses the measured deck-plane sections. The light outline shows
// the entire potential footprint before partitions and side lining.
const ink='#183d48',water='#c9dedc',rust='#a44826',blue='#216374'
const X=s=>90+(s-211)*83,Y=x=>270+23*x
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="855" viewBox="0 0 1080 855" role="img" aria-labelledby="title">\n<title id="title">D Deck cabin volumes. Trial plan and historical area comparison</title>\n<rect width="1080" height="855" fill="#fbf8ef"/><g font-family="Arial,sans-serif" fill="'+ink+'">\n'
function label(x,y,text,size=17,color=ink,anchor='start'){
 svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'">'+text+'</text>\n'
}
function rect(x,y,w,h,c){
 svg+='<rect x="'+round(x)+'" y="'+round(y)+'" width="'+round(w)+'" height="'+round(h)+'" fill="'+c+'"/>\n'
}
label(38,40,'Section O · D Deck sleeping space',30)
label(38,68,'Bow to the left. Both sides measured to the model shell. Longitudinal scale exaggerated.',17)
function strip(a,b,k,edgeX,color){
 const path=[]
 const n=Math.round((b-a)/.025)
 for(let i=0;i<=n;i++){
   const s=a+(b-a)*i/n
   path.push(round(X(s))+','+round(Y(k*widths(s,0)[k<0?0:1])))
 }
 for(const s of [b,a])path.push(round(X(s))+','+round(Y(k*edgeX)))
 svg+='<polygon points="'+path.join(' ')+'" fill="'+color+'"/>\n'
}
for(const k of [-1,1]){
 strip(211,220,k,0,'#e5e6e1')
 strip(entry,C-.7,k,passage,'#da9766')
 strip(C,D,k,.66,'#da9766')
 strip(A,B,k,1.78,water)
 strip(C,D,k,1.08,water)
 rect(X(211),Y(k<0?-2.3:.50),X(211.4)-X(211),23*1.8,ink)
 rect(X(211.71),Y(k<0?-5.78:4.4),X(211.79)-X(211.71),23*1.38,ink)
 rect(X(213.925),Y(k<0?-4.4:1.78),1.5,23*2.62,blue)
 rect(X(A),Y(k<0?-4.4:4.4),X(B)-X(A),1.5,blue)
}
label(251,205,'Double',16,ink,'middle')
label(410,205,'Double',16,ink,'middle')
label(736,225,'Stern',16,ink)
label(267,276,'Centre enclosure and approaches',17)
label(736,322,'Stern',16,ink)
label(704,402,'Aft return',17,rust)
label(704,425,'700 mm trial',17,rust)
svg+='<path d="M700 398 L'+X(C-.35)+' 374 V317" stroke="'+rust+'" fill="none"/>\n'
for(const s of [211,212.1,213.925,215.75,217,220]){
 const x=X(s)
 rect(x,466,1,9,ink)
 label(x,496,s+' m',16,ink,'middle')
}
rect(38,513,22,16,ink)
label(70,527,'Bath and turn',16)
rect(222,513,22,16,water)
label(254,527,'Cabin bands to shell',16)
rect(485,513,22,16,'#da9766')
label(517,527,'Extra area in combined trial',16)
label(38,575,'Gross footprint at D floor height',24)
const tx=302,scale=8
for(const [i,[name,area]] of [['Current station bands',measured],['Narrower central limits',shifted],['Also reduce aft return',partial],['Also move front 125 mm',optimistic]].entries()){
 const y=619+44*i
 label(38,y,name,18)
 rect(tx,y-20,area*scale,27,i===0?blue:'#bb7649')
 label(885,y,area.toFixed(2)+' m²',18)
}
const goal=tx+50*unit*scale
svg+='<path d="M'+goal+' 589 V770" stroke="'+ink+'" stroke-dasharray="6 4" stroke-width="3"/>\n'
label(goal,575,'50 × 15 ft² = 69.68 m²',18,ink,'middle')
label(38,806,'The last trial leaves 495 mm by each bath and 145 mm at the outer return.',18,rust)
label(38,832,'These are measurements of possible floor area. No new rooms, exits or passenger numbers assigned.',16)
svg+='</g></svg>\n'
const file='docs/plan-389.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
