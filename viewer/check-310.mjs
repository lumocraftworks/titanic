// Research only. Do not replace the current engineering limits with these
// F Deck positions. Read all placements from the raw registers and drawings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {doorSystem} from './doors.js'
import {nav,q,floor} from './walk.js'
const read=file=>readFileSync(file,'utf8')
const csv=name=>read('docs/spaces/'+name+'310.csv').trim().split('\n').slice(1).map(s=>s.split(','))
const mean=v=>v.reduce((a,b)=>a+b,0)/v.length
const near=(a,b,t=.001)=>Math.abs(a-b)<t
const pitch=.9144
function fit(rows){
 const x=mean(rows.map(v=>v[0])),y=mean(rows.map(v=>v[1]))
 const slope=mean(rows.map(([u,v])=>(u-x)*(v-y)))/mean(rows.map(([u])=>(u-x)**2))
 const at=u=>y+(u-x)*slope
 const residuals=rows.map(([u,v])=>at(u)-v)
 return {slope,at,rms:Math.sqrt(mean(residuals.map(r=>r*r))),max:Math.max(...residuals.map(Math.abs))}
}

// Compare the upper traces with the keel ruler. The reference scale is
// inferred solely from the lower ticks and a common three-foot pitch.
const frames=csv('frames').map(([letter,k,u,n,t,col])=>({letter,k:+k,u:+u,n:+n,t:+t,col:col&&+col}))
const ruler=fit(frames.map(r=>[r.n-.5,r.k]))
const station=u=>q.frameZero+(ruler.at(0)-u)*pitch/ruler.slope
const lower=JSON.parse(read('docs/spaces/manifest.json')).bulkheads
assert.deepEqual(frames.map(r=>r.letter),[...'DEFGH'])
assert(near(ruler.slope,37.2,.2))
console.log('Keel frame centres',ruler.at(0),'pitch',ruler.slope,'px, RMS',ruler.rms)
for(const r of frames){
 const steps=(r.u-r.k)/ruler.slope
 // Even +/- 5 pixels on each edge distinguishes each proposed jog from zero.
 assert.equal(Math.round(steps)||0,r.t-r.n)
 for(const sign of [-1,1])assert.equal(Math.round(steps+sign*10/ruler.slope)||0,r.t-r.n)
 assert(near(station(r.u),q.frameZero-(r.t-.5)*pitch,.23))
 console.log(r.letter,'upper minus lower in pitches',steps,'upper station',station(r.u))
}
const [,E,F,G]=frames
for(const [a,b] of [[E,F],[F,G]]){
 const upper=(a.u-b.u)/ruler.slope
 assert(near((lower[b.letter]-lower[a.letter])/pitch,19))
 assert(near(upper,a.t-b.t,.20))
 assert(Math.abs(upper-19)>.8)
 console.log(a.letter+b.letter,'upper frame span',upper,'lower schedule',19)
}

// Fit the order on starboard, then test three more forward marks and every
// port mark. Hold out the irregular pitches as well as the easy regular bays.
const lights=csv('ports')
const raw=JSON.parse(read('exterior/openings.json'))
const marks=JSON.parse(read('exterior/ports244.json'))
function stations(hand){
 const s=marks.filter(([k,u,,,d])=>k===hand&&d==='F'&&u>32&&u<75.25).map(v=>v[1]).sort((a,b)=>a-b)
 const profile=raw[hand===1?'starboard':'port'].ports
 assert(s.every(u=>profile.some(([t,h])=>u===t&&h< -9&&h> -11)))
 return s
}
const data=lights.filter(([k,,role])=>k==='S'&&role==='fit')
const star=stations(1).filter(s=>s>37)
assert.equal(star.length,18)
assert.equal(star.length,data.length)
const pairs=data.map(([,u],i)=>[+u,star[i]])
const line=fit(pairs)
const leaveOut=pairs.map(([u,v],i)=>Math.abs(fit(pairs.filter((_,j)=>i!==j)).at(u)-v))
assert(line.max<.081&&Math.max(...leaveOut)<.10)
console.log('Light fit m/px',line.slope,'RMS',line.rms,'max',line.max,'leave-one-out max',Math.max(...leaveOut))
for(const [side,hand] of [['P',-1],['S',1]]){
 const unmatched=new Set(stations(hand)),printed=[],held=[]
 for(const [k,col,role] of lights)if(k===side){
   const estimate=line.at(+col)
   const hits=Array.from(unmatched).filter(s=>near(s,estimate,.12))
   if(!hits.length){printed.push(+col);continue}
   assert.equal(hits.length,1)
   unmatched.delete(hits[0])
   if(role==='test')held.push(Math.abs(estimate-hits[0]))
 }
 assert.deepEqual(printed,hand===1?[]:[636])
 assert.deepEqual(Array.from(unmatched),hand===1?[]:[61])
 assert.equal(held.length,hand===1?3:18)
 console.log(side,'held-out matches',held.length,'worst',Math.max(...held),'figure-only',printed,'profile-only',Array.from(unmatched))
}
const trial={}
for(const r of [E,F,G]){
 const s=line.at(r.col),k=r.letter
 trial[k]=lower[k]+(r.n-r.t-1)*pitch
 assert(near(s,trial[k],.05))
 assert(near(station(r.u),s,.20))
 console.log(k,'figure by lights',s,'profile by frame ruler',station(r.u),'trial',trial[k],'existing',lower[k])
}
// Neither corridor placement nor the stair entrance was used for the fit.
const front=trial.F-2*pitch
const end=front-3*pitch
assert(near(line.at(703),front,.04)&&near(line.at(783),end,.04))
assert(near(end-trial.E,13*pitch))
assert(near(line.at(327)-line.at(649),35.5*.3048,.16))
console.log('Passage face by lights',line.at(703),'aft edge of cubicles',line.at(783),
 'temperate threshold',line.at(327),'stair centre',line.at(546.5))

// Dry-fit the transverse route without changing the exported rooms, the
// viewer's obstacle arrays, or the watertight-door schedule.
const inboard=2.8702,outboard=9.4869
const wall=.045,body=.21,centre=(front+trial.F)/2
const [poolFore,poolAft,basinLeft,basinRight]=q.basin
const width=(end-lower.E)/13
assert(near(width,.844062)&&width>.73+2*wall)
assert(near((front-end)/2,1.3716))
assert(near(centre,53.266)&&near(trial.F-front,1.8288))
for(const boundary of [front,trial.F]){
 const nearby=marks.filter(([k,s,,,d])=>k===1&&d==='F'&&Math.abs(s-boundary)<2)
 assert(nearby.length>=2)
 const gaps=nearby.map(([,s,,diam])=>Math.abs(boundary-s)-diam*.383*1.14-wall)
 assert(Math.min(...gaps)>.2)
 console.log('Nearest starboard port lip to wall at',boundary,'gap',Math.min(...gaps))
}
// Moving the full E boundary would intrude on fitted third-class spaces.
// A rigid translation of the present F wall would intrude on the showers.
const third=nav.areas.filter(([k,a,b,l,r])=>k==='f'&&a<trial.E&&b>=lower.E&&r>5.48)
assert(third.some(([,,,,r])=>r>11))
assert(!nav.obstacles.some(([k,a,b,l,r])=>k==='Bath'&&a<centre&&b>front+.05&&l<=5.53&&r>=6.8))
assert(near(q.passage.bathUpperF,trial.F)&&near(q.passage.bathPassage[2],front))
assert(near(q.passage.bathCubicles[1],end))
const shift=trial.F-lower.F
const oldBench=[null,53.07-1.20,53.07+1.20,12.09,12.67]
const bench=nav.obstacles.find(([k,a,b,l,r])=>k==='Bath'&&near(l,12.09)&&near(r,12.67)&&a>51&&b<54.4)
assert(near(bench[1],51.31)&&near(bench[2],52.21))
assert(oldBench[1]+shift<poolAft&&oldBench[3]<basinRight)
console.log('Unshifted E trial pitch',width,'m, rigid bench overlap',poolAft-oldBench[1]-shift,'m')

// A hard obstacle is expanded by the same 210 mm visitor radius as the
// viewer. Only the affected strip is tested. Inner and pool leaves use
// copies of the operating mechanism and dimensions from the fitted route.
const plates=nav.leaves.filter(d=>d.gate305==='X154'||d.label==='Swimming bath')
assert.equal(plates.length,2)
const obstacles=[]
const barrier=(a,b,l,r)=>obstacles.push(['Bath',a,b,l,r])
const move=plates.map(d=>({...d}))
const system=doorSystem(move,[],obstacles)
for(const door of system.leaves){
 const {s,x,w}=door
 assert(system.blocks(x,s,'Bath'))
 const half=door.slide?w/2:.44,z=door.slide?trial.F:front
 barrier(z-wall,z+wall,2.05,x-half)
 barrier(z-wall,z+wall,x+half,13.065)
 if(door.slide)barrier(z-.275,z-.046,x+half,x+half+door.slide+.08)
 system.set(door,true)
}
system.advance(1)
barrier(front,trial.F,2.005,2.095)
barrier(49.5,trial.F,13.02,13.11)
barrier(poolFore-.079,poolAft+.079,basinLeft-.079,basinRight+.079)
barrier(poolAft,poolAft+.4,basinRight-.61-.32,basinRight-.61+.32)
barrier(51.31,52.21,12.09,12.67)
for(let i=1;i<13;i++){
 const s=lower.E+i*width
 barrier(s-.021,s+.021,5.52,6.85)
}
for(let i=0;i<13;i++){
 const s=lower.E+(i+.5)*width
 barrier(s-.365,s+.365,5.615,6.005)
 barrier(s-.379,s-.13,6.73,6.85)
}
for(const s of [end,(front+end)/2])barrier(s-.038,s+.038,5.52,6.85)
let points=0
function track(path){
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[c,d]=path[i],n=Math.ceil(Math.hypot(c-a,d-b)/.025)
  for(let j=0;j<=n;j++){
   const x=a+(c-a)*j/n,s=b+(d-b)*j/n
   assert(!system.blocks(x,s,'Bath'),[x,s])
   assert(!obstacles.some(([,u,v,l,r])=>s>u-body&&s<v+body&&x>l-body&&x<r+body),[x,s])
   points++
  }
 }
}
for(const off of [-.10,0,.10]){
 track([[2.35,56.9],[inboard+off,56.9],[inboard+off,centre+off],[outboard+off,centre+off],
        [outboard+off,51.08],[7.48+off,51.08],[7.48+off,39.91]])
 track([[2.45,centre+off],[12.74,centre+off]])
}
track([[12.705,49],[12.705,51],[7.48,51]])
for(let i=0;i<13;i++){
 const y=lower.E+(i+.5)*width+.1
 track([[7.48,y],[6.35,y]])
}
for(const s of [end+.75*pitch,end+2.25*pitch])track([[7.48,s],[6.35,s]])
console.log('Transverse trial and pool turn',points,'plan samples')

// The longitudinal passage is a separate problem. The proposed cooling
// partition would cross the slide on the aft face. The study 314
// fit moves the slide and gear forward of the projected partition.
const lateral=row=>(row-425)*14.02/396
const axis=outboard,pass=3.5*.3048
const cool=axis-pass/2-17*.3048
assert(near(lateral(678),axis-pass/2,.05)&&near(lateral(709),axis+pass/2,.05))
assert(near(lateral(533),cool,.07))
const d=system.leaves.find(v=>v.slide),limit=d.x+d.slide+d.w/2+.036
assert(d.x+d.slide-d.w/2<cool&&cool<limit&&near(d.s,trial.F-.115))
assert(!nav.leisureFit.some(([k,label,x])=>k==='Bath'&&label==='Shampoo slab'&&Math.abs(x-axis)<.40))
console.log('Predicted cooling boundary',cool,'slide reaches',limit,'aft-face trial conflict averted',limit-cool)


// Probe what a forward extension of the present landing would cover.
// Existing walls in the footprint would have to be replaced.
const meshes=[]
const bounds=new Box3(new Vector3(1,-23,49),new Vector3(11,-7,64))
function index(o){
 if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 meshes.push(o)
}
for(const name of ['shell','bridge','fine-bridge','bridge-deck-hold','bridge-deck-lower','bridge-deck-main',
                   'room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
 const bytes=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(index)
}
function cast(x,y,s,dx,dy,ds,d){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,ds),0,d)
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}

let below=Infinity,above=Infinity,rails=0
for(let ix=0;ix<=20;ix++)for(let i=0;i<15;i++){
 const x=2.1+.095*ix,s=52.41+.120*i,z=floor(x,-s,'Bath')
 const down=cast(x,z-.18,s,0,-1,0,12)
 const up=cast(x,z+.10,s,0,1,0,4)
 assert(down&&up,[x,s])
 below=Math.min(below,down.distance)
 // Study 314 parks the plate on this face. Check the guide against the
 // measured door datum independently of the clear passage overhead.
 if(up.object.userData.name==='shell.SaloonGuide.iron'){
   const door=plates.find(d=>d.gate305==='X154')
   assert(Math.abs(s-door.s)<.061&&Math.abs(up.point.y-door.z-door.h-.017)<.001)
   assert(up.distance+.10>door.h)
   rails++
 }else above=Math.min(above,up.distance)
}
console.log('315 candidate floor probes, nearest below and above probe origins',below,above)
assert(rails>0&&below>2.5&&above>1.90)
console.log(rails,'additional checks on the fixed upper guide')
