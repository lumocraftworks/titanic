// Study 409. Run after Blender and atlas exports from the repository root.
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
const [level,fore,s,L,R,label]=nav.lowerRooms[318]
const gate=link('X827')
const x=gate.points[0][2]
assert.equal(level,'E')
assert.equal(gate.name,label)
assert.deepEqual(room('E089').box,[fore,s,L,R])
assert.deepEqual(gate.spaces,['E010','E089'])
assert.deepEqual(room('E089').access,['X827'])
assert.deepEqual(link('X1748').spaces,['E009','E010'])
assert.deepEqual(link('X826').points,[['E',12.96,-8]])
assert.deepEqual(room('E088').access,['X102','X103'])
assert.equal(room('E009').returnBox[1],fore)
assert.equal(room('E009').box[3],L)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const [door]=sys.leaves.filter(d=>d.label===label)
near(door.x,x);near(door.s,s);near(door.w,gate.width-.035)
near(door.z,floor(x,-s,'E'))
const ports=JSON.parse(readFileSync('exterior/openings.json')).starboard.ports
 .filter(([t,z])=>fore<t&&t<s&&z>-8&&z< -6)
assert.deepEqual(ports.map(p=>p[0]),[10.70,10.75,12.55])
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
   if(b.min.y> -5||b.max.y< -10||b.min.z>16||b.max.z<9)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   fixed.push(o)
 })
}
group.updateMatrixWorld(true)
const parts=fixed.concat(group.children)
const ray=(p,d,n)=>new Raycaster(new Vector3(...p),new Vector3(...d),0,n).intersectObjects(parts,false)[0]
const hit=(X,S,h,dx,ds,n)=>ray([X,floor(X,-S,'E')+h,S],[dx,0,ds],n)
let windows=0,sections=0,walls=0,walks=0
for(const [t,h,D] of ports){
 const z=floor(0,-t,'E')-q.levels.E+h
 for(const d of [-1,1])for(const [u,v] of [[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2]]){
   const pane=ray([d>0?10.30:12.3,z+D*v,t+D*u],[d,0,0],2)
   assert(pane?.object.userData.name?.includes('Lights.glass'),[t,h,d,u,v,pane?.object.userData.name])
   windows++
 }
 for(const [u,v] of [[.75,0],[-.75,0],[0,.75],[0,-.75]]){
   const frame=ray([10.30,z+D*v,t+D*u],[1,0,0],1.1)
   assert(frame,[t,h,u,v])
   near(frame.point.x,R)
   walls++
 }
}
for(let i=0;i<28;i++)for(let j=0;j<22;j++){
 const X=8.08+i*.10,T=10.48+j*.10
 const p=[X,floor(X,-T,'E')+.1,T]
 const foot=ray(p,[0,-1,0],.2),head=ray(p,[0,1,0],2.5)
 assert(foot&&head,[X,T])
 near(foot.distance,.10,.005)
 near(head.distance+foot.distance,2.38,.005)
 sections++
}
for(const h of [.18,1.15,1.9]){
 for(const X of [8.22,9.75,10.68]){
   near(hit(X,11.35,h,0,-1,2).point.z,fore+.037)
   near(hit(X,11.35,h,0,1,2).point.z,s-.037)
   // The port reservation is independent and still closed.
   near(hit(-X,14.32,h,0,-1,2).point.z,s+.037)
   walls+=3
 }
 for(const T of [10.6,11.5,12.35]){
   near(hit(8.27,T,h,-1,0,.7).point.x,L+.04)
   walls++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const k of [-1,1]){
   assert.equal(sys.target({x,z:s-k*.67,y:door.z+1.54},{x:0,z:k},'E'),door)
   const panel=hit(x,s-k*.55,1.35,0,k,1)
   assert(panel?.object.name.includes('LowerLeaf'),panel?.object.name)
 }
 const [,X,Y,,,K]=views[shortcuts.indexOf('EGANGWAY409')],T=-Y
 assert(K===level&&X>L&&X<R&&T>fore&&T<s&&clear(X,-T,K))
 assert(!clear(x,-s,'E'))
 sys.set(door,true);sys.advance(1);sys.sync(group)
 near(door.ds,-1)
 assert(!sys.set(door,false,{x,z:s}))
 for(const h of [.12,1,1.88])for(const u of [-.18,0,.18])
   assert(!hit(x+u,13.7,h,0,-1,2.60))
 const branches=[[[0,14.32,'E']],[[11.02,14.32,'E']],[[6.85,23.27,'E'],[6.85,14.32,'E']],
   ...[5.7029,6.9771].map(u=>[[u,9.98,'U'],[u,14.32,'E']])]
 const routes=branches.map(p=>[...p,[x,14.32,'E'],[x,11.32,'E'],[10.56,11.32,'E']])
 routes.push([[0,14.32,'E'],[4.43,14.32,'E'],[4.43,12.96,'E'],[4.43,9.55,'E'],[4.43,6.29,'E']])
 for(const path of routes)for(const speed of [1,3,6])for(const reverse of [false,true]){
   const points=reverse?[...path].reverse():[...path]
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
 sys.set(door,false);sys.advance(1);sys.sync(group)
 assert(!clear(x,-s,'E'))
}finally{useDoorCollision(null)}
console.log({walks,sections,walls,windows})

// Plan on the left, starboard lining elevation on the right.
const ink='#16394d',paper='#fbf9f2',teal='#026760',green='#c9e8de',brown='#9d4f20',grey='#dedfd9'
const X=u=>50+66*(u-3.8),Y=t=>147+(t-9)*66
const f=n=>n.toFixed(2)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1090" height="694" viewBox="0 0 1090 694" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">The starboard compartment beside the forward gangway</title>\n'+
 '<desc id="desc">Plan and elevation. The room opens from the cross passage and has three shell lights. Access to the lavatories stays inboard of both stair lanes.</desc>\n'+
 '<rect width="1090" height="694" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
function line(points,col=ink,size=2,dash='none'){
 svg+='<polyline stroke="'+col+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'" fill="none" points="'+points.map(([x,t])=>f(X(x))+','+f(Y(t))).join(' ')+'"/>\n'
}
function rect(l,r,u,v,color,edge='none'){
 svg+='<rect x="'+f(X(Math.min(l,r)))+'" y="'+f(Y(u))+'" width="'+f(Math.abs(l-r)*66)+'" height="'+f((v-u)*66)+'" fill="'+color+'" stroke="'+edge+'"/>\n'
}
function txt(u,v,t,size=16,color=ink,anchor='middle',bold=false){
 svg+='<text x="'+f(u)+'" y="'+f(v)+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+t+'</text>\n'
}
function caption(x,t,label,color=ink,size=16){txt(X(x),Y(t)+5,label,size,color,'middle',true)}
txt(39,47,'E Deck  ·  Beside the forward starboard gangway',31,ink,'start',true)
txt(39,83,'The comparative plan shows the entrance. The room’s use is unknown.',18,teal,'start')
txt(50,126,'PLAN   /   Bow above',16,ink,'start',true)
txt(625,126,'STARBOARD LINING   /   Bow left',16,ink,'start',true)
rect(3.81,L,9.08,15.24,'#eeebe4')
rect(L,11.42,s,15.6916,'#eeebe4')
rect(L,R,fore,s,green)
for(const u of [5.7029,6.9771]){
 rect(u-.6096,u+.6096,10.48,13.36,paper,ink)
 for(let j=1;j<14;j++){
   const t=10.48+2.88*j/14
   line([[u-.6096,t],[u+.6096,t]],'#a4ada8',1)
 }
}
line([[L,9.08],[L,13.5]])
line([[L,fore],[R,fore],[R,s]])
line([[L,s],[x-.43,s]])
line([[x+.43,s],[11.42,s],[11.42,15.69],[L,15.69],[L,15]])
line([[door.hx,s],[door.hx,s-door.w]],brown,4)
line(Array.from({length:25},(_,i)=>[door.hx+door.w*Math.cos(i*Math.PI/48),s-door.w*Math.sin(i*Math.PI/48)]),brown,1.5,'4 3')
line([[x,14.32],[x,11.32],[10.56,11.32]],teal,3)
line([[10.36,11.22],[10.56,11.32],[10.36,11.42]],teal,3)
line([[4.43,14.32],[4.43,9.37]],teal,3)
line([[4.32,9.56],[4.43,9.37],[4.54,9.56]],teal,3)
caption(6.24,9.51,'To washrooms',teal,15)
caption(6.33,9.99,'Stairs from D')
caption(6.27,13.88,'X1748  ·  Aisle',teal,14)
caption(9.45,10.81,'E089  ·  R36-319')
caption(10.2,13.44,'X827',brown)
caption(9.61,15.04,'Cross passage')
line([[3.81,15.99],[4.81,15.99]],ink,3)
caption(5.25,15.99,'1 m')
const scale=141,U=t=>625+(t-fore)*scale,V=h=>502-h*scale
svg+='<rect x="625" y="'+f(V(2.38))+'" width="'+f((s-fore)*scale)+'" height="'+f(2.38*scale)+'" fill="'+green+'" stroke="'+ink+'"/>\n'
for(const [t,h,D] of ports){
 const z=h+floor(0,-t,'E')-q.levels.E-floor(R,-t,'E')
 for(const [r,c] of [[D*.5,ink],[D*.395,paper]])
   svg+='<circle cx="'+f(U(t))+'" cy="'+f(V(z))+'" r="'+f(scale*r)+'" fill="'+c+'"/>\n'
 txt(U(t),V(z)+D*scale/2+22,t.toFixed(2)+' m',14,ink,'middle',true)
}
txt(625,537,'Labels give stations aft of the forecastle break.',16,ink,'start')
txt(625,566,'Three existing shell lights share the new lining.',16,ink,'start')
txt(39,658,'Door centre, swing, room limits and porthole returns are fitted estimates. The port arrangement differs.',17,ink,'start')
svg+='</g></svg>\n'
const file='docs/plan-409.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
