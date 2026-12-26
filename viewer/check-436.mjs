import archived from './branch439-baseline.json' with {type:'json'}
// Four interlocking cabin pairs at the next two starboard E branches.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,move,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const banks=nav.eBranch436,turns=nav.eReturns436
assert.deepEqual(banks,[[36.35,35.95,36.75],[44.55,44.15,44.95]])
assert.deepEqual(turns,[[33.87,32.97,12.35],[38.83,39.73,12.35],[42.07,41.17,12.35],[47.03,47.93,12.35]])
const ids=[132,133,134,135,136,324,325,326],numbers=[9,10,16,17,18,19,20,21]
const lights=[32.70,34.50,40.,38.15,40.90,42.75,48.25,46.40]
const rooms=ids.map(id=>nav.lowerRooms[id-1])
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=rooms.map(r=>sys.leaves.find(l=>l.label===r[5]))
const paths=banks.flatMap(([axis])=>nav.lowerPaths.filter(p=>p[0][0]===6.85&&p[0][1]===axis))
assert.equal(paths.length,8)
const parts=new Map()
for(const pack of ['shell','bridge']){
 const buf=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const n=o.userData.name
   if(!o.isMesh||!/^shell\.(chalk|deck|LowerLeaf\.deck)$|^bridge\.(FixedJamb\.LowerLeaf|Berth436)\./.test(n))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   parts.set(n,o)
 })
}
let probes=0,walks=0,approaches=0
const wall='shell.chalk',deck='shell.deck'
function ray(n,x,s,h,dx,dy,ds,target,tol=.002){
 const r=new Raycaster(new Vector3(x,floor(x,-s,'E')+h,s),new Vector3(dx,dy,ds),0,target===undefined?.39:target+.05)
 r.firstHitOnly=true
 const hit=r.intersectObject(parts.get(n),false)[0]
 assert(hit&&(target===undefined||Math.abs(hit.distance-target)<tol),[n,x,s,h,hit?.distance,target])
 probes++
}
// Sample the slab and overhead, including narrow projections and openings.
for(let i=0;i<31;i++)for(let j=0;j<100;j++){
 const x=7.52+(i+.5)*4.83/31,s=32.225+(j+.5)*16.475/100
 ray(deck,x,s,.012,0,-1,0,.012,.006)
 const gate=doors.some(d=>Math.abs(d.s-s)<.045&&Math.abs(d.x-x)<(d.w+.035)/2)
 ray(wall,x,s,2,0,1,0,gate?.013:.38,.006)
}
for(const s of [35.0275,37.8925,40.7575,43.6225,46.4875]){
 assert(!clear(7.52,-s,'E'))
 // Keep the rail on the alley side and clear of the berth.
 ray(deck,7.30,s,.97,1,0,0,.111)
 assert(!new Raycaster(new Vector3(7.72,floor(7.72,-s,'E')+.97,s),new Vector3(-1,0,0),0,.158).intersectObject(parts.get(deck),false).length)
 for(const h of [.25,1.50,2.15])ray(wall,7.72,s,h,-1,0,0,.159)
}
for(const t of [32.225,40.45,48.70])for(const sign of [-1,1]){
 for(let x=7.89;x<(t===48.70?13.12:12.28);x+=.13)ray(wall,x,t+.17*sign,1.25,0,0,-sign,.133)
}
for(const [i,[u,v,R]] of turns.entries()){
 const sign=Math.sign(v-u),light=lights[2*i],end=[32.225,40.45,40.45,48.70][i]
 const door=doors[2*i].s
 for(const h of [.20,1.15,1.90]){
   for(let j=0;j<24;j++){
     const f=(j+.5)/24,t=u+(v-u)*f,x=9.62+.38*f
     for(const k of [-1,1])ray(wall,x+.16*k,t,h,-k,0,0,.123)
     assert(!clear(x,-t,'E'))
   }
   for(let x=10.2;x<R-.21;x+=.09)ray(wall,x,light,h,0,0,-sign,Math.abs(v-light)-.037)
 }
 // The 444 case now occupies the original turn at x=8.57.
 assert(!clear(8.57,-light,'E'))
 for(let x=9.39;x<=11.61;x+=.05)assert(clear(x,-light,'E'))
 // Two skirting courses and three cornice courses. Five sections per wall.
 for(const [h,d] of [[.07,.016],[.134,.021],[2.296,.016],[2.327,.024],[2.365,.033]]){
   for(let j=0;j<5;j++){
     const s=door+(end-door)*(j+.5)/5
     ray(deck,R-.20,s,h,1,0,0,.163-d)
     ray(deck,8.1+j*.9,end-.20*sign,h+floor(8.1+j*.9,-end,'E')-floor(8.1+j*.9,.20*sign-end,'E'),0,0,sign,.163-d)
   }
 }
}
assert.equal(nav.fit436.length,16)
let margin=Infinity
for(const [i,d] of doors.entries()){
 assert.equal(d.label,'E Deck · E-'+numbers[i])
 assert.deepEqual([d.ux,d.turn,d.w],[[1,1,.65],[-1,-1,.69],[1,-1,.69],[-1,1,.65]][i%4])
 const {x,s,w}=d
 for(const dir of [-1,1])for(const offset of [-w/2-.015,-.25,0,.25,w/2+.015]){
   for(const h of [.008,.18,1.35,1.97,1.99,2.005]){
     const n=h<.015?'bridge.FixedJamb.LowerLeaf.iron':h>1.975||Math.abs(offset)>w/2?'bridge.FixedJamb.LowerLeaf.chalk':'shell.LowerLeaf.deck'
     ray(n,x+offset,s-.19*dir,h+floor(x,-s,'E')-floor(x+offset,.19*dir-s,'E'),0,0,dir)
   }
 }
 let local=Infinity
 const frames=nav.fit436.filter(r=>r[0]==='E-'+numbers[i])
 assert.deepEqual(frames.map(([r,no,x,s,w,h,k,up])=>[no,w,h,k,up]),[[1,.741,1.974,1,true],[3,.741,1.974,-1,false]])
 for(const [,no,X,S,W,H,k,up] of frames){
   ray('bridge.Berth436.chalk',X,S,.70,0,-1,0,.137,.003)
   if(up)ray('bridge.Berth436.deck',X-W/2+.052,S,2.23,0,-1,0,.101,.004)
   for(let j=0;j<=90;j++){
     const a=d.turn*j*Math.PI/180,ux=d.ux*Math.cos(a),us=-d.ux*Math.sin(a)
     for(let m=0;m<=100;m++)for(const side of [-.025,.025]){
       const x=d.hx+m*d.w*ux/100+side*us,s=d.hs+m*d.w*us/100-side*ux
       local=Math.min(local,Math.hypot(Math.max(0,Math.abs(x-X)-W/2),Math.max(0,Math.abs(s-S)-H/2)))
     }
   }
 }
 // Study 440. E-19 keeps the original hinge beside the relocated frame.
 // Its sampled panel must clear 52 mm. Check-440 measures the actual handle.
 assert(local>(numbers[i]===19?.052:.075),[numbers[i],local])
 margin=Math.min(margin,local)
}
const starts=[[[0,14.32,'E'],[6.85,14.32,'E']],[[6.85,28.10,'E']],[[6.85,51.95,'E']],
 [[6.9771,9.98,'U'],[6.9771,14.32,'E'],[6.85,14.32,'E']]]
useDoorCollision(sys.blocks)
try{
 for(const [axis,a,b] of banks){
   near(b-a,.8)
   for(let i=0;i<=300;i++)assert(clear(6.85+i*.015,-axis,'E'))
 }
 for(const [i,d] of doors.entries()){
   const path=paths[i]
   near(d.x,path[1][0])
   near(path.at(-1)[1],lights[i])
   for(const p of doors)sys.set(p,false)
   sys.advance(1)
   for(const dir of [-1,1]){
     const eye={x:d.x,z:d.s+dir*.43,y:d.z+1.4}
     assert.equal(sys.target(eye,{x:0,z:-dir},'E'),d)
   }
   for(const all of [false,true]){
     for(const p of doors)sys.set(p,p===d||all)
     sys.advance(1)
     if(!all)for(const dir of [-1,1]){
       const a={x:d.x,y:-d.s+dir*.36,level:'E'}
       const results=[[0,dir*.44],[.30,0],[-.30,0]].map(([x,y])=>{
         const p={...a}
         move(p,x,y)
         if(Math.hypot(p.x-a.x-x,p.y-a.y-y)>.001)return false
         move(p,-x,-y)
         return p.level===a.level&&Math.hypot(p.x-a.x,p.y-a.y)<.001
       })
       assert(results.some(Boolean),[d.label,dir])
       if(dir===Math.sign(path[0][1]-d.s))assert(results[0])
       approaches++
     }
     for(const start of starts)for(const reverse of [false,true])for(const speed of [1,3,6]){
       const way=[...start,...path]
       if(reverse)way.reverse()
       const [x,s,level]=way.shift(),p={x,y:-s,level}
       const [X,S,K]=way.at(-1)
       for(let j=0;way.length;j++){
         sys.advance(1/35)
         const result=stepRoute(p,way,1/35,speed,sys)
         assert(j<3000&&!result.to&&!result.blocked,JSON.stringify({p,way}))
       }
       near(p.x,X);near(-p.y,S);assert.equal(p.level,K)
       walks++
     }
   }
 }
}finally{useDoorCollision(null)}
console.log({probes,walks,approaches,margin})

// Reproduce the pre-440 plan with its original bed and door positions.
// All clearance and route probes above read the live export.
{
const nav=archived
const doors=rooms.map(r=>archived.doors.find(d=>d.label===r[5]))
const ink='#19384d',teal='#00645b',rust='#9c461d',mint='#c6e9dd'
const start=32.225,end=48.70
const X=t=>60+(t-start)*62,Y=x=>120+(x-6.18)*62
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1140" height="710" viewBox="0 0 1140 710" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Two E Deck branches aft of E-8</title>\n'+
 '<desc id="desc">Eight rooms with sixteen lower beds, eight upper positions and two open passages. Narrow returns bring four inner rooms to the ship’s side.</desc>\n'+
 '<rect width="1140" height="710" fill="#faf9f2"/><g font-family="Arial,sans-serif">\n'
function text(x,y,t,size=16,color=ink,bold=false,anchor='start'){
 svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+(bold?700:400)+'" text-anchor="'+anchor+'">'+t+'</text>\n'
}
function rect(a,b,l,r,color,stroke='none'){
 svg+='<rect x="'+X(a)+'" y="'+Y(l)+'" width="'+(X(b)-X(a))+'" height="'+(Y(r)-Y(l))+'" fill="'+color+'" stroke="'+stroke+'"/>\n'
}
function line(p,color=ink,w=3,dash='none'){
 svg+='<polyline points="'+p.map(([s,x])=>X(s)+','+Y(x)).join(' ')+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-dasharray="'+dash+'"/>\n'
}
text(55,52,'E Deck    /    Eight cabins off two short passages',30,ink,true)
text(55,87,'Bow to the left    ·    Starboard below    ·    Metres aft of the forecastle break    ·    White Star sheet 004',17,teal)
rect(start,end,6.18,7.52,mint)
rect(start,end,7.52,12.35,'#e9e7dd')
text(X(32.56),Y(6.96),'Starboard alley',17,teal,true)
for(const t of [start,40.45,end])line([[t,7.52],[t,12.35]])
line([[start,12.35],[end,12.35]])
let prev=start
for(const [axis,a,b] of banks){
 rect(a,b,7.52,12.32,mint)
 line([[prev,7.52],[a,7.52]]);prev=b
 text(X(axis),Y(6.96),axis.toFixed(2)+' m',17,teal,true,'middle')
 for(const t of [a,b]){
   let from=7.52
   for(const d of doors.filter(d=>Math.abs(d.s-t)<.001)){
     line([[t,from],[t,d.x-d.w/2]])
     from=d.x+d.w/2
     line([[t,d.hx],[t+Math.sign(t-axis)*d.w,d.hx]],rust,3)
   }
   line([[t,from],[t,12.35]])
 }
}
line([[prev,7.52],[end,7.52]])
for(const [i,[u,v,r]] of turns.entries())line([[doors[2*i].s,9.62],[u,9.62],[v,10],[v,r]])
for(const [id,n,x,s,w,h,,up] of nav.fit436){
 rect(s-h/2,s+h/2,x-w/2,x+w/2,'white',teal)
 if(up)rect(s-h/2,s+h/2,x-w/2,x-w/2+.10,rust)
 text(X(s),Y(x)+(up?9:5),id+'   /   '+(up?'1 + 2':n),14,ink,true,'middle')
}
for(const t of [...lights,...banks.map(b=>b[0])]){
 line([[t-.14,12.35],[t+.14,12.35]],teal,9)
 text(X(t),Y(12.35)+29,t.toFixed(2),14,ink,false,'middle')
 const i=lights.indexOf(t)
 text(X(t),Y(12.35)+53,i<0?'passage':'E-'+numbers[i],15,teal,true,'middle')
}
text(55,607,'White frames show the lower beds. A rust strip marks the upper position. Short rust lines show open doors.',17,ink)
text(55,642,'The shape of the returns follows the plan. The precise bends, door hands and folded bed mechanisms are estimates.',17,ink)
text(55,675,'Study 436    ·    Model lining at 12.35 m from centreline    ·    Both passages have 726 mm clear width.',16,teal,true)
svg+='</g></svg>\n'
const diagram='docs/plan-436.svg'
if(process.argv.includes('--write'))writeFileSync(diagram,svg)
else assert.equal(readFileSync(diagram,'utf8'),svg)
}
