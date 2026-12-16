import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {sections,fine} from './sections.js'

// Budget up to six seconds for the region ahead. Keep the immediate
// neighbourhood on both sides for turns, with at most three regions live.
export function regionPlan(s,compact,velocity,retained){
 const radius=compact?17:28
 const ahead=Math.abs(velocity)*(compact?5:6)+2
 const distance=n=>Math.max(0,sections[n][0]-s,s-sections[n][1])
 const toward=n=>velocity>0?sections[n][0]>s:velocity<0&&sections[n][1]<s
 const ordered=Object.keys(sections).sort((a,b)=>distance(a)-distance(b))
 const required=ordered.filter(n=>distance(n)<2)
 const wanted=ordered.filter(n=>distance(n)<=Math.max(radius+(retained(n)?8:0),toward(n)?ahead:0))
 const next=wanted.find(toward)
 return {required,wanted:[...new Set([...required,...(next?[next]:[]),...wanted])].slice(0,3)}
}

function release(group){
 const resources=new Set()
 group.traverse(o=>{
   if(!o.isMesh)return
   if(o.isInstancedMesh)resources.add(o)
   resources.add(o.geometry)
   for(const m of [o.material].flat()){
     resources.add(m)
     for(const t of Object.values(m))if(t?.isTexture)resources.add(t)
   }
 })
 for(const resource of resources)resource.dispose()
}
export async function stream(scene,renderer,{doors,lowerWire=true,covered=true}={}){
 const identity=new T.Matrix4()
 const loader=new GLTFLoader(),live=new Map(),pending=new Map(),retry=new Map()
 const bounds=Object.entries(fine).map(([name,rows])=>[name,rows.map(([a,b])=>
    new T.Box3(new T.Vector3(...a),new T.Vector3(...b)))])
 let requested=new Set(),bytes=0,unloaded=0,lastMotion=0,heading=0
 async function load(name,signal){
   const data=window.bundled?.[name]
   const buf=data?(Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),c=>c.charCodeAt(0))).buffer:
     await fetch(name+'.glb',{signal}).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
   bytes+=buf.byteLength
   const model=(await loader.parseAsync(buf,'')).scene
   model.updateMatrixWorld(true)
   const groups=new Map(),group=new T.Group()
   group.name=name
   const close=[],chairSets=new Map(),frames=[]
   group.userData.close=close
   // Give navigation a turn between CPU-heavy mesh batches.
   let deadline=performance.now()+5
   function collect(obj){
     if(!obj.isMesh)return
     if(!covered&&obj.userData.name?.includes('.Canvas.'))return
     if(covered&&obj.userData.name?.includes('.Detail.Oars.'))return
     if(!lowerWire&&obj.userData.name?.includes('.A.Wire.Lower.'))return
     if(obj.userData.name?.startsWith('LifeboatFrames.')){
       frames.push(obj)
       return
     }
     if(/^(DiningSeat|(Dining|Cane|Saloon|Swivel)Chair)/.test(obj.userData.name)){
       if(!chairSets.has(obj.geometry))chairSets.set(obj.geometry,[])
       chairSets.get(obj.geometry).push(obj)
       return
     }
     // The exported static meshes already use world coordinates. Preserve
     // their buffers and only bake transforms on non-identity instances.
     const geo=obj.matrixWorld.equals(identity)?obj.geometry:obj.geometry.clone().applyMatrix4(obj.matrixWorld)
     if(doors?.bind(group,obj.userData.name,geo,obj.material))return
     if(name in fine){
       obj.material.side=T.DoubleSide
       geo.computeBoundingBox()
       const detail=new T.Mesh(geo,obj.material)
       detail.userData.range=name.startsWith('room-')?12:name.startsWith('caps-')?6:
          /\.(Rivets|Gunwale|WelinBed|Brake|Controls)\./.test(obj.userData.name)?9:16
       detail.visible=false
       close.push(detail)
       group.add(detail)
       return
     }
     if(!groups.has(obj.material))groups.set(obj.material,[])
     groups.get(obj.material).push(geo)
   }
   const objects=[]
   model.traverse(obj=>{if(obj.isMesh)objects.push(obj)})
   const pause=()=>new Promise(resolve=>setTimeout(resolve,0))
   for(const obj of objects){
     collect(obj)
     if(signal&&performance.now()>deadline){
       await pause()
       signal.throwIfAborted()
       deadline=performance.now()+5
     }
   }
   if(frames.length){
     // Split visibility by individual boat while retaining one regional draw.
     const {geometry,material}=frames[0]
     material.side=T.DoubleSide
     geometry.computeBoundingBox()
     const batch=new T.InstancedMesh(geometry,material,frames.length)
     batch.name='30 ft frames'
     batch.userData.boats=frames.map(o=>({matrix:o.matrixWorld.clone(),visible:false,
       box:geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)}))
     batch.visible=false
     batch.frustumCulled=false
     close.push(batch)
     group.add(batch)
   }
   for(const chairs of chairSets.values()){
     const {geometry,material}=chairs[0]
     material.side=T.DoubleSide
     const seats=new T.InstancedMesh(geometry,material,chairs.length)
     chairs.forEach((o,i)=>seats.setMatrixAt(i,o.matrixWorld))
     seats.computeBoundingBox()
     seats.name='Dining chairs'
     seats.userData.range=chairs[0].userData.name.startsWith('DiningChair')?5:16
     seats.visible=false
     close.push(seats)
     group.add(seats)
   }
   for(const [mat,parts] of groups){
     mat.side=T.DoubleSide
     if(signal&&performance.now()>deadline){
       await pause()
       signal.throwIfAborted()
       deadline=performance.now()+5
     }
     const obj=new T.Mesh(parts.length===1?parts[0]:mergeGeometries(parts),mat)
     obj.castShadow=obj.receiveShadow=true
     group.add(obj)
   }
   return group
 }
 const shell=await load('shell')
 scene.add(shell)
 function update(s,overview,compact,eye,velocity=0,section=null){
   const now=performance.now()
   if(overview)heading=0
   else if(Math.abs(velocity)>.1){heading=velocity;lastMotion=now}
   else if(now-lastMotion>1500)heading=0
   const {required,wanted}=regionPlan(s,compact,heading,n=>live.has(n)||pending.has(n))
   if(section&&!required.includes(section))required.push(section)
   requested=new Set(overview?[]:required)
   const projected=eye&&eye.clone()
   if(projected)projected.z=s+heading*1.5
   // Request nearby cabin fittings before distant regions. Keep them
   // through turns, but release them when we leave passenger decks.
   if(eye&&!overview){
     const rooms=[]
     for(const [name,boxes] of bounds){
       if(!name.startsWith('room-'))continue
       const distance=Math.min(...boxes.map(box=>Math.min(box.distanceToPoint(eye),box.distanceToPoint(projected))))
       const vertical=Math.min(...boxes.map(box=>Math.max(0,box.min.y-eye.y,eye.y-box.max.y)))
       if(vertical<(live.has(name)?6:4)&&distance<(live.has(name)?21:15))rooms.push([name,distance])
     }
     for(const [name] of rooms.sort((a,b)=>a[1]-b[1]))requested.add(name)
   }
   if(!overview)for(const name of wanted)requested.add(name)
   // Optional detail never blocks entry into the parent walking section.
   if(eye&&!overview)for(const [name,boxes] of bounds){
     if(name.startsWith('room-')||!requested.has(name.slice(5)))continue
     const limit=name.startsWith('caps-')?(live.has(name)?11:8):(live.has(name)?24:compact?17:20)
     if(boxes.some(box=>box.distanceToPoint(eye)<limit||box.distanceToPoint(projected)<limit))requested.add(name)
   }
   for(const [n,g] of live)if(!requested.has(n)){
     scene.remove(g);release(g);live.delete(n);unloaded++
     renderer.shadowMap.needsUpdate=true
   }
   for(const [n,controller] of pending)if(!requested.has(n))controller.abort()
   // Give a missing walking surface a slot ahead of speculative detail.
   if(!overview&&pending.size>=2&&required.some(n=>!live.has(n)&&!pending.has(n))){
     const optional=[...pending.keys()].reverse().find(n=>!required.includes(n))
     if(optional)pending.get(optional).abort()
   }
   for(const name of requested){
     if(live.has(name)||pending.has(name)||performance.now()<retry.get(name)||pending.size>=2)continue
     const ctrl=new AbortController()
     pending.set(name,ctrl)
     load(name,ctrl.signal).then(group=>{
       if(ctrl.signal.aborted||!requested.has(name)){release(group);return}
       live.set(name,group);scene.add(group);retry.delete(name)
       renderer.shadowMap.needsUpdate=true
     }).catch(err=>{
       if(ctrl.signal.aborted)return
       console.warn(name,err);retry.set(name,performance.now()+3000)
     }).finally(()=>pending.delete(name))
   }
   // Never let the player enter an unloaded collision zone.
   return overview||required.every(n=>live.has(n))
 }
 function closeDetail(position){
   doors?.sync(shell)
   for(const group of live.values()){
     doors?.sync(group)
     for(const mesh of group.userData.close){
       if(mesh.userData.boats){
         let changed=false
         for(const boat of mesh.userData.boats){
           const visible=boat.box.distanceToPoint(position)<(boat.visible?15:13)
           if(visible!==boat.visible)changed=true
           boat.visible=visible
         }
         if(changed){
           mesh.count=0
           for(const boat of mesh.userData.boats)if(boat.visible)mesh.setMatrixAt(mesh.count++,boat.matrix)
           mesh.instanceMatrix.needsUpdate=true
           mesh.visible=mesh.count>0
         }
         continue
       }
       const distance=(mesh.isInstancedMesh?mesh.boundingBox:mesh.geometry.boundingBox).distanceToPoint(position)
       mesh.visible=distance<mesh.userData.range+(mesh.visible?2:0)
     }
   }
 }
 return {update,closeDetail,live,pending,retry,get bytes(){return bytes},get unloaded(){return unloaded}}
}
