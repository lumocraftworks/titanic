// Study 401 · Run from the repository root after the model and atlas exports.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Group,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {guidance,nav,q,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {routes401} from './routes401.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const room=id=>atlas.spaces.find(r=>r.id===id)
assert.match(guidance({x:0,y:-14.32,level:'E'}),/cabins and lifts/)
assert.match(guidance({x:6.85,y:-15.7,level:'E'}),/starboard passage/)
const gate=atlas.links.find(t=>t.id==='X1744')
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const leaves=sys.leaves.filter(d=>d.study===401)
assert.equal(leaves.length,1)
const [door]=leaves
const [x,w]=q.passage.starboard,s=15.7
const fore=q.lower.afterPair[2],aft=21.52
const near=(u,v,t=.001)=>assert(Math.abs(u-v)<t,[u,v,t])
assert.deepEqual([gate.kind,gate.spaces,gate.points],['door',['E010','E016'],[['E',s,x,'E']]])
assert.equal(gate.name,door.label)
assert.equal(room('E010').box[1],s)
assert.deepEqual(room('E016').box,[s,55.9,6.18,7.52])
assert(!room('E088').returnBox)
assert.equal(room('E088').box[3],room('E016').box[2])
assert.deepEqual(room('E088').access,['X102','X103'])
assert.equal(door.level,'E')
near(door.x,x);near(door.s,s);near(door.w,gate.width-.035)
near(door.z,floor(x,-s,'E'));near(door.hx,x+door.w/2)
assert.equal(door.turn,-1)
assert(!clear(5.95,-18,'CourtE')&&!clear(6.18,-18,'E'))
const group=new Group(),fixed=[]
for(const area of ['shell','well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+area+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const id=o.userData.name??''
   if(/\.(Detail\.DoorTrim\.)?ThirdFront\./.test(id)&&sys.bind(group,id,o.geometry,o.material))return
   o.geometry.computeBoundingBox()
   const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(b.min.y> -5||b.max.y< -10||b.min.z>22.5||b.max.z<13||b.max.x<5.8||b.min.x>7.9)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   fixed.push(o)
 })
}
group.updateMatrixWorld(true)
const parts=fixed.concat(group.children)
function hit(X,S,h,dx,ds,dy,n){
 return new Raycaster(new Vector3(X,floor(X,-S,'E')+h,S),new Vector3(dx,dy,ds),0,n).intersectObjects(parts,false)[0]
}
let walks=0,rays=0,sections=0,min=Infinity
useDoorCollision(sys.blocks)
try{
 for(const sign of [-1,1]){
   const eye={x,z:s-sign*.78,y:door.z+1.52}
   assert.equal(sys.target(eye,{x:0,z:sign},'E'),door)
   for(const u of [-.18,0,.18])for(const h of [.15,.87,1.3,1.89]){
     const ray=hit(x+u,s-sign*.48,h,0,sign,0,1)
     assert(ray?.object.name.includes('ThirdFront'),[u,h,sign,ray?.object.name])
     assert(!clear(x+u,-s,'E'))
     rays++
   }
 }
 sys.set(door,true);sys.advance(1);sys.sync(group)
 near(door.ds,-1)
 assert(!sys.set(door,false,{x,z:s}))
 for(const u of [-.18,0,.18]){
   for(const h of [.12,.91,1.5,1.96]){
     const ray=hit(x+u,14.65,h,0,1,0,7.4)
     assert(!ray,[u,h,ray?.object.name,ray?.point.z])
     rays++
   }
 }
 for(const u of [-.30,-.15,0,.15,.30])for(let i=0;i<=144;i++){
   const X=x+u,S=14.95+i*.05
   const foot=hit(X,S,.12,0,0,-1,.19),head=hit(X,S,.12,0,0,1,2.7)
   assert(foot&&head,[X,S,foot?.distance,head?.distance])
   const threshold=Math.abs(S-s)<.19
   assert(Math.abs(foot.distance-.12)<(threshold ? .052 : .005),[X,S,foot.distance,foot.object.name])
   const height=head.distance+foot.distance
   min=Math.min(min,height)
   assert(height>(threshold?1.98:2.6),[X,S,height,head.object.userData.name])
   sections++
 }
 for(const path of routes401(q))for(const speed of [1,3,6])for(const reverse of [false,true]){
   sys.set(door,false);sys.advance(1)
   const points=reverse?[...path].reverse():[...path]
   const [X,S,level]=points.shift(),pos={x:X,y:-S,level}
   assert(clear(X,-S,level))
   const [endX,endS,endLevel]=points.at(-1)
   for(let i=0;points.length;i++){
     sys.advance(1/35)
     const result=stepRoute(pos,points,1/35,speed,sys)
     assert(i<2000&&!result.to&&!result.blocked,JSON.stringify({pos,points,speed}))
   }
   assert.equal(door.open,(s-S)*(s-endS)<0)
   assert.equal(pos.level,endLevel)
   near(pos.x,endX);near(-pos.y,endS)
   walks++
 }
 sys.set(door,false);sys.advance(1);sys.sync(group)
 assert(!clear(x,-s,'E'))
}finally{useDoorCollision(null)}
console.log({walks,sections,rays,min})

// Plan with the viewer's local axes. Keep dimensions separate from the printed evidence.
const ink='#153949',paper='#fcf9f2',teal='#056a67',brown='#9c5120',rule='#a9b9bc'
const Y=X=>135+X*56,X=S=>72+(S-9)*56
const fmt=v=>v.toFixed(2)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1090" height="775" viewBox="0 0 1090 775" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Forward starboard connection on E Deck</title>\n'+
 '<desc id="desc">The cross passage and both flights from D lead through a door into the starboard alley. A new floor closes a 6.28 metre gap beside the separate racquets stair.</desc>\n'+
 '<rect width="1090" height="775" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
function text(u,v,t,size=16,color=ink,anchor='start',strong=false){
 svg+='<text x="'+fmt(u)+'" y="'+fmt(v)+'" font-size="'+size+'" font-weight="'+(strong?700:400)+'" fill="'+color+'" text-anchor="'+anchor+'">'+t+'</text>\n'
}
function line(points,col=ink,size=2,dash='none'){
 svg+='<polyline stroke="'+col+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'" fill="none" points="'+points.map(([a,b])=>fmt(X(a))+','+fmt(Y(b))).join(' ')+'"/>\n'
}
function rect(a,b,l,r,col,edge='none'){
 svg+='<rect x="'+fmt(X(a))+'" y="'+fmt(Y(l))+'" width="'+fmt((b-a)*56)+'" height="'+fmt((r-l)*56)+'" fill="'+col+'" stroke="'+edge+'"/>\n'
}
function label(t,u,str,color=ink,size=16){text(X(t),Y(u)+5,str,size,color,'middle',true)}
text(36,46,'The forward starboard passage on E Deck',32,ink,'start',true)
text(36,78,'Bow to the left   ·   Starboard below   ·   Model stations in metres aft of the forecastle break',17)
for(const t of [10,12,14,16,18,20,22,24,26]){
 text(X(t),116,t,14,ink,'middle')
 line([[t,-.18],[t,0]],rule,1)
}
const [,,L,R]=room('E016').box
rect(9.08,fore,3.81,7.83,'#e6e9e6',rule)
rect(13.62,15.19,0,3.81,'#e6e9e6')
rect(15.4,22.1,3.32,5.95,'#e2e5e9',rule)
rect(fore,aft,L,R,'#b9e3d8')
rect(aft,26.65,L,R,'#e6e9e6')
for(const t of [13.62,15.19])line([[t,0],[t,3.81]])
line([[9.08,3.81],[13.80,3.81]])
line([[14.99,3.81],[fore,3.81],[fore,L],[26.65,L]])
line([[9.08,7.83],[fore,7.83],[fore,R],[26.65,R]])
for(const flight of nav.stairs.filter(([n,k,h,u,lo])=>n==='Third class to E'&&u>0&&lo===13.36)){
 const [,,,u,b,a,w]=flight
 rect(a,b,u-w/2,u+w/2,'#f3f0e8',ink)
 for(let i=1;i<14;i++)line([[a+i*(b-a)/14,u-w/2],[a+i*(b-a)/14,u+w/2]],rule,1)
 line([[a+.1,u],[b+.96,u]],teal,3)
 line([[b-.45,u-.09],[b-.25,u],[b-.45,u+.09]],teal,3)
}
label(11.9,4.47,'From D Deck')
label(11.9,1.1,'Cross passage',teal)
line([[13.32,1.10],[14.32,1.10]],teal,1.5)
label(18.7,4.43,'Racquets landing')
label(18.7,4.99,'Separate enclosure',ink,14)
for(const [a,b] of [[L,x-.45],[x+.45,R]])line([[s,a],[s,b]],brown,5)
line([[s,door.hx],[s-door.w,door.hx]],brown,4)
line(Array.from({length:25},(_,i)=>[s-door.w*Math.sin(i*Math.PI/48),door.hx-door.w*Math.cos(i*Math.PI/48)]),brown,1.5,'4 3')
line([[aft,L],[aft,R]],rule,2,'4 4')
line([[14.32,0],[14.32,x],[26.5,x]],teal,4)
line([[26.23,x-.14],[26.5,x],[26.23,x+.14]],teal,4)
label(23.89,5.5,'To the forward lifts',teal)
label(23.89,5.94,'via X1137 at 51.95 m',teal,14)
line([[s,R+.05],[s,9.07],[14.65,9.07]],brown,1.5)
label(12.4,9.06,'X1744  ·  Door at 15.70 m',brown)
for(const a of [fore,aft])line([[a,7.95],[a,8.32]],teal)
line([[fore,8.14],[aft,8.14]],teal,1.5)
label((fore+aft)/2,8.65,'6.28 m of new floor',teal)
line([[9,10.02],[11,10.02]],ink,3)
text(X(11.24),Y(10.02)+5,'2 m',16)
text(36,744,'Door position, hinge and width are fitted estimates. The route follows the inquiry and comparative E plan.',17)
svg+='</g></svg>\n'
const file='docs/plan-401.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
