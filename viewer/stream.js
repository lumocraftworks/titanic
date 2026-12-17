import {glaze219} from './glass219.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {sections,fine,deckPieces} from './sections.js'

function brotliAvailable(){
 try{new DecompressionStream('brotli');return true}
 catch{return false}
}

// Give the next walkable section time to download and prepare at running
// speed. Limit the visible neighbourhood to three sections.
// At 6× prefer details up to 2.5 s ahead while keeping the original
// compact budget. Clamp teleports so the current deck always wins.
export function lookAhead(speed,compact){
 return Math.sign(speed)*Math.min(21,Math.abs(speed)*(compact?1.5:2.5))
}
export function roomDistance(boxes,eye,projected,loaded){
 // A room file can contain frames at different heights. Cull only when
 // the entire file is out of vertical range, retaining the old compact fit.
 if(!boxes.some(box=>Math.max(box.min.y-eye.y,eye.y-box.max.y)<(loaded?6:4)))return Infinity
 let distance=Infinity
 for(const box of boxes){
   distance=Math.min(distance,box.distanceToPoint(eye),box.distanceToPoint(projected))
 }
 return distance
}
export function regionPlan(s,compact,velocity,retained){
 const radius=compact?30:42
 const ahead=Math.abs(velocity)*12+2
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
 const loader=new GLTFLoader(),live=new Map(),parked=new Map(),pending=new Map(),retry=new Map()
 const decks=typeof __DECKS__==='undefined'?{}:__DECKS__
 const compressed=globalThis.document?.documentElement.hasAttribute('data-static')&&brotliAvailable()
 const bounds=Object.entries(fine).map(([name,rows])=>[name,rows.map(([a,b])=>
    new T.Box3(new T.Vector3(...a),new T.Vector3(...b)))])
 let requested=new Set(),bytes=0,unloaded=0,lastMotion=0,heading=0
 async function download(name,signal){
   const url=name+'.glb'
   const options={signal,priority:name in fine?'low':'high'}
   if(compressed&&!(name in fine)){
     try{
       const response=await fetch(url+'.br',options)
       if(response.ok&&response.body){
         const body=response.body.pipeThrough(new DecompressionStream('brotli'))
         return await new Response(body).arrayBuffer()
       }
       await response.body?.cancel()
     }catch(e){
       if(signal?.aborted)throw e
     }
   }
   const response=await fetch(url,options)
   if(!response.ok)throw Error(response.status)
   return response.arrayBuffer()
 }
 async function load(name,signal){
   const data=window.bundled?.[name]
   const buf=data?(Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),c=>c.charCodeAt(0))).buffer:
     await download(name,signal)
   bytes+=buf.byteLength
   const model=(await loader.parseAsync(buf,'')).scene
   model.updateMatrixWorld(true)
   const groups=new Map(),group=new T.Group()
   group.name=name
   group.userData.plates220=new Set()
   const close=[],chairSets=new Map(),frames=[]
   group.userData.close=close
   // Give navigation a turn between CPU-heavy mesh batches.
   let deadline=performance.now()+5
   function collect(obj){
     if(!obj.isMesh)return
     group.userData.plates220.add(obj.userData.name)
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
     glaze219(obj)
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
 // Preload adjacent levels and keep them longer during stair reversals.
 const preloadMargin=name=>live.has(name)?6:4
 const pieces=(region,height,preload=false)=>
   deckPieces(decks,region,height,preload?preloadMargin:undefined)
 function update(s,overview,compact,eye,velocity=0,section=null,height=eye?.y){
   const now=performance.now()
   if(overview)heading=0
   else if(Math.abs(velocity)>.1){heading=velocity;lastMotion=now}
   else if(now-lastMotion>1500)heading=0
   const {required:regions,wanted}=regionPlan(s,compact,heading,region=>{
     const key=decks[region]?region+'-deck-main':region
     return live.has(key)||pending.has(key)
   })
   if(section&&!regions.includes(section))regions.push(section)
   const walking=overview?[]:[...new Set([...regions,...wanted])].slice(0,3)
   const neighbours=walking.filter(n=>!regions.includes(n))
   const required=overview?[]:regions.flatMap(n=>pieces(n,height))
   const ahead=neighbours.filter(region=>{
     const [start,end]=sections[region]
     return heading>0?start>s:heading<0&&end<s
   })
   const upcoming=(ahead.length?ahead:neighbours.slice(0,1)).flatMap(n=>pieces(n,height))
   requested=new Set([...required,...upcoming])
   if(!overview)for(const region of regions){
     for(const name of pieces(region,height,true))requested.add(name)
   }
   const projected=eye&&eye.clone()
   if(projected)projected.z=s+lookAhead(heading,compact)
   // Keep nearby cabins responsive while reserving priority for the next
   // walking section.
   if(eye&&!overview){
     const rooms=[]
     for(const [name,boxes] of bounds){
       if(!name.startsWith('room-'))continue
       const loaded=live.has(name)
       const distance=roomDistance(boxes,eye,projected,loaded)
       if(distance<(loaded?21:15))rooms.push([name,distance])
     }
     for(const [name] of rooms.sort((a,b)=>a[1]-b[1]))requested.add(name)
   }
   for(const region of neighbours)for(const name of pieces(region,height))requested.add(name)
   // Optional detail never blocks entry into the parent walking section.
   if(eye&&!overview)for(const [name,boxes] of bounds){
     if(name.startsWith('room-')||!walking.includes(name.slice(5)))continue
     const limit=name.startsWith('caps-')?(live.has(name)?11:8):(live.has(name)?24:compact?17:20)
     if(boxes.some(box=>box.distanceToPoint(eye)<limit||box.distanceToPoint(projected)<limit))requested.add(name)
   }
   for(const [n,g] of live)if(!requested.has(n)){
     scene.remove(g)
     live.delete(n)
     if(!overview&&!(n in fine))parked.set(n,g)
     else{release(g);unloaded++}
     renderer.shadowMap.needsUpdate=true
   }
   for(const n of requested)if(parked.has(n)){
     const group=parked.get(n)
     parked.delete(n)
     live.set(n,group)
     scene.add(group)
     renderer.shadowMap.needsUpdate=true
   }
   // One warm asset handles turnarounds without reprocessing the GLB.
   // Compact mode shares its three-section budget with the warm cache.
   const warmLimit=overview?0:compact?Math.max(0,3-walking.length):1
   while(parked.size>Math.min(1,warmLimit)){
     const [name,group]=parked.entries().next().value
     parked.delete(name)
     release(group)
     unloaded++
   }
   for(const [n,controller] of pending)if(!requested.has(n))controller.abort()
   // Give a missing walking surface a slot ahead of speculative detail.
   if(!overview&&pending.size>=2&&required.some(n=>!live.has(n)&&!pending.has(n))){
     const optional=[...pending.keys()].reverse().find(n=>!required.includes(n))
     if(optional)pending.get(optional).abort()
   }
   const needStructure=required.some(n=>!live.has(n))
   // At running speed the short forward well can be crossed before the
   // bridge finishes downloading. Load both upcoming sections first.
   // Inside the boundary guard the next region is already required.
   // Wait for the new lookahead before starting a large detail transfer.
   const crossing=regions.length>1
   const waitingAhead=upcoming.some(n=>!live.has(n)&&!retry.has(n))
   const prioritizeRoute=Math.abs(velocity)>3&&(crossing||waitingAhead)
   for(const name of requested){
     if(live.has(name)||pending.has(name)||performance.now()<retry.get(name)||pending.size>=2)continue
     if(needStructure&&!required.includes(name))continue
     if(prioritizeRoute&&!upcoming.includes(name)&&!required.includes(name))continue
     // Leave one slot free for a newly predicted walking section when
     // only optional geometry remains in the queue.
     if(name in fine&&[...pending.keys()].some(n=>n in fine))continue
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
 // Look-only frames keep the same distance thresholds. A new group still
 // needs its first visibility pass even when the camera remains stationary.
 const lastEye=new WeakMap()
 function closeDetail(position){
   doors?.sync(shell)
   for(const group of live.values()){
     doors?.sync(group)
     const previous=lastEye.get(group)
     if(previous?.equals(position))continue
     if(previous)previous.copy(position)
     else lastEye.set(group,new T.Vector3().copy(position))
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
