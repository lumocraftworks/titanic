// Separate research page. Only fetch the study when readers open that page.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {gunzipSync} from 'three/addons/libs/fflate.module.js'
import {Group} from 'three'

export const groups=['layout','port','starboard']
export async function load323(read){
 const result=new Group()
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 const pieces=await Promise.all(groups.map(async name=>{
   const bytes=new Uint8Array(await read(name+'.glb.gz'))
   const raw=bytes[0]===31&&bytes[1]===139?gunzipSync(bytes):bytes
   return loader.parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 }))
 for(const {scene} of pieces)result.add(...scene.children.slice())
 result.updateMatrixWorld(true)
 return result
}
