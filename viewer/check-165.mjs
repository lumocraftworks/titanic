import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,DoubleSide,Vector3} from 'three'
import {nav,q,clear,views,shortcuts} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const [,k,a,b]=nav.cargo37.find(([n])=>n===5)
const [,x0,y0,yaw,,level]=views[shortcuts.indexOf('BRINE165')]
assert(level===k&&clear(x0,y0,k))
assert(Math.cos(yaw)<0&&Math.abs(x0-(b+y0)*Math.tan(yaw))<.25)
const bytes=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const mesh=[]
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.includes('Brine165.'))return
 o.material.side=DoubleSide
 mesh.push(o)
})
function depth(x,h,limit=1){
 const ray=new Raycaster(new Vector3(x,q.levels[k]+h,b-1),new Vector3(0,0,1),1-limit,1)
 const hit=ray.intersectObjects(mesh,false)[0]
 assert(hit,[x,h])
 return 1-hit.distance
}
// The fit uses the same total tube chord length as the six-run version.
const X=1.54,T=2.48543158327,P=1.925/15
assert(Math.abs(16*T+7*24*Math.sin(Math.PI/24)*P+.72-43.3010500366)<1e-8)
for(let c=0;c<2;c++)for(let row=0;row<8;row++){
 const z=.245+P*(c+2*row),d=.137+.065*c
 for(const x of [-2.2,0,2.2])assert(Math.abs(depth(X+x,z)-d-.022)<.002,[x,z])
 // The first bend of the rear circuit is behind the nearer supply stub.
 if(row<7)assert(Math.abs(depth(X+(-1)**(row+c)*(T+P),z+P,d+.03)-d-.022)<.003,[c,row])
 for(const x of [-2.72,-.92,.92,2.72])assert(Math.abs(depth(X+x*T/3.32,z)-d-.031)<.002,[c,row,x])
}
assert(Math.abs(depth(0,.12)-.081)<.001)
for(let i=-18;i<=18;i++){
 assert.equal(clear(i/10,-b+.54,k),i>=-14)
 assert.equal(clear(i/10,-b+.35,k),false)
 assert(!clear(i/10,-b,k))
 // Only the insulated return of the low refrigerator door crosses this face.
 const inGate=Math.abs(i/10+1.2192)<.4572-.21
 assert.equal(clear(i/10,-a,k),inGate)
}
const index=graph.findIndex(([x,s,t])=>t===k&&s===1935&&x===-13)
assert(index>=0)
const component=new Set([index])
const exits=new Set()
for(const i of component)for(const j of graph[i].slice(4)){
 const [x,s,t]=graph[j]
 if(t===k&&s>a*10&&s<b*10)component.add(j)
 else exits.add(j)
}
assert(exits.size&&[...exits].every(j=>{
 const [x,s,t]=graph[j]
 return t===k&&s<=a*10&&s>=1770&&Math.abs(x+12)<=1
}))
const loop=[...component].map(i=>graph[i])
assert(loop.every(([,s,t])=>s>a*10&&s<b*10&&t===k))
for(const end of [1785,1935])assert(loop.some(([x,s])=>s===end&&Math.abs(x)<10),end)
console.log('No. 5 insulated panel, sixteen alternating runs, fourteen bends and 64 clamps checked. Inspection loop connects only through N.')
