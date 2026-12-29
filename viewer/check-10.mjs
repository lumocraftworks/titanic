import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,clear,floor,ladder} from './walk.js'
import {assets} from './sections.js'

const parts=new Map(),objects=[]
for(const asset of assets){
 const b=readFileSync('dist/form/'+asset+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   objects.push(o)
   parts.set(o.userData.name,{asset,mesh:o})
 })
}
function part(name,asset){
 const entry=parts.get(name)
 assert(entry,name)
 assert.equal(entry.asset,asset)
 return entry.mesh
}
const box=mesh=>new Box3().setFromObject(mesh,true)
const gate=part('after.LiftGate.deck','after')
// The blade, stock and fixed frame cross the same paint plane as the hull.
function painted(name,asset='shell',continuous=false){
 const red=box(part(name+'.red',asset)),black=box(part(name+'.hull',asset))
 assert(red.max.y<=q.water+.0001 && black.min.y>=q.water-.0001,name)
 if(continuous){
   assert(Math.abs(red.max.y-q.water)<.0001,name)
   assert(Math.abs(black.min.y-q.water)<.0001,name)
 }
 return red.union(black)
}
const body=painted('shell.Rudder','shell',true)
const width=body.max.z-body.min.z
assert(Math.abs(width-183*.0254)<.003,width)
assert(body.max.y<-3,'Exposed rudder stock must terminate below the poop')
assert.equal(q.rudderBands.length,6)
painted('shell.Gudgeons')
painted('stern.Gudgeons','stern')
painted('stern.Detail.RudderJoint','fine-stern')
const frame=painted('shell.SternFrame','shell',true)
assert(frame.max.y>q.keel+q.rudderBands.at(-1))
assert(frame.min.y>=q.keel)
assert.equal(q.chain.barIn,3.375)
assert(box(part('bow.StudChain.iron','bow')).min.z< -31.7)
part('amidships.Detail.PipeJoints.iron','fine-amidships')
assert(box(part('shell.Fidley.3.iron','shell')).max.z<q.stewards[3]-.65)
assert(Math.abs(q.stewards[3]-q.frameZero-26*.9144)<.001)
assert.deepEqual(nav.stairs.find(([n])=>n==='Stewards'),q.stewards)
assert.equal(q.coveredLights.length,12)
for(const side of [-1,1]){
 const x=side*10.8,s=182.88
 const level=floor(x,-s,'B')
 const up=new Vector3(0,1,0)
 // The opening is free even though the lift rail is present just outboard.
 const from=new Vector3(x,level+.25,s)
 assert(!new Raycaster(from,up,0,2.1).intersectObject(gate).length)
 const outward=new Vector3(side,0,0)
 from.y=level+1.66
 const pin=new Raycaster(from,outward,0,.73).intersectObject(gate)
 assert(pin.length&&pin[0].distance>.44)
 for(const station of q.coveredLights){
   const eye=new Vector3(side*11.95,floor(11.95,-station,'C')+1.65,station)
   const sight=()=>new Raycaster(eye,outward,0,2.8).intersectObjects(objects,false)[0]
   assert.equal(sight()?.object.name,undefined,'Blocked C light at '+station)
   eye.y-=.5
   assert(sight(),'Missing wall below C light at '+station)
 }
 for(const [origin,low,high,dir] of [[q.roofLadder,'T','F',1],[q.ladder,'A','T',-1]]){
   const foot={x:origin[0]*side,y:.66*dir-origin[1],level:low}
   const top=ladder(foot)
   assert.equal(top.level,high)
   for(const pos of [foot,top])assert(clear(pos.x,pos.y,pos.level))
   assert.deepEqual(ladder(top),foot)
 }
}
console.log('Passed both gate openings, 24 standing and seated sightlines, four ladder returns, cable, stern and casing checks')
