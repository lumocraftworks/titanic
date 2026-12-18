// Repeat with --wire to exercise the delivery shell as well as the offline mesh.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Matrix4,Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {packNormals} from './pack-normals.mjs'
import {packShell,verifyShell} from './pack-shell.mjs'
import {q,floor,clear,shortcuts,views} from './walk.js'
const wire=process.argv.includes('--wire')
const meshes=new Map()
for(const asset of ['shell','stern','fine-stern']){
 let b=readFileSync('dist/form/'+asset+'.glb')
 if(wire&&asset==='shell'){
   const raw=packNormals(b)
   b=await packShell(raw)
   await verifyShell(raw,b)
 }
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 const {scene}=await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name||o.name
   const bounds=new Box3().setFromObject(o)
   if(bounds.max.z<217||bounds.min.z>227||bounds.min.x>6||bounds.max.x< -6)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.set(name,o)
 })
}
const ray=(a,b,group)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b))
 .intersectObjects(group,false).map(o=>o.point)
const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b,t])
const part=n=>{assert(meshes.has(n),n);return meshes.get(n)}
const box=n=>new Box3().setFromObject(part(n),true)
const {axis,stockIn,widthIn,foot,heightIn}=q.steering
const rad=stockIn*.0127,width=widthIn*.0254,h=floor(0,-axis,'C')
// Bob Read's two elevations at 144 dpi. Calibrate via AP to FP,
// then transfer from the midpoint of the two frame 1 marks.
for(const [ap,fp,mid,stock] of [[1029,11229,6121,1017.5],[10869,669,5777.5,10881]]){
 const constant=850*.3048/(fp-ap)
 near(q.frameZero+(mid-stock)*constant,axis,.025)
}
const red=box('shell.Rudder.red'),black=box('shell.Rudder.hull')
const head=box('shell.SteeringSector.iron')
near(black.min.z+rad,axis)
near(red.min.z+rad,axis)
near(red.max.z-red.min.z,width)
near(red.min.y,foot)
near(black.max.y,h)
near(head.min.y,black.max.y)
near(head.max.z-.32,axis)
near(box('stern.SpareTiller75.iron').max.z-.411,axis)
for(const family of ['shell.Rudder','shell.SternFrame','shell.Gudgeons','stern.Gudgeons','stern.Detail.RudderJoint']){
 const low=box(family+'.red'),high=box(family+'.hull')
 assert(low.max.y<=q.water+.0001&&high.min.y>=q.water-.0001,family)
 if(['shell.Rudder','shell.SternFrame'].includes(family)){
   near(low.max.y,q.water)
   near(high.min.y,q.water)
 }
}
console.log(wire?'Delivery':'Offline','stock, quadrant and standby boss at',axis,
            'height to boss',head.max.y-foot,'m, reported total',heightIn*.0254,'m')

// Study 10 traced landmarks. Between consecutive vertices, cast across
// the blade just inside and outside its aft edge from both sides.
const trace=[[16,0],[27,30],[51,70],[93,132],[118,172],[145,220],[160,263],
 [169,307],[172,362],[172,405],[168,450],[158,500],[142,539],
 [119,572],[92,594],[64,606],[34,614],[12,617]]
let samples=0
for(let i=1;i<trace.length;i++)for(let j=0;j<10;j++){
 const f=(j+.5)/10,[a,b]=trace[i-1],[c,d]=trace[i]
 const s=axis+(a+(c-a)*f)*(width-rad)/172
 const y=foot+(617-(b+(d-b)*f))/39.37
 const paint=y<q.water?'red':'hull',other=y<q.water?'hull':'red'
 for(const sign of [-1,1]){
   const test=(name,t)=>ray(new Vector3(sign*12,y,t),new Vector3(0,y,t),[part('shell.Rudder.'+name)])
   assert(test(paint,s-.008).length)
   assert(!test(paint,s+.008).length&&!test(other,s-.008).length)
   samples++
 }
}
const hull=part('Hull_stations'),plate=part('shell.deck')
let gap=Infinity
for(let j=0;j<48;j++){
 const a=(j+.5)*Math.PI/24
 const x=.27*Math.cos(a),s=axis+.27*Math.sin(a)
 const up=(obj,y,z)=>ray(new Vector3(x,y,s),new Vector3(x,z,s),[obj])
 const skin=up(hull,-9,-5)
 assert(skin.length)
 // The addition above the old -5 m clip lies inside the counter.
 const top=up(part('shell.Rudder.hull'),-5,h+.01)
 const boss=up(part('shell.SteeringSector.iron'),h-.01,h+.01)
 assert(top.length&&boss.length)
 near(top[0].y,boss[0].y)
 assert(up(plate,h-.015,h+.015).length)
 const roof=up(plate,head.max.y,head.max.y+.8)
 assert(roof.length)
 gap=Math.min(gap,roof[0].y-head.max.y)
}
assert(gap>.25)
console.log(samples,'blade sections, 48 stock sections, minimum clearance to overhead',gap)
assert(!clear(0,-axis,'C'))
for(const hand of [-1,1])for(let i=0;i<80;i++)assert(clear(hand*5.32,-(216+i*.125),'C'))

// Independently turn each pinion by one tooth and the sector in the
// opposite direction by the corresponding arc length. Offline fit only.
const sector=part('stern.Sector355.port').geometry
const pin=part('stern.Pinion355.buff').geometry
const radius=Math.hypot(axis-218.17,.96)-.302
const rotation=(x,s,a)=>new Matrix4().makeTranslation(x,0,s)
 .multiply(new Matrix4().makeRotationY(a)).multiply(new Matrix4().makeTranslation(-x,0,-s))
for(const hand of [-1,1]){
 const teeth=pin.clone()
 const arr=Array.from(pin.index.array).filter(i=>pin.attributes.position.getX(i)*hand>0)
 assert.equal(arr.length,27*36*3)
 teeth.setIndex(arr)
 teeth.boundsTree=new MeshBVH(teeth,{indirect:true})
 let margin=Infinity
 for(let i=0;i<=24;i++){
   const a=Math.PI*2*i/(27*24)
   const matrix=rotation(0,axis,a*.302/radius).multiply(rotation(hand*.96,218.17,a))
   assert(!sector.boundsTree.intersectsGeometry(teeth,matrix))
   const d=sector.boundsTree.closestPointToGeometry(teeth,matrix).distance
   assert(d>.0001&&d<.004,[hand,i,d])
   margin=Math.min(margin,d)
 }
 console.log(hand<0?'Port':'Starboard','25 trial angles, minimum gap',margin)
}

// Aim from a tested C aisle. Check both viewer eye heights against real
// foreground geometry. Include the spare tiller and the small tooth faces.
const [,vx,vy,,,k]=views[shortcuts.indexOf('RUDDER355')]
assert(k==='C'&&clear(vx,vy,k))
for(const eye of [1.15,1.65]){
 const origin=new Vector3(vx,floor(vx,vy,k)+eye,-vy)
 for(const [x,s,y,expected] of [[0,axis,.61,'stern.SteeringSector.port'],
      [0,axis,2.09,'stern.SpareTiller75.iron'],[1.40,218.65,1.36,'stern.Sector355.port']]){
   const direction=new Vector3(x,h+y,s).sub(origin).normalize()
   const first=new Raycaster(origin,direction,0,8).intersectObjects([...meshes.values()],false)[0]
   assert(first?.object===part(expected),first?.object.name||expected)
 }
}
console.log('Both eye heights see the boss, spare tiller and quadrant teeth')
