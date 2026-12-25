// Compare occupancy marks with exported pairs. The 1911 totals are a trial,
// never an input to the geometry. See docs/sprint371.md for plate coordinates.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {nav,clear,shortcuts,views} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

// Opening the room should frame the basin down the aisle at either eye height.
const [,eyeX,eyeY,yaw]=views[shortcuts.indexOf('P2C365')]
const [,,basinX,basinS]=nav.fit365.find(([n,k])=>n.endsWith('port 2C')&&k==='Basin')
const distance=(basinS+eyeY)/(-Math.cos(yaw))
assert(distance>0&&Math.abs(eyeX+distance*Math.sin(yaw)-basinX)<.1)
const keyed=new Map()
const plate={
  SC367P1:2,SC367P2:4,
  SC364P1:2,SC364P2:4,SC364P3:4,SC364P4:2,SC364P5:2,SC364P6:4,SC364P7:4,
  P2A365:2,P2B365:4,P2C365:4,PM365:2,P3A365:2,P3B365:4,P3C365:2,
  PF368:4,PA368:4,SF368:2,SA368:2,
  P3D365:'bath',P3E365:'bath',S3E365:'bath'
}
const data=['shortcut,atlas,entrance,plate_reading,model_places,occupancy_basis,layout_basis,primary_floor_m2,return_m2']
for(const study of [367,364,365,368]){
 for(const [key,name] of nav['starts'+study]){
  const room=atlas.spaces.find(o=>o.deck==='D'&&o.name===name)
  const gate=atlas.links.find(o=>o.kind==='door'&&o.name===name)
  assert(room&&gate?.spaces.includes(room.id)&&room.access.includes(gate.id),key)
  const boxes=nav['rooms'+study].filter(([n])=>n===name)
  const fixtures=nav['fit'+study].filter(([n])=>n===name)
  const count=2*fixtures.filter(([,type])=>/pair$/i.test(type)).length
  assert([2,4].includes(count)||(!count&&fixtures.some(([,type])=>type==='Bath')),key)
  assert.equal(fixtures.filter(([,type])=>type==='Basin').length,1,key)
  const mark=plate[key]
  if(mark)assert.equal(mark,count||'bath',key)
  const basis=mark?'comparative mark':/3F365|S3D365/.test(key)?'unresolved':
   key==='S2C365'?'single pair retained':'port comparison'
  if(basis==='port comparison')assert.equal(count,plate[key.replace(/^(SC36[47])?S/,'$1P')],key)
  const area=boxes.map(([,a,b,l,r])=>((b-a)*(r-l)).toFixed(3))
  data.push([key,room.id,gate.id,mark||'unclear',count,basis,'estimated',area[0],area[1]||0].join(','))
  assert(!keyed.has(key))
  keyed.set(key,{boxes,fixtures,count,basis})
 }
}
assert.equal(keyed.size,42)
const total=trial=>{
 const counts=[...keyed].map(([key,o])=>trial[key]??o.count)
 const n=k=>counts.filter(c=>c===k).length
 return [n(2),n(4),n(2)+n(4),counts.reduce((a,b)=>a+b)]
}
assert.deepEqual(total({}),[21,17,38,110])
// Test the four unresolved positions under the mirrored 2C option.
// Also allow S3D to stay a bath. No geometry follows from this arithmetic.
const fits=[]
for(const S2C365 of [2,4])for(const P3F365 of [2,4])
 for(const S3F365 of [2,4])for(const S3D365 of [0,2,4]){
  const trial={S2C365,P3F365,S3F365,S3D365}
  if(total(trial).join()==='19,20,39,118')fits.push(trial)
 }
assert.equal(fits.length,4)
assert.deepEqual(fits.filter(o=>o.S2C365===4&&o.P3F365===o.S3F365),[
 {S2C365:4,P3F365:4,S3F365:4,S3D365:2}
])
// Would the extra stack block a standing passenger before the basin?
const {fixtures}=keyed.get('P2C365')
const [outer,inner]=fixtures.filter(f=>f[1]==='Pair').sort((a,b)=>a[2]-b[2])
const left=outer[2]+outer[4]/2,right=inner[2]-inner[4]/2
assert(Math.abs(right-left-.772)<1e-6)
const [,,x,s,w,d]=fixtures.find(f=>f[1]==='Basin')
assert(Math.min(x-w/2-left,right-(x+w/2))>.022)
for(let j=0;j<=40;j++)assert(clear(x,-(189.48+(s-d/2-.25-189.48)*j/40),'j'))
// Try the same longitudinal outboard pair in each unresolved cell. Put
// it against both walls to maximise distance from the inboard hinge.
// Negative means the swept leaf plus the 365 envelope cannot clear it.
const reserves={}
for(const [key,label] of nav.starts365.filter(([k])=>['S2C365','P3F365','S3F365','S3D365'].includes(k))){
 const [,,end,l,r]=keyed.get(key).boxes[0]
 const door=nav.leaves.find(d=>d.label===label)
 assert.equal(door.ux,-door.turn)
 // Reconstruct the original 371 door trial. Study 376 now compares it
 // with a refit of both 3F doors against the adjacent bath partition.
 const axis=key.endsWith('3F365')?9.55:Math.abs(door.x)
 const x=Math.max(Math.abs(l),Math.abs(r))-outer[4]-(axis-door.w/2)
 const t=end-outer[5]-door.s
 assert(x>0&&t>0)
 reserves[key]=Math.round((Math.hypot(x,t)-door.w-.04)*1000)
}
assert.deepEqual(reserves,{S2C365:110,P3F365:-20,S3F365:-20,S3D365:-164})
assert(fits.every(o=>Object.entries(o).some(([key,n])=>n===4&&reserves[key]<0)))
const span=(a,b)=>(a-b)*3/22.08461
assert(Math.abs(span(1438,790)-88)<.05)
assert(Math.abs(span(1329,674)-88)>.9)
console.log('38 D cabins, 110 berths, 4 matched arithmetic trials out of 24, 41 clear aisle samples')

const lines=[
 '<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="850" viewBox="0 0 1160 850" role="img">',
 '<title>D Deck second-class accommodation. Comparative occupancy marks and fitted berths.</title>',
 '<rect width="100%" height="100%" fill="#fcfaf4"/>',
 '<g font-family="Arial,sans-serif" fill="#163649">'
]
const X=x=>410+29*x,Y=t=>96+29*(t-176)
const label=(x,y,t,size=16,pos='start',weight=400)=>lines.push(
 '<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+pos+'" font-weight="'+weight+'">'+t+'</text>')
const rect=(x,y,w,h,c)=>lines.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="#fcfaf4" stroke-width="1.5"/>')
const colors={'comparative mark':'#a1d1ca','port comparison':'#cadbea','unresolved':'#f4d5ae','single pair retained':'#f4d5ae'}
label(38,40,'D Deck   /   Second-class cabin capacity',26,'start',700)
label(38,74,'PORT',15)
label(410,74,'BOW ↑',15,'middle')
label(781,74,'STARBOARD',15,'end')
for(const [k,{count,boxes,basis}] of keyed){
 const code=k.replace(/^SC36[47]|36[58]$/g,'')
 const caption=k.startsWith('SC367')?code[0]+(code[1]==='1'?'1A':'1B'):code
 for(const [,a,b,l,r] of boxes)rect(X(l),Y(a),29*(r-l),29*(b-a),colors[basis])
 const [,a,b,l,r]=boxes[0],u=X((l+r)/2),v=Y((a+b)/2)
 label(u,v-4,caption,13,'middle')
 label(u,v+16,count||'Bath',16,'middle',700)
}
for(const [i,t] of [179.8,188,196].entries())label(410,Y(t)+(i===2?9:5),'Passage '+(i+1),14,'middle')
label(410,Y(181.7),'After stair',15,'middle')
label(410,Y(188.93),'No. 5',14,'middle')
label(410,Y(197.53),'No. 6',14,'middle')
for(const k of [-1,1])label(X(k*7.45),Y(177.07),'No. 4',14,'middle')
label(830,100,'38 rooms • 110 berths',24,'start',700)
label(830,131,'21 doubles and 17 fours',17)
label(830,195,'Basis of the fitted count',18,'start',700)
for(const [i,[color,caption]] of [['#a1d1ca','Mark on comparative plan'],['#cadbea','Repeated from port'],['#f4d5ae','Unresolved assignment']].entries()){
 rect(830,218+36*i,24,24,color)
 label(864,236+36*i,caption)
}
label(830,373,'Port 2C',18,'start',700)
label(830,401,'The plan shows four places.')
label(830,425,'The second stack now fits.')
label(830,449,'Starboard 2C stays at two.')
label(830,516,'Remaining alternatives',18,'start',700)
label(830,544,'Both 3F cells lack legible counts.')
label(830,568,'S3D may be a cabin or a bath.')
label(830,592,'The 1911 table alone cannot')
label(830,616,'settle these assignments.')
label(830,687,'Reading the plan',18,'start',700)
label(830,715,'Labels are local study codes.')
label(830,739,'Numbers are modeled berths.')
label(830,763,'Uncolored space is omitted.')
rect(40,794,145,6,'#163649')
label(195,802,'5 m',14)
label(410,812,'Fitted boundaries • berth positions estimated',14,'middle')
lines.push('</g></svg>')
for(const [file,content] of [['docs/spaces/berths371.csv',data],['docs/plan-371.svg',lines]]){
 const src=content.join('\n')+'\n'
 if(process.argv.includes('--write'))writeFileSync(file,src)
 else assert.equal(readFileSync(file,'utf8'),src,'Regenerate with node viewer/check-371.mjs --write')
}
