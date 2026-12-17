// Measure the low gear under each bow crossing independently of navigation.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {views,shortcuts,nav,clear,stepLift225,walk,travelSpeed,floor} from './walk.js'
const objects=[]
for(const name of ['bow','fine-bow']){
 const b=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh){
   o.material.side=DoubleSide
   objects.push(o)
 }})
}
assert.equal(nav.stepOvers.length,4)
let walks=0,probes=0
const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0),0,1.86)
for(const [x,y,half,width,limit] of nav.stepOvers){
 let peak=0
 for(const dy of [-.58,-.25,0,.25,.58]){
   const station=y+dy
   for(let j=-20;j<=20;j++){
     const u=x+j*width/20
     ray.ray.origin.set(u,floor(u,station,'W')+1.86,-station)
     const hit=ray.intersectObjects(objects,false)[0]
     if(hit)peak=Math.max(peak,1.86-hit.distance)
     probes++
   }
   for(const speed of [1,3,6])for(const dir of [-1,1]){
     const radius=width+.32
     const p={x:x-dir*radius,y:station,level:'W'}
     assert(clear(p.x,p.y,p.level))
     const seconds=2*radius/travelSpeed(speed),n=Math.ceil(seconds*60)
     let high=0
     for(let i=0;i<n;i++){
       walk(p,1,0,dir*Math.PI/2,seconds/n,speed)
       high=Math.max(high,stepLift225(p))
     }
     assert(high>.018&&high<.09)
     assert(Math.hypot(p.x-x-dir*radius,p.y-station)<.0001&&p.level==='W',JSON.stringify(p))
     walks++
   }
 }
 assert(peak>.20&&peak<=limit,[x,y,peak])
 assert(!clear(x,y-half-.04,'W')&&!clear(x,y+half+.04,'W'))
 console.log(x,y,'peak height',peak.toFixed(3))
}
for(const hand of [-1,1])for(const [x,y] of [[1.07,17.04],[1.4,21.4],[1.8,28.77],[2.45,25.6],[0,13.75],[1.62,31.73],[0,33.5],[5.945,8.125]])assert(!clear(x*hand,y,'W'),[x,y])
console.log(probes,'bow rays and',walks,'bidirectional crossing trials')
// View rows use station aft, walk coordinates use distance forward.
const [,u,v,angle,,deck]=views[shortcuts.indexOf('CHAIN225')]
const visitor={x:u,y:v,level:deck}
assert.equal(deck,'W')
assert(clear(u,v,deck)&&v>23.71&&v<25.31)
walk(visitor,1,0,angle,2.2/travelSpeed(6),6)
assert(Math.abs(visitor.x-2.2)<.001)
