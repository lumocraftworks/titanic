import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,walk} from './walk.js'
import {assets} from './sections.js'
const meshes=[]
const bounds=new Box3(new Vector3(-8,-22,175),new Vector3(0,-6,195))
for(const part of assets){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,s,y,dx,ds,dz,r)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,dz,ds),0,r).intersectObjects(meshes,false)
const nam=r=>r.object.userData.name||r.object.name
const ep=(x,s)=>floor(x,-s,'E')
const up=(x,s)=>ray(x,s,-21.349,0,0,1,ep(x,s)+21.349+1.82)
const same=(a,b)=>Math.abs(a-b)<.002
const depth=(hits,name,y)=>assert(hits.some(r=>nam(r)===name&&same(r.point.y,y)),name+' '+y)
for(const [id,x,s,u,t] of [['O',-2.35,193.65,-1.4,192.9],['N',-2.55,177.17,-3.6,178.3]]){
 const aft=id==='O'
 assert(clear(x,-s,'ER')&&!clear(x,-s,'E'))
 assert(same(ep(x,s),aft?-9.749:-9.948))
 const central=up(x,s)
 if(aft){
   depth(central,'shell.MachineryRoom.chalk',-18.63)
   depth(central,'shell.MachineryRoom.chalk',-18.53)
   depth(central,'shell.Hold5.deck',-18.45)
   depth(central,'stern.Cold208.chalk',-16.10)
   depth(central,'shell.Hold5.chalk',-15.83)
 }else{
   depth(central,'shell.Cross519.deck',-18.51)
   depth(central,'shell.Cross519.chalk',-15.795)
   depth(central,'shell.MachineryRoom.chalk',-15.65)
   depth(central,'shell.MachineryRoom.chalk',-15.55)
 }
 for(const h of [.18,.90,1.26,1.8]){
   const first=ray(x,s,ep(x,s)+h,-1,0,0,3.7)[0]
   assert(nam(first)==='shell.chalk'&&same(first.point.x,aft?-2.519:-2.859))
 }
 const alley=aft?-3.36:-3.70
 assert(clear(alley,-s,'E'))
 depth(ray(alley,s,ep(alley,s)+.2,0,0,-1,.4),'shell.deck',ep(alley,s))
 // Check the entire rise into standing space, without suppressing cold equipment.
 let base=0,near=0,prior=0
 const inner=new Set(),outer=new Set()
 for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){
   const v=x+i*.02,r=s+j*.02
   const hits=up(v,r)
   assert(hits.length&&!clear(v,-r,'E'))
   if(clear(v,-r,'ER'))base++
   assert(ray(v,r,-21.2,0,0,-1,.35).length)
   // The 557 overhead is within 300 mm of E. Separate its
   // footprint from the earlier E lining and floor measurements.
   const around=ray(v,r,ep(v,r)+.3,0,0,-1,.6)
   if(around.length)near++
   if(around.some(o=>!nam(o).includes('.Returns557.')))prior++
   for(const h of hits){
    outer.add(nam(h))
    if(Math.abs(i)<=11&&Math.abs(j)<=11)inner.add(nam(h))
   }
 }
 assert.deepEqual([base,near,prior],aft?[1008,1681,587]:[1189,933,933])
 if(aft)assert(![...outer].some(n=>n.includes('.Brine165.')) && inner.has('stern.Cold208.chalk'))
 else{
   assert(inner.has('shell.deck')&&inner.has('shell.Cross519.chalk'))
   assert(outer.has('shell.Refrigerator520.chalk')&&outer.has('shell.SaloonGuide.iron'))
 }
 // The isolated port walk reaches the trial beside O. The other trial
 // belongs to the electrical space across N, never a shortcut through N.
 for(const [a,b,c,d] of [[x,s,u,t],[u,t,x,s]]){
   const p={x:a,y:-b,level:'ER',standing:true}
   assert(clear(a,-b,'ER'))
   walk(p,1,0,Math.atan2(c-a,b-d),Math.hypot(c-a,d-b)/1.4,1)
   assert.equal(p.level,'ER')
   if(aft)assert(same(p.x,c)&&same(p.y,-d))
   else assert((-p.y-177.6244)*(b-177.6244)>0)
 }
 console.log(id,'full-rise samples 1681, ER and near-E hits',{base,near})
 // Sliding subsets use an 11 × 11 grid for body clearance on E.
 // Test the isolated brine bank separately, independent of the plating.
 const brine=meshes.filter(m=>nam({object:m}).includes('Brine165'))
 for(const width of [.44,.8]){
   let n=0,e=0,free=0
   for(let i=-10;i<=10;i++)for(let j=-6;j<=6;j++){
     const a=x+i*.04,b=s+j*.04
     if(b+width/2>(aft?194.0836:177.6244))continue
     n++
     assert(!clear(a,-b,'E'))
     let usable=false,clash=false
     for(let k=-5;k<=5;k++)for(let l=-5;l<=5;l++){
       const v=a+k*width/10,r=b+l*width/10
       if(!usable&&clear(v,-r,'E'))usable=true
       if(aft&&!clash){
         const probe=new Raycaster(new Vector3(v,-18.5,r),new Vector3(0,1,0),0,3)
         if(probe.intersectObjects(brine,false).length)clash=true
       }
     }
     if(usable)e++
     if(!clash)free++
   }
   const small=width===.44
   assert.deepEqual([n,e],aft?(small?[252,48]:[147,63]):(small?[252,12]:[168,40]))
   if(aft)assert.equal(free,n)
   console.log(id,width,'trials and E edge contacts',n,e)
 }
}
