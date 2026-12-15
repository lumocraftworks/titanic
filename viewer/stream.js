import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {sections} from './sections.js'

function release(group){
 const resources=new Set()
 group.traverse(o=>{
   if(!o.isMesh)return
   resources.add(o.geometry)
   for(const m of [o.material].flat()){
     resources.add(m)
     for(const t of Object.values(m))if(t?.isTexture)resources.add(t)
   }
 })
 for(const resource of resources)resource.dispose()
}
export async function stream(scene,renderer){
 const loader=new GLTFLoader(),live=new Map(),pending=new Map(),retry=new Map()
 let requested=new Set(),bytes=0,unloaded=0
 async function load(name,signal){
   const data=window.bundled?.[name]
   const buf=data?Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer:
     await fetch(name+'.glb',{signal}).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
   bytes+=buf.byteLength
   const model=(await loader.parseAsync(buf,'')).scene
   model.updateMatrixWorld(true)
   const groups=new Map(),group=new T.Group()
   group.name=name
   const close=[]
   group.userData.close=close
   model.traverse(obj=>{
     if(!obj.isMesh)return
     const geo=obj.geometry.clone().applyMatrix4(obj.matrixWorld)
     if((obj.userData.name||'').includes('.Rivets.')){
       geo.computeBoundingBox()
       const fasteners=new T.Mesh(geo,obj.material)
       fasteners.visible=false
       close.push(fasteners)
       group.add(fasteners)
       return
     }
     if(!groups.has(obj.material))groups.set(obj.material,[])
     groups.get(obj.material).push(geo)
   })
   for(const [mat,parts] of groups){
     mat.side=T.DoubleSide
     const obj=new T.Mesh(mergeGeometries(parts),mat)
     obj.castShadow=obj.receiveShadow=true
     group.add(obj)
   }
   return group
 }
 const shell=await load('shell')
 scene.add(shell)
 function update(s,overview,compact){
   const distance=name=>Math.max(0,sections[name][0]-s,s-sections[name][1])
   const radius=compact?17:28
   const ordered=Object.keys(sections).sort((a,b)=>distance(a)-distance(b))
   requested=new Set(overview?[]:ordered.filter(n=>distance(n)<=radius+(live.has(n)?8:0)).slice(0,3))
   for(const [n,g] of live)if(!requested.has(n)){
     scene.remove(g);release(g);live.delete(n);unloaded++
     renderer.shadowMap.needsUpdate=true
   }
   for(const [n,controller] of pending)if(!requested.has(n))controller.abort()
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
   return overview||ordered.filter(n=>distance(n)<2).every(n=>live.has(n))
 }
 function closeDetail(position){
   for(const group of live.values()){
     for(const mesh of group.userData.close){
       const distance=mesh.geometry.boundingBox.distanceToPoint(position)
       mesh.visible=distance<(mesh.visible?11:9)
     }
   }
 }
 return {update,closeDetail,live,pending,retry,get bytes(){return bytes},get unloaded(){return unloaded}}
}
