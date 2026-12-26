// GLB clearances for the B Deck single-room wardrobe and dressing table tests.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,Float32BufferAttribute,Group,Matrix4,Raycaster,Vector3} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

function geometry(v,count){
 if(count)assert.equal(v.length,9*count)
 else assert(v.length>=9*304)
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(v,3))
 geo.boundsTree=new MeshBVH(geo)
 return geo
}
export function measure(a,b,transform=new Matrix4()){
 return a.boundsTree.closestPointToGeometry(b,transform).distance
}
// Default to the runtime angle. Static sweep tests pass a half-degree index.
export function hinge(d,i){
 return new Matrix4().makeTranslation(d.hx,0,d.hs)
   .multiply(new Matrix4().makeRotationY(i===undefined?d.angle:d.turn*i*Math.PI/360))
   .multiply(new Matrix4().makeTranslation(-d.hx,0,-d.hs))
}

export async function fixtureAudit(...packs){
 const sys=doorSystem(nav.leaves,[],nav.obstacles)
 const group=new Group(),plates=group.userData.plates220=new Set()
 const fixtures=[]
 for(const key of ['bridge','fine-bridge',...packs]){
  const b=readFileSync('dist/form/'+key+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh)return
    const name=o.userData.name
    if(!/\.ForwardLeaf\.|\.GlassPress392\.|\.Wardrobe392\.|\.Dresser392\.|\.Settee386\.|\.Accommodation\.(Sofa|Bed|Basin)\.B\.|\.Cabinet387\.|\.Bed382\.|\.Rack386\./.test(name))return
    const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
    plates.add(name)
    if(sys.bind(group,name,geo,o.material))return
    const kind=name.includes('.Wardrobe392.')?'Wardrobe':name.includes('.Dresser392.')?'Dresser':
      name.includes('FixedJamb.')?'Jamb':/Basin|Cabinet387/.test(name)?'Basin':/Bed|Rack386/.test(name)?'Bed':'Sofa'
    fixtures.push([kind,(geo.index?geo.toNonIndexed():geo).attributes.position.array])
  })
 }
 function moving(d,count){
  const vertices=[]
  for(const {ranges,original} of group.userData.doors)for(const r of ranges)
    if(r.leaf===d)vertices.push(...original.subarray(r.start,r.end))
  return geometry(vertices,count)
 }
 function fixed([,kind,x,s,w,h],count){
  const vertices=[]
  for(const [type,v] of fixtures)if(type===kind)for(let i=0;i<v.length;i+=9){
    const u=(v[i]+v[i+3]+v[i+6])/3,t=(v[i+2]+v[i+5]+v[i+8])/3
    if(Math.abs(u-x)<w/2+.045&&Math.abs(t-s)<h/2+.045)vertices.push(...v.subarray(i,i+9))
  }
  return geometry(vertices,count)
 }
 return {sys,group,moving,fixed}
}

// Prune distant triangles once a pair can no longer violate the clearance.
export function beyond(a,b,transform,limit){
 const hit=a.boundsTree.closestPointToGeometry(b,transform,{},undefined,limit,limit+.000001)
 return !hit||hit.distance>limit
}
export function walkBothWays(sys,guide,name){
 let walks=0
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const path=guide.slice()
   if(reverse)path.reverse()
   const [x,s]=path.shift(),pos={x,y:-s,level:'B'}
   assert(clear(x,-s,'B'),name)
   for(let i=0;i<500&&path.length;i++){
     const result=stepRoute(pos,path,i%2?.016:.08,speed,sys)
     assert(!result.blocked,JSON.stringify({name,speed,reverse,pos}))
   }
   assert(!path.length,name)
   walks++
 }
 return walks
}

export function probeGlass(group,d,plate){
 const ray=new Raycaster()
 const center=new Vector3(...plate.center).applyMatrix4(hinge(d))
 const normal=new Vector3(...plate.normal).applyAxisAngle(new Vector3(0,1,0),d.angle)
 ray.set(center.addScaledVector(normal,.02),normal.negate())
 const hit=ray.intersectObjects(group.children,false).find(v=>v.object.name===plate.owner)
 assert(hit&&Math.abs(hit.distance-.02)<1e-5,d.label)
}
