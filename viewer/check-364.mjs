// D Deck second class. Compare the grouped print, working leaves and exported shell.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {nav,clear,useDoorCollision,walk,travelSpeed,shortcuts,views,floor,zone} from './walk.js'
import {routes364} from './routes364.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cast,name as mesh,rows} from './check-250.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const paths=routes364(nav),doors=doorSystem(nav.leaves,[],nav.obstacles)
assert.equal(paths.length,14)
assert.equal(doors.leaves.filter(d=>d.study===364).length,14)
assert.equal(nav.fit364.length,36)
assert.equal(nav.mirrors220.filter(d=>d.owner.includes('.SecondFit364.')&&d.family==='Second-class D washstand').length,14)
let walks=0,sweep=Infinity,samples=0,minimum=Infinity,lights=0
const reached=new Set(graph.flatMap(([x,t,k],i)=>k==='j'&&Math.hypot(x/10-1.85,t/10-181.72)<.10?[i]:[]))
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
useDoorCollision(doors.blocks)
for(const [index,[code,title,x,s]] of nav.starts364.entries()){
 const label=code.slice(-2),k=Math.sign(x),leaf=doors.leaves.find(d=>d.study===364&&d.label===title)
 const furniture=nav.fit364.filter(([id])=>id===title)
 assert.equal(furniture.filter(f=>f[1]==='Basin').length,1)
 assert.equal(furniture.filter(f=>f[1].endsWith('pair')||f[1]==='Pair').length,'145'.includes(label[1])?1:2)
 for(const [i,[,kind,X,S,w,d]] of furniture.entries()){
   assert(!clear(X,-S,'j'),[title,kind])
   for(const [,,u,t,W,D] of furniture.slice(i+1))
     assert(Math.abs(u-X)>(W+w)/2||Math.abs(t-S)>(D+d)/2,[title,kind,u,t])
   for(let m=0;m<=90;m++)for(let n=0;n<=50;n++){
     const a=leaf.turn*m*Math.PI/180,r=leaf.w*n/50
     const u=leaf.hx+r*(leaf.ux*Math.cos(a)+leaf.us*Math.sin(a))
     const t=leaf.hs+r*(leaf.us*Math.cos(a)-leaf.ux*Math.sin(a))
     const gap=Math.hypot(Math.max(0,Math.abs(u-X)-w/2),Math.max(0,Math.abs(t-S)-d/2))-(r>.49&&r<.646?.092:.04)
     assert(gap>0,[title,kind,gap,m,n])
     sweep=Math.min(sweep,gap)
   }
 }
 assert(!clear(leaf.x,-leaf.s,'j'),title)
 for(const h of [-1,1]){
   const dx=leaf.us*h,ds=-leaf.ux*h
   assert.equal(doors.target({x:leaf.x-.32*dx,z:leaf.s-.32*ds,y:leaf.z+1.5},{x:dx,z:ds},'j')?.label,title)
 }
 doors.set(leaf,true)
 doors.advance(1)
 assert(clear(leaf.x,-leaf.s,'j'),title)
 assert(clear(x,-s,'j'),title)
 const route=[...paths[index]]
 // A branch into the two middle rooms must turn past the bunks and
 // into the slim L at the shell. A ray alone does not prove access.
 if('26'.includes(label[1])){
   const light=label[1]==='2'?183.45:184.35
   route.push([x,light,'j'],[10.55*k,light,'j'])
 }
 for(const speed of [1,3,6])for(const path of [route,[...route].reverse()]){
   const [[u,t,level],...steps]=path,p={x:u,y:-t,level}
   for(const [X,S] of steps){
     const dx=X-p.x,dy=-S-p.y,T=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let i=0,n=Math.ceil(T*20);i<n;i++)walk(p,1,0,Math.atan2(dx,dy),T/n,speed)
     assert(p.level==='j'&&Math.hypot(p.x-X,p.y+S)<.001,JSON.stringify([title,p,X,S]))
   }
   const actor={x:u,y:-t,level}
   for(let i=0;steps.length&&i<1800;i++)assert(!stepRoute(actor,steps,.046,speed).blocked,title)
   assert(!steps.length,title)
   walks++
 }
 doors.set(leaf,false)
 doors.advance(1)
 const gate=atlas.links.find(g=>g.name===title&&g.kind==='door')
 assert(gate&&gate.spaces.length===2&&gate.width===leaf.w,title)
 const [view,X,Y,,,level]=views[shortcuts.indexOf(code)]
 assert(X===x&&-Y===s&&level==='j'&&zone(x,-s,level)===view,title)
 assert([...reached].some(i=>graph[i][2]==='j'&&Math.hypot(x-graph[i][0]/10,s-graph[i][1]/10)<.21),title)
}
useDoorCollision(null)
for(const [title,a,b,l,r] of nav.rooms364){
 let valid=0
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   const x=l+.23+(r-l-.46)*i/8,s=a+.23+(b-a-.46)*j/8
   if(!clear(x,-s,'j'))continue
   const at=y=>new Vector3(x,floor(x,-s,'j')+y,s)
   const slab=cast(at(.12),at(-.2)).filter(t=>mesh(t)==='shell.deck')
   const up=cast(at(.12),at(3.1))[0]
   assert(slab.length===2&&Math.abs(slab[0].distance-.12)<.004&&Math.abs(slab[1].distance-.24)<.004,
          [title,x,s,slab.map(t=>t.distance)])
   assert(up&&up.distance+.12>2.02,[title,x,s,up&&mesh(up)])
   minimum=Math.min(minimum,up.distance+.12)
   valid++
   samples++
 }
 assert(valid>=4,title)
}
for(const [deck,side,S,X,Z,,,D,m] of rows){
 const s=+S,k=Math.sign(+X)
 if(deck!=='D'||s<180.31||s>187.49||m!=='shell.Lights.glass')continue
 const x=k*10.55
 assert(clear(x,-s,'j'),[side,s])
 for(const height of [1.15,1.65]){
   const p=new Vector3(x,floor(x,-s,'j')+height,s)
   const q=p.clone().lerp(new Vector3(+X,+Z,s),1.12)
   for(const hits of [cast(p,q),cast(q,p)]){
     assert(hits.some(t=>mesh(t)===m)&&hits.every(t=>t.object.material.transparent),[side,s,height,hits.map(mesh)])
     lights++
   }
 }
}
assert.equal(lights,32)
console.log('364',walks,'manual and guided paths, swing margin',sweep.toFixed(3),samples,'slab and ceiling pairs, minimum',minimum.toFixed(3),lights,'two-way light probes')
