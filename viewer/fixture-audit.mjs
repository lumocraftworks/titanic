// GLB clearances for the B Deck single-room wardrobe and dressing table tests.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,Float32BufferAttribute,Group,Matrix4} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav} from './walk.js'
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
    if(!/\.ForwardLeaf\.|\.GlassPress392\.|\.Wardrobe392\.|\.Dresser392\.|\.Settee386\.|\.Accommodation.Sofa.B\./.test(name))return
    const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
    plates.add(name)
    if(sys.bind(group,name,geo,o.material))return
    fixtures.push([name.includes('.Wardrobe392.')?'Wardrobe':name.includes('.Dresser392.')?'Dresser':'Sofa',(geo.index?geo.toNonIndexed():geo).attributes.position.array])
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
