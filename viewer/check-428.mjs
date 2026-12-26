import archived from './branch439-baseline.json' with {type:'json'}
// E-1 through E-8. Test the current walk and preserve the 428 drawing.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,views,shortcuts,floor,move,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const banks=[nav.eBranch413,nav.eBranch428],turns=nav.eReturns428
assert.deepEqual(banks.map(b=>b[0]),[19.90,28.10])
const rooms=[...nav.lowerRooms.slice(319,323),...nav.lowerRooms.slice(127,131)]
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=rooms.map(r=>sys.leaves.find(l=>l.label===r[5]))
const paths=banks.flatMap(([axis])=>nav.lowerPaths.filter(p=>p[0][0]===6.85&&p[0][1]===axis))
assert.equal(paths.length,8)
assert.equal(nav.fit416.filter(b=>b[7]).length,7)
const buf=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
scene.updateMatrixWorld(true)
const skin=scene.children.filter(o=>['shell.deck','shell.chalk'].includes(o.userData.name))
for(const o of skin){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
}
const hit=(x,t,h,dx,dy,ds,n)=>new Raycaster(new Vector3(x,floor(x,-t,'E')+h,t),new Vector3(dx,dy,ds),0,n).intersectObjects(skin,false)[0]
let walls=0,sections=0,walks=0,approaches=0
for(const [i,[u,v,R]] of turns.entries()){
 const sign=Math.sign(v-u),light=paths[2*i+2].at(-1)[1]
 near(Math.abs(v-u),.9)
 for(const h of [.18,1.15,1.90]){
   for(let j=0;j<=16;j++){
     const f=j/17,t=u+(v-u)*f,x=9.62+.38*f
     near(hit(8.8,t,h,1,0,0,2).point.x,x-.037)
     near(hit(10.65,t,h,-1,0,0,2).point.x,x+.037)
     assert(!clear(x,-t,'E'))
     walls+=2
   }
   for(let x=10.2;x<R-.21;x+=.17){
     near(hit(x,light,h,0,0,-sign,1).point.z,v+sign*.037)
     walls++
   }
 }
 // The 444 case now occupies the original turn at x=8.57.
 assert(!clear(8.57,-light,'E'))
 for(let x=9.39;x<=11.61;x+=.05){
   assert(clear(x,-light,'E'))
   near(hit(x,light,.10,0,-1,0,.20).distance,.10,.006)
   near(hit(x,light,.10,0,1,0,2.5).distance,2.28,.006)
   sections++
 }
}
// The disputed E-3/E-5 opening remains a solid division on both sides.
for(let x=7.88;x<11.75;x+=.17)for(const dir of [-1,1]){
 near(hit(x,24-dir*.20,1.45,0,0,dir,.45).point.z,24-dir*.037)
 assert(!clear(x,-24,'E'));walls++
}
const starts=[[[0,14.32,'E'],[6.85,14.32,'E']],[[6.85,35.0275,'E']],[[6.85,51.95,'E']],
 [[6.9771,9.98,'U'],[6.9771,14.32,'E'],[6.85,14.32,'E']]]
useDoorCollision(sys.blocks)
try{
 for(const [axis,a,b] of banks){
   near(b-a,.8)
   for(let i=0;i<=300;i++)assert(clear(6.85+i*.015,-axis,'E'))
 }
 for(const code of ['EBRANCH413','EBRANCH428','ELIGHT428']){
   const [,x,y,,,k]=views[shortcuts.indexOf(code)]
   assert(k==='E'&&clear(x,y,k))
 }
 for(const [i,d] of doors.entries()){
   assert.equal(d.label,'E Deck · E-'+(i+1))
   const path=paths[i]
   near(d.x,path[1][0])
   near(path.at(-1)[1],[18.05,18.05,23.55,21.70,24.45,26.30,31.75,29.95][i])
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
console.log({walls,sections,approaches,walks})

// Reproduce the pre-440 plan with its original bed and door positions.
// All clearance and route probes above read the live export.
{
const nav=archived
const doors=rooms.map(r=>archived.doors.find(d=>d.label===r[5]))
const paths=archived.paths
const ink='#19384d',teal='#00645b',rust='#9c461d',grey='#e5e4da',paper='#faf9f2',mint='#c6e9dd'
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1140" height="810" viewBox="0 0 1140 810" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Two branches and three tandem daylight passages</title>\n'+
 '<desc id="desc">Eight cabins with fifteen lower beds and seven upper positions. E-3, E-5 and E-7 turn around neighbouring rooms to reach their own lights.</desc>\n'+
 '<rect width="1140" height="810" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
const X=t=>60+(t-15.7656)*61,Y=x=>146+(x-6.18)*61
function text(x,y,t,size=16,color=ink,bold=false,anchor='start'){
 svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+(bold?700:400)+'" text-anchor="'+anchor+'">'+t+'</text>\n'
}
function rect(a,b,l,r,color,stroke='none'){
 svg+='<rect x="'+X(a)+'" y="'+Y(l)+'" width="'+(X(b)-X(a))+'" height="'+(Y(r)-Y(l))+'" fill="'+color+'" stroke="'+stroke+'"/>\n'
}
function line(p,color=ink,w=3,dash='none'){
 svg+='<polyline points="'+p.map(([s,x])=>X(s)+','+Y(x)).join(' ')+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-dasharray="'+dash+'"/>\n'
}
text(50,52,'E Deck    /    How the inner rooms reach daylight',30,ink,true)
text(50,90,'Bow to the left    ·    Starboard below    ·    Metres aft of the forecastle break    ·    White Star sheet 004',17,teal)
const start=rooms[0][1],end=rooms[6][2]
rect(start,end,6.18,7.52,mint)
rect(start,20.30,7.52,11.68,grey)
rect(20.30,24,7.52,12.057,grey)
rect(24,end,7.52,12.35,grey)
line([[start,6.18],[end,6.18]])
line([[start,7.52],[start,11.68],[20.3,11.68],[20.3,12.057],[24,12.057],[24,12.35],[end,12.35],[end,7.52]])
line([[start,9.27],[19.5,9.27]])
line([[24,7.52],[24,12.35]])
line([[start,7.52],[19.5,7.52]])
line([[20.3,7.52],[27.7,7.52]])
line([[28.5,7.52],[end,7.52]])
text(X(16.08),Y(6.94),'Starboard alley',16,teal,true)
for(const [axis,a,b] of banks){
 rect(a,b,7.52,axis<24?11.68:12.35,mint)
 text(X(axis),Y(6.70),axis.toFixed(2)+' m',15,teal,true,'middle')
 for(const t of [a,b]){
   let prev=7.52
   for(const p of doors.filter(leaf=>Math.abs(leaf.s-t)<.001)){
     line([[t,prev],[t,p.x-p.w/2]])
     prev=p.x+p.w/2
     line([[t,p.hx],[t+Math.sign(t-axis)*p.w,p.hx]],rust,3)
   }
   line([[t,prev],[t,t<20?11.68:t<24?12.057:12.35]])
 }
}
for(const [i,[u,v,r]] of turns.entries()){
 const door=doors[2*i+2]
 line([[door.s,9.62],[u,9.62],[v,10],[v,r]])
}
for(const [id,n,x,s,w,h,,up] of nav.fit416){
 rect(s-h/2,s+h/2,x-w/2,x+w/2,'#ffffff',teal)
 if(up)rect(s-h/2,s+h/2,x-w/2,x-w/2+.10,rust)
 text(X(s),Y(x)+(up?9:5),id+'   /   '+(up?'1 + 2':n),14,ink,true,'middle')
}
for(const [i,path] of paths.entries())line(path.map(([x,t])=>[t,x]),teal,2.5,i%2?'5 3':'none')
for(const t of [16.25,18.05,19.9,21.7,23.55,24.45,26.3,28.1,29.95,31.75]){
 const x=t<20.3?11.68:t<24?12.057:12.35
 line([[t-.14,x],[t+.14,x]],t===16.25?rust:'#2479ad',6)
 text(X(t),Y(x)+26,t.toFixed(2),14,t===16.25?rust:ink,false,'middle')
}
text(60,602,'Follow the green paths',20,teal,true)
text(60,634,'E-3, E-5 and E-7 turn behind the outer beds to reach',17)
text(60,659,'the side lights at 23.55, 24.45 and 31.75 m.',17)
text(60,684,'The division at 24.00 m stays closed.',17)
text(613,602,'Read the berth numbers',20,teal,true)
text(613,634,'A brown edge marks position 2 above position 1.',17)
text(613,659,'The folding mechanism in E-1 is inferred.',17)
text(613,684,'The 16.25 m light remains unassigned.',17)
line([[start,16.23],[start+1,16.23]],ink,4)
text(X(start+1.2),Y(16.23)+5,'1 metre',15)
text(613,765,'428    /    Love collection L2021.003.002    ·    Model fit',15,teal,true)
svg+='</g></svg>\n'
const file='docs/plan-428.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
}
