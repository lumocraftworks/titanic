// Study 413. Run after Blender and atlas exports from the repository root.
import archived from './branch420-baseline.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Group,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {shortcuts,views,nav,q,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const room=id=>atlas.spaces.find(r=>r.id===id)
const link=id=>atlas.links.find(t=>t.id===id)
const [s,c,d,jog]=nav.eBranch413
const rooms=nav.lowerRooms.slice(319,323)
const fore=rooms[0][1],aft=rooms[2][2],L=rooms[0][3],R=rooms[1][4]
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=rooms.map(r=>sys.leaves.find(l=>l.label===r[5]))
assert.equal(link('X1068').kind,'review')
assert.deepEqual(link('X1752').spaces,['E016','E090'])
assert.deepEqual(link('X1757').spaces,['E016','E042'])
assert.equal(room('E042').box[0],27.70)
for(const [i,[k,a,b,l,r,name]] of rooms.entries()){
 const id='E09'+(i+1)
 assert.equal(name,'E Deck · E-'+(i+1))
 assert.equal(k,'E')
 assert.deepEqual(room(id).box,[a,b,l,r])
 const gate=link('X'+(1753+i)),door=doors[i]
 assert.deepEqual(gate.spaces,['E090',id])
 near(door.s,i<2?c:d);near(door.x,gate.points[0][2])
 near(door.z,floor(door.x,-door.s,k));near(door.w,gate.width-.035)
}
const ports=JSON.parse(readFileSync('exterior/openings.json')).starboard.ports
 .filter(([u,z])=>fore<u&&u<d&&z>-8&&z< -6)
assert.deepEqual(ports.map(p=>p[0]),[16.25,18.05,19.9])
const group=new Group(),fixed=[]
for(const area of ['shell','well','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+area+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const id=o.userData.name??''
   if(/\.(Detail\.DoorTrim\.)?LowerLeaf\./.test(id)&&sys.bind(group,id,o.geometry,o.material))return
   o.geometry.computeBoundingBox()
   const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(b.min.y> -5||b.max.y< -10||b.min.z>24.5||b.max.z<14)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   fixed.push(o)
 })
}
group.updateMatrixWorld(true)
const parts=fixed.filter(o=>!o.userData.name?.includes('.Berth416.')).concat(group.children)
const structure=parts.filter(o=>!/[.]E44[1246]/.test(o.userData.name))
const ray=(p,d,n,targets=parts)=>new Raycaster(new Vector3(...p),new Vector3(...d),0,n).intersectObjects(targets,false)[0]
const hit=(X,S,h,dx,ds,n,targets=structure)=>ray([X,floor(X,-S,'E')+h,S],[dx,0,ds],n,targets)
let windows=0,sections=0,walls=0,walks=0
for(const [t,h,D] of ports){
 const i=q.sheer.findIndex(([u])=>t<u)
 const [a,y]=q.sheer[i-1],[b,z]=q.sheer[i]
 const Z=h+y+(t-a)*(z-y)/(b-a)
 assert(Number.isFinite(Z))
 for(const k of [-1,1])for(const [u,v] of [[0,0],[.18,0],[-.18,0],[0,.18],[0,-.18]]){
   const pane=ray([k>0?11:13.1,Z+D*v,t+D*u],[k,0,0],2)
   assert(pane?.object.userData.name?.includes('Lights.glass'),[t,h,k,u,v,pane?.object.userData.name])
   windows++
 }
}
for(const [,a,b,l,r] of [...rooms,['E',c,d,L,R]]){
 for(let X=l+.18;X<r-.18;X+=.13)for(let T=a+.17;T<b-.16;T+=.13){
   // Probe walls, floor and overhead independently of the E Deck furniture.
   // Check 416 separately measures the assembled beds and walkable aisles.
   if(!clear(X,-T,'E')&&![...nav.fit416,...nav.fit441,...nav.fit442,...nav.fit444,...nav.fit446].some(([,,x,t,w,h])=>Math.abs(X-x)<w/2+.21&&Math.abs(T-t)<h/2+.21))continue
   const p=[X,floor(X,-T,'E')+.1,T]
   const foot=ray(p,[0,-1,0],.2,structure),head=ray(p,[0,1,0],2.65,structure)
   assert(foot&&head,[X,T])
   near(foot.distance,.10,.006)
   near(head.distance+foot.distance,2.38,.006)
   sections++
 }
}
assert(sections>650,sections)
const [[u,l],[v,r]]=jog
for(const h of [.18,1.15,1.9]){
 for(let i=0;i<=12;i++){
   const T=u+(v-u-.045)*i/12,X=l+(r-l)*(T-u)/(v-u)
   near(hit(8.8,T,h,1,0,2).point.x,X-.037)
   near(hit(10.65,T,h,-1,0,2).point.x,X+.037)
   assert(!clear(X,-T,'E'))
   walls+=2
 }
 near(hit(10.76,14.32,h,0,1,2).point.z,15.6916)
 near(hit(10.76,16.85,h,0,-1,2).point.z,fore)
 near(hit(10.76,22.0,h,0,1,2).point.z,v-.037)
 near(hit(10.76,23.60,h,0,1,1).point.z,aft-.037)
 walls+=4
}
useDoorCollision(sys.blocks)
try{
 const [,X,Y,,,K]=views[shortcuts.indexOf('EBRANCH413')]
 assert(K==='E'&&X===6.85&&Y===-s&&clear(X,Y,K))
 for(const door of doors){
   const {x,s:t}=door
   assert(!clear(x,-t,'E'))
   for(const k of [-1,1]){
     assert.equal(sys.target({x,z:t-k*.37,y:door.z+1.54},{x:0,z:k},'E'),door)
     const panel=hit(x,t-k*.36,1.35,0,k,.78)
     assert(panel?.object.name.includes('LowerLeaf'),panel?.object.name)
   }
 }
 const branches=[[[0,14.32,'E'],[6.85,14.32,'E']],[[6.85,23.27,'E']],[[6.85,51.95,'E']],
   [[6.9771,9.98,'U'],[6.9771,14.32,'E'],[6.85,14.32,'E']]]
 for(const all of [false,true])for(const door of doors){
   const {x,s:t}=door
   for(const p of doors)sys.set(p,p===door||all)
   sys.advance(1);sys.sync(group)
   near(door.ds,t===doors[0].s?-1:1)
   assert(!sys.set(door,false,{x,z:t}))
   for(const h of [.12,1,1.86])for(const off of [-.18,0,.18])
     assert(!hit(x+off,s,h,0,door.ds,1.5,parts))
   for(const path of branches)for(const speed of [1,3,6])for(const reverse of [false,true]){
     const approach=nav.lowerPaths.find(p=>p[0][0]===6.85&&p[0][1]===s&&p[1][0]===Math.round(x*1000)/1000&&
       (p[2][1]<s)===(t<s))
     const points=[...path,...approach]
     if(reverse)points.reverse()
     const [X,S,level]=points.shift(),pos={x:X,y:-S,level}
     assert(clear(X,-S,level))
     const [endX,endS,endLevel]=points.at(-1)
     for(let i=0;points.length;i++){
       sys.advance(1/35)
       const result=stepRoute(pos,points,1/35,speed,sys)
       assert(i<2000&&!result.to&&!result.blocked,JSON.stringify({pos,points,speed}))
     }
     assert.equal(pos.level,endLevel)
     near(pos.x,endX);near(-pos.y,endS)
     walks++
   }
 }
}finally{useDoorCollision(null)}
console.log({walks,sections,walls,windows})

// Sheet 004. The four printed light centres are approximate photo readings.
const columns=[815,730,653,557],stations=ports.map(p=>p[0]).concat(21.70)
const mean=a=>a.reduce((t,x)=>t+x,0)/a.length
const cx=mean(columns),cs=mean(stations)
const slope=mean(columns.map((x,i)=>(x-cx)*(stations[i]-cs)))/mean(columns.map(x=>(x-cx)**2))
const project=x=>cs+slope*(x-cx)
near(project(724),18.223)
near(project(848),15.576)
assert(Math.max(...columns.map((x,i)=>Math.abs(project(x)-stations[i])))<.163)
// Reproduce the published study 420 drawing with its contemporary inputs.
// The geometry and route checks above always exercise the current export.
{
const nav=archived
const rooms=Object.values(nav.lowerRooms).slice(-4)
const doors=doorSystem(nav.leaves,[],nav.obstacles).leaves.filter(d=>d.label.startsWith('E Deck · E-'))
const [s,c,d,jog]=nav.eBranch413
const [[u,l],[v,r]]=jog
const aft=rooms[2][2]
const ink='#16394d',paper='#fbf9f2',teal='#026760',green='#c9e8de',brown='#9d4f20',grey='#e7e5dc'
const X=x=>51+(x-6.18)*80,Y=t=>145+(t-14.45)*80
const f=n=>n.toFixed(2)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="810" viewBox="0 0 1050 810" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">The four forward cabins on E Deck</title>\n'+
 '<desc id="desc">A single branch connects E-1 through E-4 to the starboard alley. E-3 and E-4 share a sloping return. The gangway wall is solid.</desc>\n'+
 '<rect width="1050" height="810" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
function line(points,col=ink,size=2,dash='none'){
 svg+='<polyline stroke="'+col+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'" fill="none" points="'+points.map(([x,t])=>f(X(x))+','+f(Y(t))).join(' ')+'"/>\n'
}
function rect(l,r,u,v,color,edge='none'){
 svg+='<rect x="'+f(X(Math.min(l,r)))+'" y="'+f(Y(u))+'" width="'+f(Math.abs(l-r)*80)+'" height="'+f((v-u)*80)+'" fill="'+color+'" stroke="'+edge+'"/>\n'
}
function txt(u,v,t,size=16,color=ink,anchor='middle',bold=false){
 svg+='<text x="'+f(u)+'" y="'+f(v)+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+t+'</text>\n'
}
function caption(x,t,label,color=ink,size=16){txt(X(x),Y(t)+5,label,size,color,'middle',true)}
txt(40,49,'E Deck  ·  The first four cabins on the starboard alley',30,ink,'start',true)
txt(40,88,'Bow above    /    Starboard to the right    /    Stations in metres aft of the forecastle break',17,teal,'start')
rect(L,R,fore,aft,grey)
rect(6.18,L,15.7,aft,green)
rect(L,R,c,d,green)
line([[6.18,aft],[6.18,15.7],[L,15.7],[L,c]])
line([[L,d],[L,aft],[R,aft],[R,fore],[L,fore]])
line([[rooms[0][4],fore],[rooms[0][4],c]])
line([[l,d],[l,u],[r,v],[r,aft]])
line([[6.4,15.7],[7.3,15.7]],brown,4)
caption(6.85,15.29,'X1744',brown)
caption(9.59,15.04,'Forward cross passage')
caption(9.59,15.40,'Solid wall at X1068',brown,15)
for(const y of [c,d]){
 let prev=L
 for(const door of doors.filter(p=>Math.abs(p.s-y)<.001)){
   const dir=y<s?-1:1
   line([[prev,y],[door.x-(door.w+.035)/2,y]])
   prev=door.x+(door.w+.035)/2
   line([[door.hx,y],[door.hx,y+dir*door.w]],brown,3)
   line(Array.from({length:16},(_,i)=>[door.hx+door.ux*door.w*Math.cos(i*Math.PI/30),y+dir*door.w*Math.sin(i*Math.PI/30)]),brown,1.2,'4 3')
 }
 line([[prev,y],[R,y]])
}
for(const [i,[x,y]] of [[8.40,16.25],[10.45,16.25],[8.56,20.14],[10.67,20.14]].entries()){
 caption(x,y,'E-'+(i+1),ink,22)
 caption(x,y+.39,'X'+(1753+i),brown,14)
}
line([[6.85,16.2],[6.85,s],[10.95,s]],teal,3)
line([[10.79,s-.09],[10.95,s],[10.79,s+.09]],teal,3)
caption(6.85,18.58,'X1752',teal,14)
for(const [t,,D] of ports){
 line([[R,t-D/2],[R,t+D/2]],'#1683b8',7)
 txt(X(R)+13,Y(t)+5,t.toFixed(2),14,ink,'start')
}
line([[6.18,22],[7.18,22]],ink,3)
caption(7.55,22,'1 m')
const note=(v,t,size=17,color=ink,bold=false)=>txt(605,v,t,size,color,'start',bold)
note(175,'One branch, four entrances',23,ink,true)
note(216,'The White Star plan places E-1 and E-3')
note(243,'inboard, with E-2 and E-4 at the hull.')
note(270,'The angled return follows the printed')
note(297,'division between the after cabins.')
note(366,'Three existing lights',23,ink,true)
note(406,'The middle light aligns with the branch.')
note(433,'The short stroke at its end could indicate')
note(460,'a recess. Its treatment remains uncertain.')
note(532,'Branch centre',23,ink,true)
note(573,'18.22 m    White Star photo fit')
note(601,'19.30 m    Comparative stair fit')
note(629,s.toFixed(2)+' m    Study 420 fit',17,teal,true)
note(694,'Door widths and swings are estimates.',16,brown)
note(721,'The hull openings have stayed in place.',16,brown)
svg+='</g></svg>\n'
const file='docs/plan-413.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
}
