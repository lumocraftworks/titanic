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
 for(const hand of [-1,1])for(const i0 of [0,1]){
   const side=hand<0?'Port':'Starboard'
   const branch=side+' branch '+((hand<0?18:19)+i0*6)
   const aft=(hand<0?20:21)+i0*6
   const bath=side+' bath and WC '+aft
   const [,a,b]=room(branch)
   assert.deepEqual([a,b],i0?[40.38,41.42]:[34,35])
   const group=['C-'+aft,bath,'C-'+(aft+2),'C-'+(aft+4)]
   const ids=(hand<0?[444,445,449,448]:[447,446,450,451]).map(n=>'X'+(n+8*i0))
   const doors=group.map(name=>sys.leaves.find(d=>d.label===name&&d.kind==='room'))
   for(const [i,name] of group.entries()){
     const [,start,end]=room(name)
     const station=i<2?a:b
     assert.equal(i<2?end:start,station)
     const door=doors[i]
     assert(Math.abs(door.s-station)<1e-5)
     const link=atlas.links.find(l=>l.name===name&&l.points[0][0]==='C')
     assert.equal(link.id,ids[i])
     assert.deepEqual(link.spaces.slice().sort(),[space(name).id,space(branch).id].sort())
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
     if(name===bath){
       assert.deepEqual(nav.fit28.filter(r=>r[0]===name).map(r=>r[1]).sort(),['Basin','Bath','WC'])
       continue
     }
     const pair=sys.leaves.filter(t=>t.label===name+' wardrobe')
     assert.equal(pair.length,i0&&i>=2?0:2)
     if(pair.length){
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
     }
     assert(nav.upper29.includes(name))
     const beds=nav.fit28.filter(([id,type])=>id===name&&type==='Bed')
     assert.equal(beds.length,2)
     for(const [,,,,w,h] of beds)assert(Math.max(w,h)===1.97&&Math.min(w,h)===(i0&&i===3?.75:.84))
     for(const o of nav.cabinLights.filter(o=>o.room===name))
       assert(o.s-o.w>start+.05&&o.s+o.w<end-.05)
   }
   // Follow the alley on foot with the opposite entrances open too.
   for(const [i,door] of doors.entries())for(const speed of [1,3,6]){
     const station=(a+b)/2
     const inside=door.s+(i<2?-1:1)*1.15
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

// The two lights no longer counted in check-78 belong to the passage.
for(const hand of [-1,1]){
 const pane=nav.cabinLights.find(o=>o.hand===hand&&o.s===40.9)
 assert.equal(pane.room,hand<0?'Port branch 24':'Starboard branch 25')
}
assert.equal(nav.cabinLights.length,170)
