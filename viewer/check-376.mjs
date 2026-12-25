// Study 376. Reproduce the measured 3F entrance fit, then try additional
// stacks in a separate furniture schedule. No route or exported leaf is changed.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {nav,clear,floor,views,shortcuts} from './walk.js'
import {cast,rows,name} from './check-250.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

for(const code of ['P3F365','S3F365']){
 const [title,x,y,yaw]=views[shortcuts.indexOf(code)]
 const door=nav.leaves.find(d=>title==='D Deck · '+d.label)
 const distance=(-y-door.s)/Math.cos(yaw)
 assert(distance>0&&Math.abs(x+distance*Math.sin(yaw)-door.x)<door.w/2,code)
}
const cells={}
for(const [key,label] of nav.starts365){
 const [,,end,l,r]=nav.rooms365.find(row=>row[0]===label)
 const door=nav.leaves.find(d=>d.label===label)
 cells[key]={label,side:Math.sign(door.x),inner:Math.min(Math.abs(l),Math.abs(r)),outer:Math.max(Math.abs(l),Math.abs(r)),end,
             door,fit:nav.fit365.filter(row=>row[0]===label)}
}
const reference=cells.P2C365.fit.find(([,kind,x])=>kind==='Pair'&&x< -10)
const [,,rx,rs,w,d]=reference
const [,,,,bw,bd]=cells.P2C365.fit.find(([,kind])=>kind==='Basin')
assert.deepEqual([w,d,bw,bd],[.654,1.944,.726,.43])
const mm=n=>Math.round(n*1000)
// Exact distance to the full inward sweep in the normalised starboard plan.
// Hinge at (a,0). A rectangle ahead of the hinge in both axes is closest
// at its near corner. If it crosses the hinge line, test the open position.
function gap(axis,door,[l,r,f,t]){
 const hinge=axis-door.w/2
 const e=Math.max(l-hinge,0),y=f-door.s
 assert(y>0)
 const distance=r<hinge?radius=>Math.hypot(hinge-r,Math.max(0,y-radius)):
   radius=>Math.max(0,Math.hypot(e,y)-radius)
 // Use a conservative full sector out to the handle reach.
 return Math.min(distance(door.w)-.04,distance(.636)-.096)
}
const report=[]
let lines=0
for(const key of ['P3F365','S3F365','S2C365','S3D365']){
 const {inner,outer,end,door,fit,side,label}=cells[key]
 const axis=Math.abs(door.x),bath=key==='S3D365',third=key.includes('3F')
 assert.equal(door.turn,-side)
 assert.equal(door.w,.7)
 const gate=atlas.links.find(o=>o.kind==='door'&&o.name===label)
 assert(Math.abs(gate.points[0][2]-door.x)<.001)
 const left=[inner+.037,inner+.037+w,door.s+.143,door.s+.143+d]
 const right=[outer-(third ? .025 : .013)-w,outer-(third ? .025 : .013),end-d-.04,end-.04]
 const aisle=right[0]-left[1]
 const ax=(left[1]+right[0])/2
 const basin=[ax-bw/2,ax+bw/2,end-.252-bd/2,end-.252+bd/2]
 const trial=bath?[left,...fit.filter(r=>r[1]==='Basin').map(([,,u,s,W,D])=>[u-W/2,u+W/2,s-D/2,s+D/2])]:[left,right,basin]
 const reserve=Math.min(...trial.map(rect=>gap(axis,door,rect)))
 assert(reserve>.02,[key,reserve])
 for(const [j,[x,y,a,b]] of trial.entries()){
   assert(x>inner&&y<outer&&a>door.s+.05&&b<end)
   for(const [l,r,u,v] of trial.slice(0,j))assert(x>r||l>y||a>v||u>b)
 }
 if(bath){
   assert(aisle<bw) // two stacks leave no central place for the existing stand
   assert(outer-inner<d) // no transverse stack here
 }else{
   assert(aisle>bw+.04)
   assert((axis-.24)>left[1]&&(axis+.24)<right[0])
   const [,,S,X,Z]=rows.find(([deck,,s,x,,,,,mesh])=>deck==='D'&&+s===(third?197.65:189.85)&&Math.sign(x)===side&&mesh==='shell.Lights.glass')
   // Transform the sightline through the trial stack into the coordinates
   // of the existing port 2C outer stack. Only test hits inside that stack.
   const cx=(right[0]+right[1])/2,cs=(right[2]+right[3])/2
   for(const ex of third?[axis]:[axis,axis+.04]){
    const h=floor(ex*side,-S,'j')
    const z0=floor(rx,-rs,'j')-floor(cx*side,-cs,'j')
    assert(clear(ex*side,-S,'j')&&ex+.24<right[0])
    for(const orientation of [-1,1])for(const eye of [1.15,1.65]){
     const pt=u=>new Vector3(rx+cx-u,z0+h+eye+(Z-h-eye)*(u-ex)/(Math.abs(X)-ex),rs+orientation*(Number(S)-cs))
     const hits=cast(pt(right[0]-.001),pt(right[1]+.001))
     const expected=eye===1.15?null:third?
       (orientation===1?'Second373Berth.deck':null):(ex===axis?'Second365Pair.chalk':null)
     if(expected)assert(hits.length&&hits.every(hit=>name(hit).endsWith(expected)),key)
     else assert.equal(hits.length,0,key)
     lines++
    }
   }
 }
 if(third){
   const pixel=.9144/44.16922
   const delta=side<0?285.5-232:1110-1062.5
   const read=inner-.04+pixel*delta
   const minimum=left[1]+.096+door.w/2
   assert(Math.abs(axis-9.37)<.001&&read<minimum&&axis>minimum+.02&&axis<minimum+.03)
   assert(gap(read,door,left)<0)
   assert(gap(9.55,door,right)<0)
   assert.equal(fit.filter(r=>r[1]==='Pair').length,1)
   // With one longitudinal and one transverse stack, neither axis can
   // separate both rectangles. Two transverse pairs would consume the
   // full breadth at the front and cut off the door or the washstand.
   assert(Math.max(end-door.s,outer-inner)<w+d)
   assert(outer-inner-d<door.w)
   assert(end-door.s-2*w<door.w+.04+bd)
 }
 report.push([key,mm(axis),mm(reserve),bath?null:mm(aisle)])
}
assert.equal(lines,16)
assert.deepEqual(report,[['P3F365',9370,23,810],['S3F365',9370,23,810],['S2C365',10000,33,772],['S3D365',5550,113,null]])
// Remove the three original double assignments, then add all four trial positions.
const totals=[...Object.entries(cells)].filter(([key])=>report.some(([k])=>k===key))
assert.deepEqual(totals.map(([,cell])=>cell.fit.filter(r=>r[1]==='Pair').length),[1,1,0,1])
let matches=0,physical=0
for(const star of [2,4])for(const port of [2,4])for(const stbd of [2,4])for(const bath of [0,2,4]){
 const options=[star,port,stbd,bath]
 if(110-6+star+port+stbd+bath!==118||options.filter(n=>n===4).length!==3)continue
 matches++
 if(bath===2)physical++
}
assert.equal(matches,4)
assert.equal(physical,1)
console.log('376 | opening, trial swing and central gap in mm',report,'16 comparative rays')
