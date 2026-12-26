import {marks489} from './marks489.mjs'
import {marks485} from './marks485.mjs'
import {marks477} from './marks477.mjs'
import {marks473} from './marks473.mjs'
// A clear central ray misses slivers of lining just inside the angled sleeve.
// Sample near its perimeter, excluding the retaining ring and moving hardware.
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import assert from 'node:assert/strict'
import de from '../exterior/ports250.json' with {type:'json'}
import fg from '../exterior/ports251.json' with {type:'json'}
import e259 from '../exterior/ports259.json' with {type:'json'}
import fg260 from '../exterior/ports260.json' with {type:'json'}
import e263 from '../exterior/ports263.json' with {type:'json'}
import fg264 from '../exterior/ports264.json' with {type:'json'}
import later from '../exterior/ports255.json' with {type:'json'}
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
const data=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
scene.updateMatrixWorld(true)
const lining=scene.children.find(o=>o.userData.name==='shell.chalk')
lining.material.side=DoubleSide
lining.geometry.boundsTree=new MeshBVH(lining.geometry)
lining.raycast=acceleratedRaycast
const court=[...marks473,...marks477,...marks485,...marks489].filter(row=>row[7]).map(([id,k,s,d,face,,,shift])=>
 [k,s,+rows[id-1][4],d/1000,rows[id-1][0],'angled',face,.383*d/1000,shift])
assert.equal(court.length,16)
let total=0
for(const [k,s,z,,band,,face,r,shift] of [...de,...fg,...later,...e259,...fg260,...e263,...fg264,...court]){
 const [row]=rows.filter(([b,,S,x,Z,,,,mesh])=>b===band&&+S===s&&Math.sign(x)===k&&+Z===z&&mesh==='shell.Lights.glass')
 const skin=Math.abs(+row[3])
 for(let i=0;i<192;i++){
   const a=(i+.5)*Math.PI/96
   for(const v of [.88,.90,.905,.91,.92]){
     function pos(x){return new Vector3(k*x,z+r*v*Math.sin(a),s+shift*(skin-x)/(skin-face+.008)+r*v*Math.cos(a))}
     const start=pos(face-.01),end=pos(skin-.105)
     const ray=new Raycaster(start,end.clone().sub(start).normalize(),0,start.distanceTo(end))
     assert(!ray.intersectObject(lining,false).length,[s,k,i,v])
     total++
   }
 }
}
assert.equal(total,16320+960*(e259.length+fg260.length+e263.length+fg264.length+court.length))
console.log(total,'angled perimeter samples clear of the lining')
