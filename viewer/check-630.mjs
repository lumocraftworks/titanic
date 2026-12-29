// The single port stair between the forward well and B.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,q,nav,wellAxis,walk,travelSpeed,views} from './walk.js'
import {bow,stepRoute} from './promenade.js'
import {assets} from './sections.js'

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b,t])

const i=nav.stairs.findIndex(t=>t[0]==='Well to B')
const [,lo,hi,x,a,b,w]=nav.stairs[i]
assert.deepEqual([lo,hi,x,a,b,w],['W','B',wellAxis,13.61,15.24,1.02])
near(x,-12*.3048)
near((203-(458+524)/2)*.0254/2,x)
near(((54+113)/2-371)*.0254/2,x,.007)
for(const [centre,l,r,scale] of [[319,153,195,10530/(850*.3048)],[269,97,139,10530/(850*.3048)],[327,170,210,38.85]]){
 near(((l+r)/2-centre)/scale,x,.15)
 near((r-l)/scale,w,.025)
}
near(views.find(row=>row[0]==='Forward well · to B')[1],x)
for(const [k,s] of [['W',a],[i,(a+b)/2],['B',b]]){
 assert(clear(x,-s,k))
 assert(!clear(-4.05,-s,k))
 for(const h of [-1,1]){
  assert(clear(x+h*.24,-s,k))
  assert(!clear(x+h*.25,-s,k))
 }
}
let transits=0
for(const speed of [1,3,6])for(const back of [false,true]){
 for(const hz of [20,30,60])for(const dx of [-.23,0,.23]){
  const pos={x:x+dx,y:back?-16.25:-12.6,level:back?'B':'W'}
  let stair=false
  for(let j=0;j<500&&(back?-pos.y>12.68:-pos.y<16.17);j++){
   const s=-pos.y
   assert(!walk(pos,1,0,back?0:Math.PI,1/hz,speed))
   assert(clear(pos.x,pos.y,pos.level))
   near(Math.abs(s+pos.y),travelSpeed(speed)/hz)
   if(pos.level===i)stair=true
  }
  assert(stair&&pos.level===(back?'W':'B'))
  transits++
 }
 for(const h of [-1,1]){
  const path=bow(h).slice(2,6)
  assert.deepEqual(path.slice(1,3),[[x,16.35,'B'],[x,6.3,'W']])
  // Return to the hospital recess and cross to the other side of No. 2.
  path.push([h*3.59,6.3,'W'],[h*3.59,-.40,'L'],[-h*3.59,-.40,'L'],[-h*3.59,.8,'W'])
  if(back)path.reverse()
  const [u,s,level]=path.shift(),pos={x:u,y:-s,level}
  for(let j=0;path.length&&j<1600;j++){
   const t=stepRoute(pos,path,j%2?.016:.08,speed)
   assert(!t.blocked&&!t.to,JSON.stringify(pos))
  }
  assert(!path.length)
  transits++
 }
}

const boxes=[],shellOnly=process.argv.includes('--shell-only')
for(const name of shellOnly?['shell']:assets){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
  if(!m.isMesh)return
  const b=new Box3().setFromObject(m)
  if(b.max.z<-.8||b.min.z>17||b.max.y< -3.6||b.min.y>1.5||b.max.x< -6||b.min.x>6)return
  m.material.side=DoubleSide
  if(m.geometry.attributes.position.count>3200){
   m.geometry.boundsTree??=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
  }
  boxes.push([m,b])
 })
}
let probes=0
function cast(origin,dir,l){
 const ray=new Raycaster(origin,dir.clone().normalize(),0,l)
 probes++
 return ray.intersectObjects(boxes.filter(([,b])=>ray.ray.intersectsBox(b)).map(([m])=>m),false)
}
const rise=q.levels.B-q.levels.W
const count=Math.ceil(rise/q.maxRiser)
assert.equal(count,14)
const up=new Vector3(0,1,0),down=new Vector3(0,-1,0)
for(let n=0;n<count;n++){
 const s=a+(b-a)*(n+.5)/count
 for(const dx of [-.43,-.22,0,.22,.43]){
  const z=floor(x+dx,-s,'W')+rise*(n+1)/count
  const hits=cast(new Vector3(x+dx,z+.06,s),down,.09)
  assert(hits.length&&hits[0].object.userData.name==='shell.deck',[s,dx,hits.map(h=>h.object.userData.name)])
  near(hits[0].point.y,z,.003)
 }
}
for(let j=0;j<=80;j++){
 const s=a-.42+(b-a+.84)*j/80,k=s<a?'W':s>b?'B':i
 for(const dx of [-.23,0,.23]){
  const z=floor(x+dx,-s,k)
  for(let n=0;n<=12;n++){
   const X=x+dx+(n?.21*Math.sin(n*Math.PI/6):0),S=s+(n?.21*Math.cos(n*Math.PI/6):0)
   // On the steep pitch the leading edge of a .42 m body overlaps
   // nearly two additional treads. Check above the next footfalls.
   const hits=cast(new Vector3(X,z+.57,S),up,1.23)
   assert(!hits.length,[s,dx,n,hits.map(h=>h.object.userData.name)])
  }
 }
}
for(const h of [-1,1]){
 const X=x+h*.72,z=floor(X,-b,'B')+.6
 const hits=cast(new Vector3(X,z,b+.18),new Vector3(0,0,-1),.36)
 assert(hits.length&&hits[0].object.userData.name==='shell.chalk')
 near(hits[0].point.z,b+.07)
 assert(!clear(X,-15.51,'B')&&clear(X,-15.53,'B'))
 assert(!clear(h*2.1336,-14.99,'W')&&clear(h*2.1336,-14.97,'W'))
}
// Check the two approaches beside No. 2 and the single port line aft
// of the crossing. Include the right-angle turns at station 6.30.
function approach(u,s){
 assert(clear(u,-s,'W'),[u,s])
 const z=floor(u,-s,'W')
 for(let k=0;k<=8;k++){
  const X=u+(k?.21*Math.cos(k*Math.PI/4):0),S=s+(k?.21*Math.sin(k*Math.PI/4):0)
  const hits=cast(new Vector3(X,z+1.81,S),down,1.93)
  assert(hits.length&&Math.abs(hits[0].point.y-z)<.08,[u,s,k,hits.map(h=>h.object.userData.name)])
 }
}
for(let j=0;j<=66;j++)for(const h of [-1,1])approach(h*3.59,.04+j*.094)
for(let j=0;j<=76;j++)approach(x+(3.59-x)*j/76,6.30)
for(let j=0;j<=69;j++)approach(x,6.30+j*.10)
if(!process.argv.includes('--geometry630')){
 const read=name=>readFileSync('docs/spaces/'+name,'utf8')
 const stair=JSON.parse(read('manifest.json')).links.find(o=>o.id==='X033')
 assert.deepEqual(stair.spaces,['C011','B002'])
 assert.deepEqual(stair.points,[['C',a,x,'W'],['B',b,x,'B']])
 const marks=read('markers35.csv').trim().split('\n').filter(r=>r.startsWith('X033,'))
 assert.equal(marks.length,2)
 for(const [j,row] of marks.entries()){
  const [,,d,s,u,yes,k,dist]=row.split(',')
  assert.deepEqual([d,+s,+u,k],stair.points[j])
  assert(yes==='yes'&&+dist<=.12)
 }
 // For each side, refuse a detour via the forecastle, the other
 // approach, another stair or either longitudinal side walk.
 const graph=JSON.parse(read('paths37.json'))
 for(const h of [-1,1]){
  const start=graph.findIndex(([u,s,k])=>u===36*h&&s===-4&&k==='L')
  assert(start>=0)
  const seen=new Set([start])
  for(const t of seen)for(const j of graph[t].slice(4)){
   const [u,s,k]=graph[j]
   if(k==='L'&&s>=-4&&s<=0&&u===36*h
      ||k==='W'&&(s===63&&Math.abs(u)<=37||s<63&&s>=0&&u===36*h||s>63&&u===-37)
      ||k===i&&u===-37||k==='B'&&u===-37&&s<=164)seen.add(j)
  }
  assert([...seen].some(j=>graph[j][2]==='B'&&graph[j][1]>=161),h)
 }
}
console.log('630 · port well stair', {x,count,transits,probes,shellOnly})
