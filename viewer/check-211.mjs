import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor} from './walk.js'

const bytes=readFileSync('dist/form/room-bridge-1.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
let rays=0,open=0,spindles=0
scene.traverse(o=>{
  if(!o.isMesh||!o.userData.name?.startsWith('room-bridge-1.Cabin.2.'))return
  o.material.side=DoubleSide
  o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
  o.raycast=acceleratedRaycast
  parts.set(o.userData.name,o)
})
const boards=['P','S'].map(side=>parts.get('room-bridge-1.Cabin.2.'+side+'.deck'))
console.log('Cabin frame batch triangles P/S',boards.map(m=>m.geometry.index.count/3))

for(const room of ['C-9','C-10']){
  const beds=nav.fit28.filter(([r,k])=>r===room&&k==='Bed')
  assert.equal(beds.length,2)
  const frame=boards[room==='C-9'?1:0]
  for(const [,,x,s,w,l,d,axis] of beds){
    assert(!axis&&w===.84&&l===1.97)
    const z=floor(x,-s,'C')
    for(const end of [-1,1]){
      const station=s+d*end*(l/2-.04)
      // Measure the transverse profile from each face in the bed's
      // local coordinates. The two ends share the same level frame.
      function section(v,h,radius,turned=false){
        for(const face of [-1,1]){
          const ray=new Raycaster(new Vector3(x+d*v,z+h,station+face*d*.05),new Vector3(0,0,-face*d),0,.1)
          rays++
          if(radius===0){
            open++
            assert.equal(ray.intersectObjects([...parts.values()],false).length,0,[room,x,end,face,v,h])
          }else{
            const dist=ray.intersectObject(frame,false)[0]?.distance
            const depth=turned&&face===-1?radius*Math.cos(Math.PI/5):radius
            assert(Math.abs(.05-dist-depth)<.0005,[room,x,end,face,v,h,dist,depth])
          }
        }
      }
      function spindle(v,base,top){
        spindles++
        // Compare the neck and swollen centre, clear of the two rails.
        for(const [f,r] of [[.28,.011+.005*3/7],[.48,.016],[.80,.0112]])
          section(v,base+(top-base)*f,r,true)
      }
      section(.12,.375,.027)
      if(end>0){
        for(let i=-2;i<=2;i++){
          const v=i*.074
          spindle(v,.747-.158*(v/.222)**2,.854)
        }
        for(let j=-5;j<=5;j+=2)section(j*.037,.795,0)
        section(0,.733,.024)
        section(.07,.870,.028)
        section(0,.939,.028)
        for(const side of [-1,1]){
          section(side*.31,.68,.024)
          section(side*.211,.782,.022)
          section(side*.289,.644,0)
          section(side*.278,.784,0)
          section(side*.235,.92,0)
        }
      }else{
        for(let i=0;i<10;i++)spindle((i-4.5)*.068,.403,.606)
        for(let j=-5;j<=5;j++)section(j*.068,.566,0)
        section(.012,.649,.028)
        for(const side of [-1,1]){
          section(side*.30,.617,.028)
          section(side*.30,.646,0)
        }
      }
    }
  }
}
assert.equal(spindles,60)
console.log(spindles,'balusters,',rays,'rays including',open,'clear interstices')
