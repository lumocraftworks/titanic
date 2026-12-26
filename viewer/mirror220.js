import {projected422,hidden422,masked422} from './sight422.js'
import * as T from 'three'

const up=new T.Vector3(0,1,0)
const delta=new T.Vector3()

export function surface220(row){
 const center=new T.Vector3(...row.center)
 const normal=new T.Vector3(...row.normal)
 const right=up.clone().cross(normal)
 const sphere=new T.Sphere(center,Math.hypot(row.width,row.height)/2)
 return {...row,center,normal,right,sphere}
}

// The virtual eye looks along the outward normal through the exact aperture.
// Its camera-right vector points left on the glass. Reverse U on the face.
// Clipping just in front of the plate excludes the backing and adjacent cabin.
export function reflected220(cam,p,eye){
 delta.subVectors(eye,p.center)
 const depth=delta.dot(p.normal)
 if(depth<=.015)return false
 cam.position.copy(eye).addScaledVector(p.normal,-2*depth)
 cam.lookAt(delta.copy(cam.position).add(p.normal))
 cam.updateMatrixWorld()
 delta.subVectors(eye,p.center)
 const x=delta.dot(p.right),y=-delta.y
 cam.near=depth+.001
 cam.far=depth+36
 const k=cam.near/depth
 cam.projectionMatrix.makePerspective((x-p.width/2)*k,(x+p.width/2)*k,
     (y+p.height/2)*k,(y-p.height/2)*k,cam.near,cam.far)
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 return true
}

// The octagon also handles rectangular faces (zero corner cut).
function shape(p){
 const a=p.width/2,b=p.height/2,c=p.corner
 const points=p.panes?p.panes.flatMap(({x,y,w,h})=>[
   [x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]
 ]):c?[[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]]:
   [[-a,-b],[a,-b],[a,b],[-a,b]]
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(([x,y])=>[x,y,0]),3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(points.flatMap(([x,y])=>[.5-x/p.width,.5+y/p.height]),2))
 geo.setIndex(p.panes?p.panes.flatMap((_,i)=>{
   const j=i*4
   return [j,j+1,j+2,j,j+2,j+3]
 }):points.slice(2).flatMap((_,i)=>[0,i+1,i+2]))
 return geo
}

export function mirrorPool(scene,rows,manager,renderer,nav,doors){
 const surfaces=rows.map(row=>{
   const p=surface220(row)
   if(row.hinge)p.rest=row
   if(nav?.mirrorWalls422&&(/^(Single dresser|Single wardrobe|B Deck side stand)$/.test(p.family)||p.owner.includes('.Basin.B.'))){
     const {x,z}=p.center
     // Includes the full reach of a swinging wardrobe and the 4 m view radius.
     p.panels=(doors?.leaves??[]).filter(d=>['ForwardLeaf','MidLeaf'].includes(d.family)&&
       !d.roundLight&&Math.abs(d.x-x)<6&&Math.abs(d.s-z)<6)
     p.walls=nav.mirrorWalls422.filter(([a,b,l,r])=>a<z+5&&b>z-5&&l<x+5&&r>x-5)
   }
   return p
 })
 // Study 398. A single off-axis view covers both coplanar barber
 // glasses. Two separate quads leave the wall over the basin untouched.
 const pair=surfaces.filter(p=>p.family==='Barber glass')
 if(pair.length===2){
   const [a,b]=pair
   if(a.owner===b.owner&&a.normal.equals(b.normal)&&
       Math.abs(a.center.clone().sub(b.center).dot(a.normal))<1e-6){
     const center=a.center.clone().lerp(b.center,.5)
     const panes=pair.map(p=>({
       x:p.center.clone().sub(center).dot(a.right),y:p.center.y-center.y,
       w:p.width/2,h:p.height/2
     }))
     const width=2*Math.max(...panes.map(p=>Math.abs(p.x)+p.w))
     const height=2*Math.max(...panes.map(p=>Math.abs(p.y)+p.h))
     surfaces.splice(surfaces.indexOf(b),1)
     Object.assign(a,{center,panes,width,height,sphere:new T.Sphere(center,Math.hypot(width,height)/2)})
   }
 }
 const slots=[],virtual=new T.PerspectiveCamera(),frustum=new T.Frustum(),matrix=new T.Matrix4()
 function allocate(p,size){
   const target=new T.WebGLRenderTarget(size,size,{colorSpace:T.SRGBColorSpace})
   const face=new T.Mesh(shape(p),new T.MeshBasicMaterial({map:target.texture,color:0xebeef0,fog:false}))
   face.name='Mirror · '+p.family
   face.visible=false
   scene.add(face)
   return {face,target,size,p}
 }
 function release(){
   const {face,target}=slots.pop()
   scene.remove(face)
   target.dispose()
   face.material.dispose()
   face.geometry.dispose()
 }
 function update(camera,enabled,compact){
   const list=[]
   if(enabled){
     camera.updateMatrixWorld()
     frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
     for(const p of surfaces){
       if(p.hinge){
         // The rendered leaf and reflection share the same hinge after streaming.
         let d
         for(const group of manager.live.values()){
           d=group.userData.mirrorHinges?.get(p.hinge)
           if(d)break
         }
         if(!d)continue
         if(d.angle!==p.angle){
           p.angle=d.angle
           const [x,,s]=p.rest.center,c=Math.cos(d.angle),r=Math.sin(d.angle)
           p.center.x=d.hx+c*(x-d.hx)+r*(s-d.hs)
           p.center.z=d.hs+c*(s-d.hs)-r*(x-d.hx)
           p.normal.fromArray(p.rest.normal).applyAxisAngle(up,d.angle)
           p.right.crossVectors(up,p.normal)
         }
       }
       delta.subVectors(camera.position,p.center)
       const distance=delta.lengthSq(),depth=delta.dot(p.normal)
       if(distance>16||Math.abs(delta.y)>1.6||depth<=.015||!frustum.intersectsSphere(p.sphere))continue
       let resident=false
       for(const group of manager.live.values()){
         if(group.userData.plates220?.has(p.owner)){resident=true;break}
       }
       if(!resident)continue
       if(p.walls&&(hidden422(camera.position,p)||masked422(camera.position,p)))continue
       p.area=projected422(p,matrix)
       if(!(p.area>0))continue
       list.push(p)
     }
     list.sort((a,b)=>b.area-a.area)
     list.length=Math.min(list.length,compact?1:2)
   }
   const size=compact?192:384
   while(slots.length&&(slots.length>list.length||size!==slots[0].size))release()
   if(!list.length)return
   // Hide every live overlay during each pass, including opposing mirrors.
   for(const {face} of slots)face.visible=false
   const original=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate
   try{
     renderer.shadowMap.needsUpdate=false
     const now=performance.now()
     for(const [i,p] of list.entries()){
       const slot=slots[i]??(slots[i]=allocate(p,size))
       const {face,target}=slot
       // Door motion and streaming invalidate shadows. Reuse a stationary
       // reflection between those events even on slow software renderers.
       if(slot.p===p&&slot.angle===p.angle&&slot.eye?.equals(camera.position)&&!shadow){
         slot.idle++
         if(slot.idle<6||now-slot.stamp<100)continue
       }
       slot.idle=0
       slot.angle=p.angle
       if(slot.p!==p){
         face.geometry.dispose()
         face.geometry=shape(p)
         face.name='Mirror · '+p.family
         slot.p=p
       }
       face.position.copy(p.center).addScaledVector(p.normal,.0006)
       face.rotation.y=Math.atan2(p.normal.x,p.normal.z)
       reflected220(virtual,p,camera.position)
       renderer.setRenderTarget(target)
       renderer.render(scene,virtual)
       slot.eye=camera.position.clone()
       slot.stamp=now
     }
   }finally{
     renderer.setRenderTarget(original)
     renderer.shadowMap.needsUpdate=shadow
     for(const {face} of slots)face.visible=true
   }
 }
 return {update}
}
