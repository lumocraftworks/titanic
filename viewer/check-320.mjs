import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,views,zone,shortcuts} from './walk.js'
import {routes320} from './routes320.js'
import {stepRoute} from './promenade.js'
import {glaze219} from './glass219.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','))
const windows=csv('windows28'),print=csv('d291')
const paths=routes320(nav)
assert.equal(paths.length,6)
let trials=0
for(const path of paths)for(const dir of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const [[x,s,level],...steps]=dir.map(row=>[...row])
 const p={x,y:-s,level}
 for(let n=0;steps.length&&n<2400;n++)assert(!stepRoute(p,steps,.03,speed).blocked,JSON.stringify({p,steps}))
 assert(!steps.length)
 trials++
}
const meshes=[]
for(const file of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.max.z<27||box.min.z>46||box.min.y>-2||box.max.y< -10)return
   glaze219(o)
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.material.side=DoubleSide
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function hits(a,b){
 return new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(meshes,false)
}
const name=t=>t.object.userData.name||t.object.parent.userData.name
let samples=0,rays=0,min=Infinity
for(const [key,entry,s,eye] of nav.forward320){
 const k=Math.sign(entry)
 const [,x,y,,,level]=views[shortcuts.indexOf('LANE320'+key)]
 assert(x===eye&&-y===s&&level==='d'&&zone(x,y,level).includes(key))
 const edge=atlas.links.find(g=>g.kind==='open edge'&&g.points[0][0]==='D'&&g.points[0][1]===s&&g.points[0][2]===entry)
 assert(edge&&edge.spaces.includes(k<0?'D007':'D008'))
 const mark=print.find(row=>row[0]==='branch-'+key)
 assert(Math.abs((mark[4]-mark[3])*.01659-.10-edge.width)<.009)
 for(let i=0;i<=48;i++)for(const v of [-.07,0,.07]){
   const X=entry+(eye+k*.59-entry)*i/48,S=s+v
   assert(clear(X,-S,'d'),[X,S])
   const p=new Vector3(X,floor(X,-S,'d')+.1,S)
   const down=hits(p,p.clone().add(new Vector3(0,-.35,0)))
   const up=hits(p,p.clone().add(new Vector3(0,4,0)))
   assert(down.length&&Math.abs(down[0].distance-.10)<.007&&up.length&&up[0].distance>2,JSON.stringify([X,S,down[0]?.distance,up[0]?.distance]))
   min=Math.min(min,up[0].distance+.10)
   samples++
 }
 const lights=windows.filter(([d,h,t])=>d==='D'&&h===(k<0?'port':'starboard')&&+t===s)
 assert.equal(lights.length,1)
 const [,,,X,Z]=lights[0]
 for(const h of [1.15,1.65])for(const u of [-.08,0,.08])for(const v of [-.06,0,.06]){
   const a=new Vector3(eye,floor(eye,-s,'d')+h,s)
   const centre=new Vector3(+X,+Z+v,s+u)
   const b=a.clone().lerp(centre,1.15)
   for(const line of [hits(a,b),hits(b,a)]){
     assert(line.some(t=>name(t)==='shell.Lights.glass')&&line.every(t=>t.object.material.transparent),JSON.stringify([key,h,u,v,line.map(name)]))
     rays++
   }
 }
}
console.log(trials,'walks,',samples,'floor and ceiling samples, min',min,rays,'two-way rays at seated and standing heights')
