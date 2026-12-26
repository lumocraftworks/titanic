// Study 405. Run after Blender and atlas exports from the repository root.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Group,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const room=id=>atlas.spaces.find(r=>r.id===id)
const s=14.32,fore=q.hatchStations[2]+6*.3048,aft=fore+15*.3048
const a=s-4.5*.3048,b=s+4.5*.3048
const signs=[-1,1]
near(room('E010').returnBox[0],fore)
near(room('E010').box[1],aft)
for(const id of ['E008','E009'])near(room(id).box[1],fore)
assert.deepEqual(room('E088').access,['X102','X103'])
assert(!clear(3.4,-15.5,'E'))
const paths=[[[-11.02,s,'E'],[11.02,s,'E']],[[0,11.44,'E'],[0,15.38,'E']]]
for(const side of signs){
 const gate=atlas.links.find(t=>t.id===(side<0?'X981':'X1015'))
 assert.equal(gate.kind,'shell')
 assert.deepEqual(gate.spaces,['E010'])
 near(gate.points[0][1],s)
 near(gate.points[0][2],side*11.577)
 near(gate.width,q.passage.gangway[1])
 for(const u of [5.7029,6.9771])paths.push([[side*u,9.98,'U'],[side*u,s,'E'],[side*11.02,s,'E']])
 for(const t of [13.3,s,15.3]){
   assert(clear(side*11.02,-t,'E'))
   if(t===s)assert(!clear(side*11.10,-t,'E'))
   for(const r of [11.24,11.42,11.577,11.8,12])assert(!clear(side*r,-t,'E'))
 }
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const door=sys.leaves.find(d=>d.study===401)
const group=new Group(),fixed=[]
for(const area of ['shell','well','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+area+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const id=o.userData.name??''
   if(/\.(Detail\.DoorTrim\.)?ThirdFront\./.test(id)&&sys.bind(group,id,o.geometry,o.material))return
   o.geometry.computeBoundingBox()
   const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(b.min.y> -5||b.max.y< -10||b.min.z>16||b.max.z<11)return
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
function section(x,t){
 const foot=hit(x,t,.15,0,0,-1,.2),head=hit(x,t,.15,0,0,1,2.65)
 assert(foot&&head,[x,t,foot?.distance,head?.distance])
 near(foot.distance,.15,.005)
 const height=head.distance+foot.distance
 assert(height>2.34,[x,t,height,head.object.name])
 min=Math.min(min,height)
 sections++
}
function measure(x,t,lo,hi){
 for(const d of signs){
   const wall=hit(x,t,1.1,0,d,0,5)
   assert(wall,[x,t,d])
   near(wall.point.z,d<0?lo:hi)
   rays++
 }
}
for(const x of [-2.9,-1.5,0,1.5,2.9]){
 measure(x,s,fore,aft)
 for(let i=0;i<=44;i++)section(x,11.2+i*.1)
}
for(const k of signs){
 // Keep the depth measurement on lining clear of the X827 leaf and jambs.
 for(const r of [8.1,9.6,10.1,11.1]){
   measure(k*r,s,a,b)
   for(let i=0;i<=26;i++)section(k*r,13+i*.1)
 }
 for(const t of [s-.52,s,s+.52])for(const h of [.31,.74,1.51]){
   const panel=hit(k*11.1,t,h,k,0,0,.45)
   assert(panel?.object.userData.name?.includes('GangwayInside'),[k,t,h,panel?.object.userData.name])
   near(Math.abs(panel.point.x),h===1.51?11.326:11.36,.005)
   const shell=hit(k*11.51,t,h,k,0,0,.65)
   assert(shell?.object.name.includes('Hull'),[k,t,h,shell?.object.name])
   rays+=2
 }
}
// The lower forward corners have the least margin to the flaring shell.
for(const k of signs)for(const t of [a-.074,a,s,b,b+.074]){
 const outer=hit(k*11.50,t,-.085,k,0,0,.6)
 assert(outer?.object.name.includes('Hull')&&outer.distance>.02,[k,t,outer?.point.x])
 rays++
}
useDoorCollision(sys.blocks)
try{
 for(const open of [false,true]){
   sys.set(door,open);sys.advance(1);sys.sync(group)
   for(const h of [.10,1.2,2.01])for(const t of [s-.15,s,s+.15]){
     const ray=hit(-11.1,t,h,1,0,0,22.2)
     assert(!ray,[h,t,ray?.object.name,ray?.point.x])
     rays++
   }
   for(const path of paths)for(const speed of [1,3,6])for(const reverse of [false,true]){
     const points=reverse?[...path].reverse():[...path]
     const [X,S,level]=points.shift(),pos={x:X,y:-S,level}
     assert(clear(X,-S,level))
     const [endX,endS,endLevel]=points.at(-1)
     for(let i=0;points.length;i++){
       sys.advance(1/35)
       const result=stepRoute(pos,points,1/35,speed,sys)
       assert(i<2000&&!result.to&&!result.blocked,JSON.stringify({pos,points,speed}))
     }
     assert.equal(door.open,open)
     assert.equal(pos.level,endLevel)
     near(pos.x,endX);near(-pos.y,endS)
     walks++
   }
 }
}finally{useDoorCollision(null)}
console.log({walks,sections,rays,min})

// Bow up. Keep the historical widths independent of the fitted door positions.
const ink='#16394d',paper='#fbf9f2',teal='#026760',green='#c9e8de',brown='#9d4f20',grey='#dedfd9'
const X=x=>560+42*x,Y=t=>160+(t-9)*42
const f=n=>n.toFixed(2)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="633" viewBox="0 0 1120 633" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Both E Deck gangway approaches</title>\n'+
 '<desc id="desc">The restored forward cross passage measures 15 feet centrally behind the bunker hatch and 9 feet at each closed side door. Four stairs descend from D.</desc>\n'+
 '<rect width="1120" height="633" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
function line(points,col=ink,size=2,dash='none'){
 svg+='<polyline stroke="'+col+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'" fill="none" points="'+points.map(([x,t])=>f(X(x))+','+f(Y(t))).join(' ')+'"/>\n'
}
function rect(l,r,u,v,color,edge='none'){
 svg+='<rect x="'+f(X(Math.min(l,r)))+'" y="'+f(Y(u))+'" width="'+f(Math.abs(l-r)*42)+'" height="'+f((v-u)*42)+'" fill="'+color+'" stroke="'+edge+'"/>\n'
}
function txt(u,v,t,size=16,color=ink,anchor='middle',bold=false){
 svg+='<text x="'+f(u)+'" y="'+f(v)+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+t+'</text>\n'
}
function caption(x,t,label,color=ink,size=16){txt(X(x),Y(t)+5,label,size,color,'middle',true)}
txt(38,48,'E Deck  ·  The forward cross passage',32,ink,'start',true)
txt(38,81,'Bow above   /   Port left   /   Green shows the central passage and both restored approaches',17,teal,'start')
rect(-3.048,3.048,9,fore,grey,ink)
caption(0,9.78,'No. 3 bunker hatch')
caption(0,10.42,'Aft edge at 11.129 m',ink,14)
rect(-3.048,3.048,fore,aft,green)
line([[-3.048,15.19],[-3.048,aft],[3.048,aft],[3.048,15.19]])
line([[0,fore],[0,aft]],teal,1.5)
caption(1.4,12.41,'15 ft',teal,19)
caption(1.4,13.02,'4.572 m',teal)
for(const k of signs){
 const pad=k<0?-5.78:6.85
 const half=k<0?q.passage.width/2:.67
 rect(k*3.048,k*3.81,fore,15.19,green)
 rect(k*3.81,k*7.83,9.08,15.24,'#ecebe4')
 rect(pad-half,pad+half,15.24,16.43,'#ecebe4')
 for(const x of [pad-half,pad+half])line([[x,15.24],[x,16.43]])
 line([[3.81*k,15.24],[pad-k*half,15.24]])
 line([[7.83*k,15.24],[pad+k*half,15.24]])
 line([[k*3.048,fore],[k*3.81,fore]])
 line([[k*3.048,15.19],[k*3.81,15.19]])
 rect(k*7.83,k*11.42,a,b,green)
 line([[k*7.83,a],[k*11.42,a],[k*11.42,b],[k*7.83,b]])
 for(const [x,u,v] of [[3.81,13.80,14.99],[7.83,13.50,15.00]]){
   line([[k*x,9.08],[k*x,u]])
   line([[k*x,v],[k*x,x===3.81?15.24:b]])
 }
 for(const x of [k*5.7029,k*6.9771]){
   rect(x-.6096,x+.6096,10.48,13.36,paper,ink)
   for(let j=1;j<14;j++){
     const t=10.48+2.88*j/14
     line([[x-.6096,t],[x+.6096,t]],'#9daba9',1)
   }
   line([[x,10.66],[x,s]],teal,2)
   line([[x-.12,13.51],[x,13.7],[x+.12,13.51]],teal,2)
 }
 caption(k*6.34,9.88,'From D Deck')
 caption(k*9.65,13.42,'9 ft',teal,17)
 caption(k*9.65,15.09,'2.743 m',teal)
 caption(k*9.7,11.40,k<0?'X981  ·  Port':'X1015  ·  Starboard',brown,15)
 caption(k*9.7,11.96,'Closed gangway',brown,15)
 line([[9.7*k,12.34],[11.42*k,12.34],[11.42*k,s]],brown,1.5)
 line([[k*11.42,s-.78],[k*11.42,s+.78]],brown,6)
 caption(pad,16.82,k<0?'Working passage':'X1744  ·  Starboard alley',teal)
}
line([[-11.02,s],[11.02,s]],teal,3)
for(const side of signs)line([[side*10.79,s-.12],[side*11.02,s],[side*10.79,s+.12]],teal,3)
line([[6.4,15.7],[7.3,15.7]],brown,3)
line([[-11.42,18.20],[-9.42,18.20]],ink,3)
caption(-8.85,18.20,'2 m')
txt(40,596,'Door positions and fittings are estimates. The 1912 inquiry gives the passage widths. Both hull sides remain closed.',17,ink,'start')
svg+='</g></svg>\n'
const file='docs/plan-405.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
