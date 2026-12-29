// A, only below the watertight flat. The shell keeps its own plating.
import {floor,nav} from './walk.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3,Matrix4,Line3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const A=-22.6292,aft=A+.074
const hull=[],seal=[],all=[],flat=[]
const bounds=new Box3(new Vector3(-3.3,-24,A-.001),new Vector3(3.3,-14.84,aft+.001))
for(const name of ['shell','bow','fine-bow']){
 const raw=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   if(m.parent?.userData.name==='Hull | station loft')hull.push(m)
   else if(m.userData.name==='shell.Seal562.chalk')seal.push(m)
   else if(m.userData.name==='shell.PeakRoof562.deck')flat.push(m)
   else all.push(m)
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
 })
}
assert(seal.length&&flat.length&&hull.length)
const cast=(group,x,s,y,dx,ds,dz,n)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,dz,ds),0,n).intersectObjects(group,false)
const span=1.38
const top=x=>floor(span,-A,'Peak')+(floor(3.3,-A,'Peak')-floor(span,-A,'Peak'))*Math.max(0,Math.abs(x)-span)/(3.3-span)-.085
const near=(a,b)=>assert(Math.abs(a-b)<.00002,[a,b])
let probes=0,margin=0,joints=0
for(const s of [A,aft]){
 const side=s===A?1:-1
 for(let i=-61;i<=61;i++){
   const x=(i+.053)*.051
   const bottom=cast(hull,x,s,top(x)-.01,0,0,-1,10)[0].point.y
   for(let j=0;j<32;j++){
     const y=bottom+(top(x)-bottom)*(j+.37)/32
     const hit=cast(seal,x,s-side*.04,y,0,side,0,.06)
     assert.equal(hit.length,1,[s,x,y])
     near(hit[0].point.z,s)
     assert(hit[0].face.normal.z*side<-.99)
     probes++
   }
   for(const offset of [-.00025,.00025]){
     const hits=cast(seal,x,s-side*.04,bottom+offset,0,side,0,.06)
     assert.equal(hits.length,offset>0?1:0,[s,x,bottom,offset])
     margin++
   }
   for(const offset of [-.01,.01]){
     const edges=cast(seal,x,s-side*.04,top(x)+offset,0,side,0,.06)
     assert.equal(edges.length,offset<0?1:0)
   }
 }
}
for(let i=-62;i<=62;i++){
 const x=(i+.07)*.051
 for(const sign of [-1,1]){
   const s=A+.0003*sign
   const p=cast(sign>0?seal:flat,x,s,top(x)+.018,0,0,-1,.04)
   assert.equal(p.length,1)
   near(p[0].point.y,top(x))
   joints++
 }
}
// The raised strake lips and butt straps already bed into the shell.
const maxSeatMM={wall:0,roof:0}
for(const m of all)for(const o of [...seal,...(m.userData.name?.startsWith('bow.')?flat:[])]){
 const pose=new Matrix4().copy(m.matrixWorld).invert().multiply(o.matrixWorld)
 if(!m.geometry.boundsTree.intersectsGeometry(o.geometry,pose))continue
 const wall=seal.includes(o),key=wall?'wall':'roof'
 // No. 1 tank top terminates flush against the hold face of A.
 if(m.userData.name==='shell.TankTop563.deck'){
   assert(wall)
   assert(Math.abs(new Box3().setFromObject(m).min.z-aft)<.00001)
   assert(Math.abs(new Box3().setFromObject(o).max.z-aft)<.00001)
   continue
 }
 assert.equal(m.userData.name,wall?'bow.Seams.red':'bow.Butts.red')
 const line=new Line3()
 m.geometry.boundsTree.bvhcast(o.geometry.boundsTree,pose,{
   intersectsTriangles(a,b){
    if(!a.intersectsTriangle(b,line))return false
    for(const p of [line.start,line.end,line.getCenter(new Vector3())]){
      const v=p.clone().applyMatrix4(m.matrixWorld)
      const x=cast(hull,0,v.z,v.y,Math.sign(v.x),0,0,5)[0].distance
      const mm=(x-Math.abs(v.x))*1000
      assert(mm>-.02&&mm<(wall?6:4),[key,mm,v.z,v.y])
      maxSeatMM[key]=Math.max(maxSeatMM[key],mm)
    }
    return false
   }
 })
}
assert(nav.cargo37[0][2]>aft+.24)
console.log('Lower A from Orlop to hull',{probes,margin,joints,maxSeatMM})
