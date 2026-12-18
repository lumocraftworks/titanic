import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,floor,clear,views,shortcuts} from './walk.js'

const bytes=readFileSync('dist/form/fine-bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
scene.updateMatrixWorld(true)
const clock=scene.getObjectByProperty('name','bridge.Detail.Craft.Grand.Panels.5.deck')??
 scene.children.find(o=>o.userData.name==='bridge.Detail.Craft.Grand.Panels.5.deck')
assert(clock?.isMesh)
clock.material.side=DoubleSide
const station=q.grand.forward[0],base=floor(0,-station,'5')
let probes=0
function face(x,z,expected,tolerance=.006){
 const ray=new Raycaster(new Vector3(-x,base+z,station+.4),new Vector3(0,0,-1),0,.4)
 const hit=ray.intersectObject(clock,false)[0]
 assert(hit&&Math.abs(.4-hit.distance-expected)<tolerance,JSON.stringify({x,z,expected,actual:hit&&.4-hit.distance}))
 probes++
}
face(.710,.928,.276)
for(const h of [1.396,1.709])face(.642,h,.254)
for(const x of [.614,.760])face(x,1.49,.242)
face(.678,1.432,.286)
face(.752,1.592,.299)
face(.693,1.547,.251,.009)
face(-.554,2.104,.206)
face(-.949,1.335,.274)
for(let i=0;i<16;i++){
 const a=i*Math.PI/8
 for(const s of [-1,1])face(-.72+(.119+s*.014)*Math.cos(a)-.009*Math.sin(a),
   .915+(.065+s*.014)*Math.sin(a)+.009*Math.cos(a),.203,.008)
}
const [,x,y,,,deck]=views[shortcuts.indexOf('CLOCK')]
assert(deck==='5'&&clear(x,y,deck)&&-y>station&&-y<station+q.grand.forward[3])
console.log(probes,'clock relief probes, both allegorical groups and the CLOCK landing checked')
