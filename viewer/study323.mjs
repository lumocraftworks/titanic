// Prepare an isolated Blender study. No writes to the production GLBs or atlas.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {pose323} from './walk323.js'
import {pilot319} from './candidate319.js'
import {floor,nav} from './walk.js'

const out='output/c-deck-323'
mkdirSync(out,{recursive:true})
const p=JSON.parse(execFileSync('python3',['plan/refit319.py']))
// Only the comparison layout has this moulding behind the C-50 chair.
// Study 498 moved the chair forward. Clear the trim with an 80 mm shift
// toward the centreline, retaining the production seat footprint.
const chair50=p.protected['C-50'].find(([kind])=>kind==='Seat')[1]
if(Math.abs(chair50[1]+4.825)>.0001)throw Error('Review C-50 chair against trial trim')
chair50[1]+=.08
// Love 2 and 4 show paired longitudinal lower beds 1 and 3 here.
// Keep full existing dimensions. Resolve the tapered bay between
// the outer berth, forward wardrobe and sloping after partition.
for(const [pair,ids] of [[12,[430,433]],[18,[440,443]],[24,[448,451]]]){
 for(const hand of [-1,1]){
   const n='C-'+(pair+(hand>0?(pair===12?-1:1):0)),a=p.cells[n][0][0]
   const y=pair===24?13.24:12.65
   const id='X'+ids[hand>0?1:0]
   const w=pair===18 ? .58:.79,d=pair===18 ? .44:.51,b=pair===18 ? .62:.73
   const forward=pair!==12
   p.links[id][1]=hand*(pair===18?10.81:pair===24?11.02:10.96)
   const poses=[[1.085,9.90,.985,.42],[1.557,y-.49,.985,.42],
      forward?[.32,y-.11-w-b/2,.24,b/2]:[2.02,10.74,.24,b/2],
      [.055+d/2,y-.08-w/2,d/2,w/2],[forward?1.72:2.11,forward?y-1.22:11.4,.245,.245]]
   for(const [i,[s,x,l,h]] of poses.entries()){
     const q=p.protected[n][i][1]
     if(Math.abs(q[2]*q[3]-l*h)>1e-6)throw Error('Changed footprint '+n)
     p.protected[n][i][1]=[a+s,hand*x,l,h]
   }
 }
}
// Accessible arrangement from Love 4. In the tandem rooms the third
// berth sits forward and the basin backs on to the after bulkhead.
for(const [name,hand,a] of [['C-16',-1,28.5592],['C-17',1,28.5592],['C-35',1,50.5048]]){
 const q=p.protected[name]
 const large=name==='C-35'
 const poses=[
    [2.5728,6.97,.985,.42],
    [1.085,large?8.88:8.94,.985,large ? .42:.35],
    [3.3176,8.94,.24,large ? .365:.31],
    [.39,6.77,.29,.22],[2.52,9.0,.245,.245]]
 for(const [i,[kind,item]] of q.entries()){
   const [s,x,l,h]=poses[i]
   if(Math.abs(item[2]*item[3]-l*h)>1e-6)throw Error(name+' '+kind)
   q[i][1]=[a+s,hand*x,l,h]
 }
}
// C-39 has a second communication beside the end of the upper/lower
// pair on the White Star print. Keep the full length of both lower beds.
const bathroom='Starboard bath and WC 39'
p.protected[bathroom][0][1]=[55.10,6.965,.775,.365]
p.protected[bathroom][1][1]=[54.66,8.93,.38,.285]
const berth39=p.protected['C-39']
berth39[0][1]=[55.248,9.98,.985,.42]
berth39[1][1]=[55.812,12.22,.985,.42]
berth39[2][1]=[56.49,11.49,.31,.215]
berth39[3][1]=[54.53,10.997,.255,.52]
berth39[4][1]=[55.114,10.866,.245,.245]
p.links.X487[1]=10.79
// Restore the 50 mm backing space used by the detailed upper brackets.
for(const n of ['C-30','C-31','C-37'])p.protected[n][0][1][1]+=n==='C-30'?-.02:.02
// Stepped after ends. The inner singles keep the full fourth frame
// around the shorter outboard neighbours. See 14b and Love 2, port C.
delete p.cells['Port C-46 recess']
for(const n of ['Port branch 36','Port single cabin passage','Port light locker 36','Port light locker 42']){
 for(const v of p.cells[n]){
   if(v[1]===-12.24)v[1]=-12.41
   if(v[1]===-13.24&&v[0]>60)v[1]=-13.57
 }
}
for(const [i,a,b,c] of [[40,57.82,60.5632,61.4776],[44,62.392,65.1352,66.0496]]){
 const inner='C-'+i,outer='C-'+(i+2)
 p.cells[inner]=[[a,-8.33],[c,-8.33],[c,-13.57],[b,-13.57],[b,-10.69],[a,-10.69]]
 p.cells[outer]=[[a,-10.69],[b,-10.69],[b,-13.57],[a,-13.57]]
 const ix=i===40?490:492
 p.links['X'+ix][1]=-11.85
 p.links['X'+(ix+1)][1]=-9.55
 const length=i===40?1.90:1.81,depth=i===40 ? .733:.69
 p.protected[inner]=[
   ['Bed',[c-.10-length/2,-8.43-depth/2,length/2,depth/2]],
   ['Basin',[a+.49,-8.67,.365,.24]],
   ['Sofa',[b-.96,-10.26,.86,.33]]
 ]
 p.protected[outer]=[
   ['Bed',[b-.10-length/2,-10.79-depth/2,length/2,depth/2]],
   ['Basin',[a+.49,-12.91,.365,.24]],
   ['Sofa',[b-1,-12.81,.89,.33]]
 ]
}
import {service336} from './service336.mjs'
import {suites344} from './suites344.mjs'
const staff=service336(p)
import {casing352} from './casing352.mjs'
import {crossing356,crossingEdges356} from './crossing356.mjs'
const crossing=crossing356(p,staff,casing352(p,staff,suites344(p,staff)))
const {end}=crossing
import {wash348,edges348} from './wash348.mjs'
const wash=wash348(p,staff)
const trial=pilot319({...p,layout:p.protected},{skinny:true})
const data={cells:p.cells,links:p.links,doors:{},walls:[],fixtures:[],floor:[]}
const base=(s,x)=>floor(x,-s,'C')
for(const line of readFileSync('docs/spaces/swings319.csv','utf8').trim().split('\n').slice(1)){
 const [id,s,x,axis,opening,w,h,hand,side,lift]=line.split(',')
 if(id in staff.panels)continue
 if(p.links[id][0]!==+s||p.links[id][2]!==axis||p.links[id][3]!==+opening)throw Error('Changed opening '+id)
 const X=p.links[id][1]
 data.doors[id]={s:+s,x:X,axis,w:+w,h:+h,hand:+hand,side:+side,z:base(+s,X)+Number(lift)}
}
for(const [id,d] of Object.entries(staff.panels))data.doors[id]={...d,z:base(d.s,d.x)+.005}
// 319 checked static furniture against the swing. A visitor must also
// get around the leaf to the bed. Rehang five doors and recompute the
// bottom rail over the camber for the new offset hinge.
for(const id of ['X412','X433','X440','X444','X447'])data.doors[id].hand*=-1
for(const id of ['X495','X496']){data.doors[id].side=1;data.doors[id].hand*=-1}
for(const d of Object.values(data.doors)){
 for(let i=0;i<=45;i++){
   const {line:[s,x,t,u]}=pose323(d,i/45)
   const dx=(s-t)*.018/d.w,ds=(u-x)*.018/d.w
   for(const sign of [-1,1])for(const [a,b] of [[s,x],[t,u]]){
     d.z=Math.max(d.z,base(a+sign*ds,b+sign*dx)+.005)
   }
 }
}
const mesh={}
function triangle(group,a,b,c){
 ;(mesh[group]??=[]).push(...a,...b,...c)
}
function sample(group,o,accept=()=>true){
 const g=o.geometry,v=g.attributes.position,idx=g.index
 const read=i=>{
   const {x,y,z}=new Vector3().fromBufferAttribute(v,idx?idx.getX(i):i).applyMatrix4(o.matrixWorld)
   return [x,-z,y]
 }
 for(let i=0;i<(idx?.count??v.count);i+=3){
   const a=read(i),b=read(i+1),c=read(i+2)
   if(accept(a,b,c))triangle(group,a,b,c)
 }
}
// Nine closed passage ends in 319. Build a common low block, then add
// removable upper screens so both interpretations share the same geometry.
const low=1.08
data.fronts=[]
for(const [name,[[a,x],[b]]] of Object.entries(p.cells)){
 if(!/light locker \d+$/.test(name))continue
 const lining=a<34.25?12.65:a<59.75?13.24:13.57
 data.fronts.push([name,a,b,x,Math.sign(x)*lining])
}
function panel(front,m){
 const [,a,b,x,r]=front
 const g=m.geometry,v=g.attributes.position
 const h=i=>base(v.getZ(i),v.getX(i))+low
 const ys=Array.from({length:v.count},(_,i)=>v.getY(i))
 for(let i=0;i<v.count;i++)v.setY(i,Math.max(ys[i],h(i)))
 sample('screen',m)
 for(let i=0;i<v.count;i++)v.setY(i,Math.min(ys[i],h(i)))
 sample('locker',m)
 // Flat cover slopes with camber and sheer, with a small allowance at each end.
 const pt=(s,x,d)=>[x,-s,base(s,x)+low+d]
 const t=Math.sign(x)
 const U=x+t*.05,V=r-t*.008
 const vs=[-.04,0].flatMap(d=>[pt(a+.051,U,d),pt(a+.051,V,d),pt(b-.051,V,d),pt(b-.051,U,d)])
 for(const [i,j,k,l] of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]){
    triangle('locker',vs[i],vs[j],vs[k])
    triangle('locker',vs[i],vs[k],vs[l])
 }
}
let count=0,officeWall
for(const m of [...trial.wall,...trial.frames]){
 const box=m.geometry.boundingBox
 const front=data.fronts.find(([,a,b,x])=>m.name==='x:'+x&&Math.abs(box.min.z-a)<.001&&Math.abs(box.max.z-b)<.001)
 if(front){panel(front,m);count++}
 else if(m.name==='x:9.38'&&box.min.z<=60.5632&&box.max.z>66){
   if(officeWall)throw Error('More than one enquiry frontage')
   officeWall=[box.min.z,box.max.z]
 }else sample(m.userData.kind,m)

 if(m.userData.kind==='header')continue
 if(m.userData.kind==='trim'){
    const {s,x}=trial.openings[m.name],b=m.geometry.boundingBox
    if(b.min.y>base(s,x)+.35)continue
    data.walls.push([b.min.z,b.min.x,b.max.z,b.max.x])
 }else{
    const pts=m.geometry.attributes.position
    const cloud=Array.from({length:pts.count},(_,i)=>[pts.getZ(i),pts.getX(i)])
    if(m.name.startsWith('C-')){
       const ends=p.cells[m.name].slice(1,3)
       data.walls.push([...ends[0],...ends[1],.05])
    }else{
       const ss=cloud.map(v=>v[0]),xx=cloud.map(v=>v[1])
       data.walls.push([Math.min(...ss),Math.min(...xx),Math.max(...ss),Math.max(...xx)])
    }
 }
}
if(count!==9)throw Error('Expected nine front screens, found '+count)
// Give the review scene its own deck, stopping at the measured side bands.
// The central opening and the lift bank are filled by study 336.
import {entrance336,deckBand} from './entrance336.mjs'
await entrance336({data,triangle,base,officeWall})
edges348(data,wash)
crossingEdges356(data,crossing)
const {X416:[screen]}=p.links
const cuts=[15.24,wash.back,34.25,44.5612,screen,56.9056,59.75,66.0496,73.3648,crossing.face,crossing.bathBack,end]
for(let i=1;i<cuts.length;i++){
 const a=cuts[i-1],b=cuts[i]
 const inner=a>=crossing.bathBack?3.05:a>=crossing.face?0:a>=66?3.05:a>=screen?5.15:a>=wash.back&&a<44.5612?2.8:0
 const outer=a>=59.75?13.57:a>=34.25?13.24:12.65
 for(const hand of [-1,1]){
   const l=hand<0?-outer:inner,r=hand<0?-inner:outer
   deckBand({data,triangle,base},a,l,b,r)
 }
}
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
scene.updateMatrixWorld(true)
scene.traverse(o=>{
 const [,part,mat]=(o.userData.name||'').split('.')
 if(!o.isMesh||!['CabinLining','CabinReveal'].includes(part))return
 sample(mat==='pane'?'glass':'lining',o,(...v)=>v.every(t=>-t[1]>=15.2&&-t[1]<=end+.02))
})
// Recover the unscaled local axes for the existing detailed fixture builders.
for(const [n,items] of Object.entries(p.protected)){
 const source=nav.fit28.filter(t=>t[0]===n)
 const poly=p.cells[n]
 const mid=axis=>poly.reduce((sum,p)=>sum+p[axis],0)/poly.length
 for(const [i,[kind,footprint]] of items.entries()){
   if(!footprint)continue
   const [s,x,d,e]=footprint
   if(kind==='Sofa'&&['C-40','C-42','C-44','C-46'].includes(n)){
      data.fixtures.push([n,kind,x,s,2*e,2*d,1,0])
      continue
   }
   const [,oldKind,,,w,h,,oldAxis]=source[i]
   if(oldKind!==kind)throw Error(n)
   const axis=Math.abs(2*e-w)<1e-5?oldAxis:1-oldAxis
   const center=poly.length>4&&!['C-40','C-44'].includes(n)&&Math.abs(x)<9.38?Math.sign(x)*7.915:mid(1)
   const sign=axis?(s>mid(0)?1:-1):(x<center?1:-1)
   data.fixtures.push([n,kind,x,s,2*e,2*d,sign,axis])
 }
}
data.fixtures.push(...staff.items)
import {lining359} from './lining359.mjs'
lining359(data,triangle,base)
import {starts352} from './starts352.mjs'
data.starts=starts352(data)
for(const key in mesh)mesh[key]=mesh[key].map(x=>Math.round(x*1e6)/1e6)
writeFileSync(out+'/structure.json',JSON.stringify(mesh))
writeFileSync(out+'/trial.json',JSON.stringify(data))
console.log('Study 323',data.walls.length,'obstacles,',data.fixtures.length,'fittings,',Object.keys(data.doors).length,'doors')
