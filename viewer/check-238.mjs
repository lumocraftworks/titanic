// NARA 5722336, court exhibit 14b. Check topology separately from the
// editable metric fit, including the shared alley when facing doors open.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,walk,travelSpeed,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const room=name=>nav.accommodation.find(r=>r[0]===name)
const space=name=>atlas.spaces.find(r=>r.deck==='C'&&r.name===name)
let legs=0,sweeps=0,presses=0
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const [side,inner,front,aft,next,outer]=hand<0?['Port',10,12,14,16,18]:['Starboard',9,11,15,17,19]
   const branch=side+' branch '+front
   const bath=side+' bath and WC '+aft
   const [,a,b]=room(branch)
   assert(a>=26.7&&b-a>.9&&b<27.75)
   const group=[inner,front,aft,bath,next,outer].map(n=>typeof n==='string'?n:'C-'+n)
   const doors=group.map(name=>sys.leaves.find(d=>d.label===name&&d.kind==='room'))
   for(const [i,name] of group.entries()){
     const [,start,end]=room(name)
     const from=i<2?'Forward transverse passage':branch
     const station=i<2?19.53:i<4?a:b
     assert.equal(i===2||i===3?end:start,station)
     const door=doors[i]
     assert(Math.abs(door.s-station)<1e-5)
     const link=atlas.links.find(l=>l.name===name&&l.points[0][0]==='C')
     assert.deepEqual(link.spaces.slice().sort(),[space(name).id,space(from).id].sort())
     assert.deepEqual(link.points,[['C',station,+door.x.toFixed(5)]])
     assert(sys.blocks(door.x,door.s,'C'))
     sys.set(door,true)
     for(let j=0;j<30;j++){
       sys.advance(1/60)
       for(let k=0;k<=32;k++){
         const x=door.hx+door.dx*door.w*k/32,s=door.hs+door.ds*door.w*k/32
         for(const [id,type,u,v,w,h] of nav.fit28){
           if(id===name)assert(Math.abs(x-u)>w/2+.04||Math.abs(s-v)>h/2+.04,[name,type,k,j])
         }
       }
     }
     sweeps++
     if(name===bath)continue
     const pair=sys.leaves.filter(t=>t.label===name+' wardrobe')
     assert.equal(pair.length,2)
     const furniture=nav.fit28.filter(([id,type])=>id===name&&type!=='Press')
     sys.set(pair[0],true)
     for(let j=0;j<30;j++){
       sys.advance(1/60)
       for(const leaf of pair)for(let k=0;k<=32;k++){
         const x=leaf.hx+leaf.dx*leaf.w*k/32,s=leaf.hs+leaf.ds*leaf.w*k/32
         for(const [,type,u,v,w,h] of furniture)
           assert(Math.abs(x-u)>w/2+.04||Math.abs(s-v)>h/2+.04,[name,'press',type,k,j])
       }
     }
     assert(pair.every(d=>d.progress===1))
     presses+=pair.length
     sys.set(pair[0],false)
     sys.advance(1)
     assert(nav.upper29.includes(name))
     const beds=nav.fit28.filter(([id,type])=>id===name&&type==='Bed')
     assert.equal(beds.length,2)
     for(const [j,[,,x,s,w,h]] of beds.entries())assert(h===1.97&&w===(j&&i===4?.70:.84))
     for(const o of nav.cabinLights.filter(o=>o.room===name))
       assert(o.s-o.w>start+.05&&o.s+o.w<end-.05)
   }
   // Follow the alley on foot with the opposite entrances open too.
   for(const [i,door] of doors.entries())for(const speed of [1,3,6]){
     const station=i<2?18.99:(a+b)/2
     const inside=door.s+(i===2||i===3?-1:1)*1.15
     const p={x:hand*5.8,y:-station,level:'C'}
     for(const [x,s] of [[door.x,station],[door.x,inside],[door.x,station],[hand*5.8,station]]){
       const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(t*60)
       for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),t/steps,speed)
       assert(p.level==='C'&&clear(p.x,p.y,'C')&&Math.hypot(x-p.x,s+p.y)<.001,[door.label,x,s,p.x,-p.y])
       legs++
     }
   }
 }
}finally{useDoorCollision(null)}
console.log(sweeps,'door sweeps,',presses,'wardrobe sweeps and',legs,'alley and bedroom legs passed')

// A door can still function while the review schedule points to the old
// threshold. Compare every registered position, including the open alleys.
const links=new Map(atlas.links.map(l=>[l.id,l]))
const openings=readFileSync('docs/spaces/openings53.csv','utf8').trim().split('\n').slice(1)
for(const line of openings){
 const [id,,deck,s,x]=line.split(',',5)
 assert.deepEqual(links.get(id)?.points[0].slice(0,3),[deck,+s,+x],id)
}
console.log(openings.length,'opening positions match the atlas')
