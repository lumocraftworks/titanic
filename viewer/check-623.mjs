import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,q,nav,p,shortcuts,views} from './walk.js'
import {assets} from './sections.js'

// 14b, court section and C plan. Independent of the photo and both modern elevations.
const F=n=>q.frameZero-(n-.5)*.9144,A=n=>q.frameZero+(n-.5)*.9144
const near=(a,b,t=.00001)=>assert(Math.abs(a-b)<t,[a,b])
near(A(70)-F(83),456*.3048)
near(A(74)-A(70),3.6576)
near(A(74)-A(70)-(160.505-157.85),1.0026)
const scale=21*.9144/(4158-3380)
near((4225-4074)*scale,3.727,.001)
near((4229-4073)*scale,3.850,.001)
near((3281.5-3137)/38.85,3.72,.001)
near((3278-3129.5)/38.85,3.822,.001)
near(158.422-2*.9144,156.5932)
const forwardShift=160.505-4*.9144
near(forwardShift,156.8474)
const bisected=nav.cabinLights.filter(o=>Math.abs(o.s-forwardShift)<o.w)
assert.deepEqual(bisected.map(o=>o.room).sort(),['C-102','Starboard surgery'])
const clipped=nav.roomDoors.filter(([level,s,,w])=>level==='C'&&s>forwardShift&&s<157.85&&s-w/2<forwardShift)
for(const label of ['Port chief steward','Starboard doctor','Starboard doctor bedroom'])assert(clipped.some(r=>r[4]===label),label)
for(const [wall,p1,p2] of [[4229,3704,3810],[4225,3672,3790]]){
 const doors=168.05-(wall-(p1+p2)/2)*scale
 const breakTrial=182.88-(wall-3205)*scale
 assert(breakTrial-doors>1.15)
}
// The long interval on Stuart's starboard photograph spans roughly four local pitches.
// These are column minima, not dimensions in metres.
const columns=[330,340,351,362,373,385,396,408,457,469,481,493]
near((columns[8]-columns[7])/((columns[11]-columns[8])/3),4,.10)
near((q.coveredLights[4]-q.coveredLights[3])/1.37,4)
assert(A(70)<155.8 && A(74)<160)
assert.deepEqual(q.coveredLights,[161.32,162.69,164.06,165.43,170.91,172.28,173.65,175.02,176.39,177.76,179.13,180.50])
for(let i=0;i<4;i++){
 near(q.coveredLights[i],q.frameZero+(6121-2500-[894,840,786,732][i])*.0254,.03)
 near(q.coveredLights[i],q.frameZero+(7750+[754,808,862,916][i]-5778)*.0254,.03)
}
for(const k of [-1,1]){
 const doors=nav.leaves.filter(d=>d.kind==='shell'&&d.family==='Landing'&&d.s>160&&d.s<171&&Math.sign(d.x)===k).sort((a,b)=>a.s-b.s)
 assert.equal(doors.length,2)
 near(doors[0].s-doors[0].w/2-q.coveredLights[3]-.39,.225)
 near(q.coveredLights[4]-.39-doors[1].s-doors[1].w/2,.465)
}
const ledger=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n')
for(let i=0;i<8;i++){
 const [,side,s,,,,,,mesh,status,,study]=ledger[2062+i].split(',')
 assert.equal(side,i%2?'starboard':'port')
 assert.equal(mesh,side+'.C.CoveredLights')
 assert.equal(status,'open frame')
 assert.equal(study,'sprint623')
 near(+s,q.coveredLights[Math.floor(i/2)])
}
// LIGHT623 looks directly through the centre probe at standing eye height.
// The seated ray should meet the solid bulwark just below the sill.
assert.equal(shortcuts.filter(k=>k==='LIGHT623').length,1)
assert.deepEqual(views[shortcuts.indexOf('LIGHT623')].slice(1),[11.95,-q.coveredLights[1],Math.PI/2,0,'C'])
near(p.standing,1.65)
near(p.seated,1.15)
const boxes=[]
for(const name of assets){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
  if(!m.isMesh)return
  const b=new Box3().setFromObject(m)
  if(b.max.z<160||b.min.z>181||b.max.y< -3||b.min.y>1||Math.max(-b.min.x,b.max.x)<11.95)return
  m.material.side=DoubleSide
  if(m.geometry.attributes.position.count>3500){
   m.geometry.boundsTree??=new MeshBVH(m.geometry)
   m.raycast=acceleratedRaycast
  }
  boxes.push([m,b])
 })
}
let probes=0
for(const k of [-1,1])for(const s of q.coveredLights){
 assert(clear(11.95*k,-s,'C'),k+' at '+s)
 const cast=(out,h,t)=>{
  const eye=new Vector3(k*(out?11.95:14.75),floor(k*11.95,-(s+t),'C')+h,s+t)
  const ray=new Raycaster(eye,new Vector3(out?k:-k,0,0),0,2.8)
  probes++
  return [...new Set(ray.intersectObjects(boxes.filter(([,b])=>ray.ray.intersectsBox(b)).map(([m])=>m),false).map(hit=>hit.object.userData.name))]
 }
 for(const out of [true,false]){
  for(const t of [-.30,0,.30]){
   for(const h of [1.46,1.65,1.99]){
    const seen=cast(out,h,t)
    assert(!seen.length,[k,s,out,t,h,seen].join(' / '))
   }
   assert(cast(out,1.15,t).includes('shell.UpperSide.chalk'),[k,s,t,'below'])
   assert(cast(out,2.26,t).includes('shell.UpperSide.chalk'),[k,s,t,'above'])
  }
  for(const t of [-.39,.39])assert(cast(out,1.65,t).some(n=>n.includes('CoveredLights')), [k,s,t,'jamb'])
 }
}
console.log('C promenade, 24 lights,',probes,'two-way sight and edge probes, eight ledger additions')
