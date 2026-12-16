import * as T from 'three'

// A separate section camera keeps the visitor's position and the streaming
// camera in ship coordinates until the playback finishes.
export function sectionViewer(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.035,100)
 scene.background=new T.Color(0x142533)
 const sun=new T.DirectionalLight(0xffeed1,2.1)
 sun.position.set(3,7,4)
 scene.add(sun,new T.HemisphereLight(0xe8f5ff,0xb6cadd,1.6))
 const unit=new T.BoxGeometry(),metal=new T.MeshStandardMaterial({color:0x77929d})
 const marker=new T.Mesh(new T.SphereGeometry(.145,20,16),new T.MeshBasicMaterial({color:0xffb941}))
 scene.add(marker)
 let current,frame
 function build(trip){
   if(frame){scene.remove(frame);frame.dispose()}
   current=trip
   const parts=[],dummy=new T.Object3D()
   function box(x,y,z,w,h,d,color=0xeeeeee,angle=0){
     dummy.position.set(x,y,z)
     dummy.scale.set(w,h,d)
     dummy.rotation.x=angle
     dummy.updateMatrix()
     parts.push([dummy.matrix.clone(),new T.Color(color)])
   }
   const stair=trip.section.stair,depth=stair?3.7:1.45
   for(const side of [-1,1]){
     for(const end of [-1,1])box(side*1.15,trip.rise/2,end*depth/2,.076,trip.rise+.1,.076)
   }
   for(const {x,y,z,step} of trip.flights){
     const n=Math.ceil(step/(stair?.19:.29))
     const back=stair?0:-.31
     for(let j=1;j<=n;j++){
       box(x,y+step*j/n-.025,back+z*(1-2*j/n),.77,.05,stair?.22:.057,0xffffff)
     }
     for(const hand of [-1,1]){
       const angle=Math.atan2(-2*z,step)
       box(x+hand*.395,y+step/2,back,.057,Math.hypot(step,2*z),.064,0x96afb6,angle)
       if(stair)box(x+hand*.395,y+step/2+.85,0,.046,Math.hypot(step,2*z),.046,0xffd09b,angle)
       for(const r of [0,1])box(x+hand*.395,y+r*step+.42,back+(1-2*r)*z,.047,.89,.046)
     }
     // Receiving grating at the head. Leave the climbing side open.
     for(let j=0;j<14;j++)box(-1.1+j*.169,y+step-.05,stair?-z*1.18:.46,.073,.09,stair?.48:.47)
     if(!stair){
       for(let j=0;j<9;j++)box(-x,y+step-.05,-.7+j*.103,1.09,.09,.06)
     }
     box(0,y+step-.12,-depth/2,2.38,.13,.08,0x879aa2)
     box(0,y+step-.12,depth/2,2.38,.13,.08,0x879aa2)
   }
   box(0,-.08,0,2.38,.16,depth)
   frame=new T.InstancedMesh(unit,metal,parts.length)
   parts.forEach(([matrix,color],i)=>{frame.setMatrixAt(i,matrix);frame.setColorAt(i,color)})
   scene.add(frame)
 }
 return (renderer,aspect,trip)=>{
   if(current!==trip)build(trip)
   const [x,y,z]=trip.at(trip.t)
   marker.position.set(x,y+.19,z)
   camera.aspect=aspect
   camera.updateProjectionMatrix()
   const distance=Math.max(7,5/aspect)
   camera.position.set(distance*.56,y+distance*.29,distance*.84)
   camera.lookAt(0,y,0)
   renderer.render(scene,camera)
 }
}
