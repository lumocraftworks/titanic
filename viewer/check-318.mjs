import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,Vector3,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,floor,shortcuts,views,clear,guidance,escapeAt,ladder} from './walk.js'
import {stepRoute} from './promenade.js'
import {covers318} from './routes318.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const meshes=[]
for(const region of ['shell','bow','well','after','stern']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!/(\.Hold[1-6]\.|\.HoldFrame204\.)/.test(o.userData.name))return
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
const ray=(origin,dir,max)=>{
 const r=new Raycaster(new Vector3(...origin),new Vector3(...dir).normalize(),0,max)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
assert.equal(covers318.length,7)
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
let walks=0,tests=0,eyes=0,min=Infinity
for(const [i,{key,n,path,view}] of covers318.entries()){
 const [,x,y,yaw,pitch,k]=view
 const [,,a,b,inner,H,u,v,off,r]=q.cargo37[n-1],origin=floor(x,y,k)
 const sign=Math.sign(x),[U,V]=path.at(-1)
 const mouth=atlas.links.find(m=>m.id==='X'+(121+i))
 const trial=atlas.links.find(m=>m.id==='X'+(331+i))
 assert.equal(mouth.kind,'hatch')
 assert.equal(trial.kind,'proposed')
 assert.equal(trial.points.at(-1)[0],n<4?'Hold':'Orlop')
 assert(Math.abs(U-trial.points[1][2])<.001)
 assert(Math.abs(V-trial.points[1][1])<.001||n===4&&Math.abs(V-trial.points[1][1]+.1956)<.001)
 if(n===4)assert(Math.abs(mouth.points[0][1]+mouth.length/2-atlas.bulkheads.N-.2568)<.001)
 assert.deepEqual(views[shortcuts.indexOf('COVER'+key)],view)
 assert(clear(x,y,k)&&!escapeAt({x:U,y:-V,level:k})&&!ladder({x:U,y:-V,level:k}))
 assert.match(guidance({x:U,y:-V,level:k}),/no exit through hatch/)
 const group=graph.filter(([x,s,l])=>k===l&&s/10>a&&s/10<b&&(n!==4||x*sign>0))
 assert(group.length)
 const exits=new Set(group.flatMap(row=>row.slice(4).map(j=>graph[j][2])).filter(level=>level!==k))
 const stair=nav.stairs.findIndex(([name])=>name==='Provisions orlop')
 assert(stair>=0)
 assert.deepEqual([...exits],n===3?['Pipe']:key==='4P'?[stair]:[],key)
 for(const h of [1.15,1.65]){
   const hit=ray([x,origin+h,-y],[Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)],8)
   assert(hit&&Math.abs(hit.point.x-sign*off)<=r+.05&&hit.point.z>=u-.05&&hit.point.z<=v+.05,
     [key,h,hit?.object.userData.name,hit?.point.x,hit?.point.z])
   eyes++
 }
 for(let j=-3;j<=3;j++)for(let p=-3;p<=3;p++){
   const A=U+j*.08,B=V+p*.08,z=floor(A,-B,k)
   const limit=n===6?floor(2.80,-B,'i')+.254-z:n===1?H+q.cargo563[0]:n===3?q.levels.Mail+q.cover594[0]-z:H
   const up=ray([A,z+.08,B],[0,1,0],limit)
   const down=ray([A,z+.08,B],[0,-1,0],.14)
   assert(up&&down&&Math.abs(down.point.y-z)<.002&&up.point.y-z>1.85&&up.point.y<z+limit-.04,[key,A,B,z,up?.point.y,down?.point.y,up?.object.userData.name])
   tests++
   min=Math.min(min,up.point.y-z)
 }
 for(const speed of [1,3,6])for(const rev of [true,false]){
   const todo=rev?[...path].reverse():path.slice()
   const [x,s,level]=todo.shift(),p={x,y:-s,level}
   for(let j=0;j<1000&&todo.length;j++)assert(!stepRoute(p,todo,j%2?.016:.08,speed).blocked,key)
   assert.equal(todo.length,0)
   walks++
 }
}
console.log(walks,'inspection walks,',tests,'floor and closed cover pairs,',eyes,'sight lines, minimum clear height',min)
