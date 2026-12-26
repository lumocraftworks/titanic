// Study 395. Restore one mesh per original owner before stream culling,
// picking and mirror registration. Feedback face IDs are original offsets.
import {InterleavedBuffer,InterleavedBufferAttribute,Box3,BufferAttribute,BufferGeometry,Vector3} from 'three'

export function expandFixtures(scene){
 if(!scene.children.some(o=>o.userData.gate395||o.userData.owner395))return
 const groups=new Map(),owners=new Map()
 for(const o of scene.children){
   const {gate395,owner395,name}=o.userData
   if(gate395)owners.set(name,o)
   if(owner395){
     if(!groups.has(owner395))groups.set(owner395,[])
     groups.get(owner395).push(o)
   }
 }
 if(groups.size!==owners.size)throw Error('Incomplete fixture pack')
 for(const [name,parts] of groups){
   const base=owners.get(name)
   if(!base)throw Error('Missing fixture owner '+name)
   const {gate395,size395:[vertices,length]}=base.userData
   const whole=base.userData.whole395
   if(whole)parts.unshift(base)
   const attr=base.geometry.attributes,source=whole?base.geometry.index.array.subarray(0,0):base.geometry.index.array
   // Keep the original packed B or float C normal layout. The material
   // merger must see the same attributes on every adjacent fitting.
   const packed=attr.normal.isInterleavedBufferAttribute
   const positions=new Float32Array(vertices*3)
   const normals=packed?new Int16Array(vertices*4):new Float32Array(vertices*3)
   if(!whole){
     positions.set(attr.position.array)
     normals.set(attr.normal.array)
   }
   const normalOut=packed?new InterleavedBufferAttribute(new InterleavedBuffer(normals,4),3,0,true):new BufferAttribute(normals,3)
   const indices=new source.constructor(length)
   let write=0,read=0,offset=whole?0:attr.position.count
   const pt=new Vector3()
   for(const obj of parts.sort((a,b)=>a.userData.first395-b.userData.first395)){
     const dest=obj.userData.first395*3,skip=dest-write
     if(!Number.isInteger(dest)||skip<0||read+skip>source.length||obj.material!==base.material)
       throw Error('Invalid fixture span in '+name)
     indices.set(source.subarray(read,read+skip),write)
     read+=skip
     write=dest
     const {position,normal}=obj.geometry.attributes
     const ix=obj.geometry.index.array
     for(let j=0;j<ix.length;j++)indices[write++]=ix[j]+offset
     obj.updateMatrix()
     for(let i=0;i<position.count;i++){
       pt.fromBufferAttribute(position,i).applyMatrix4(obj.matrix).toArray(positions,(offset+i)*3)
       pt.fromBufferAttribute(normal,i).transformDirection(obj.matrix)
       normalOut.setXYZ(offset+i,pt.x,pt.y,pt.z)
     }
     offset+=position.count
     if(obj!==base)scene.remove(obj)
   }
   if(write+source.length-read!==length||offset!==vertices)throw Error('Incomplete fixture geometry in '+name)
   indices.set(source.subarray(read),write)
   const geo=base.geometry=new BufferGeometry()
   geo.setIndex(new BufferAttribute(indices,1))
   geo.setAttribute('position',new BufferAttribute(positions,3))
   geo.setAttribute('normal',normalOut)
   if(whole){
     base.position.set(0,0,0);base.quaternion.identity();base.updateMatrix()
     delete base.userData.first395;delete base.userData.whole395
   }
   geo.boundingBox=new Box3(new Vector3().fromArray(gate395),new Vector3().fromArray(gate395,3))
   delete base.userData.gate395
   delete base.userData.size395
 }
}
