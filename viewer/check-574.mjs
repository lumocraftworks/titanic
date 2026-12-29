// Verify all five forward banks on their respective firing floors.
import {nav,clear} from './walk.js'
import {assets} from './sections.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const meshes=[]
const bounds=new Box3(new Vector3(-12,-22,21),new Vector3(12,-13,115))
for(const part of assets){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function vertical(x,s,z,reach){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(0,Math.sign(reach),0),0,Math.abs(reach))
 return r.intersectObjects(meshes,false)
}
function screen(x,c,s) {
 const r=new Raycaster(new Vector3(x,-20.11,c),new Vector3(0,0,1),0,4)
 const hit=r.intersectObjects(meshes,false).find(h=>h.object.userData.name==='shell.BunkerEnd574.chalk')
 assert(hit&&Math.abs(hit.point.z-s)<.001,[x,c,s,hit?.point.z])
}
let heads=0,screens=0
assert.equal(nav.forward574.length,5)
for(const [n,c,b] of nav.forward574){
 const [num,a,end,mid,length]=nav.boilerBanks[6-n]
 assert.equal(n,num)
 assert(Math.abs(c-end)<1e-5&&Math.abs(b-c-(n===5?3.45:2.65))<1e-5)
 assert(mid-length/2>a+1.8&&mid+length/2<c-1.8)
 const [,lane,gate]=nav.plantGates[6-n]
 assert(Math.abs(gate-b-2.7432)<1e-5)
 for(const x of [-9,-7.5,-5.86,-4,-1,0,1.76,3.75,4,5.86,7.5,9]){
   const offsets={6:[7.78,.24,7.13,.19],5:[7.6,.075,7.6,.075],3:[7.07,.27,7.70,.19],2:[5.29,.42,7.89,.32]}
   const [u,v]=n===4?[0,0]:offsets[n].slice(x>0?2:0)
   const setback=n!==4&&Math.abs(x)>u-1&&Math.abs(x)<u+1.29?v+.605:-.035
   screen(x,c-.36,c+setback)
   // The longer No. 5 room also exposes an interior aisle here.
   assert.equal(clear(x,-(c+1.5),'ER'),(n===2&&x===1.76)||(n===5&&x===0),[n,x])
   screens++
 }
 const ash=nav.aux49.filter(([k,,s])=>k==='AshEjector'&&s>a&&s<b)
 assert.equal(ash.length,n===4?0:2)
 for(const [,x,station] of ash){
    const inset={6:[.24,.19],5:[.075,.075],3:[.27,.19],2:[.42,.32]}
    assert(Math.abs(station-c-inset[n][Number(x>0)])<1e-5)
 }
 for(const x of [-1.38,1.38]){
    for(const s of [c,b,gate])
      assert(nav.crossings80.some(([S,X])=>x===X&&Math.abs(s-S)<1e-5))
 }
 function visit(x,s){
   assert(clear(x,-s,'ER'),[n,x,s])
   for(const u of [-.21,0,.21])for(const v of [-.21,0,.21]){
     const floorHit=vertical(x+u,s+v,-21.31,-.08)
     assert(floorHit.some(o=>Math.abs(o.point.y+21.35)<.001),[n,x,s,u,v])
     const hits=vertical(x+u,s+v,-21.31,1.78)
     assert(!hits.length,[n,x,s,u,v,hits[0]?.object.userData.name])
     heads++
   }
 }
 for(let i=0;i<=180;i++)visit(-7.9+15.8*i/180,c-(n===6?1.12:1.17))
 for(let i=0;i<=75;i++)visit(lane,c-1.12+(b+.34-c+1.12)*i/75)
}
for(const [n,x,s,t] of nav.ladders51){
 const [,a,b]=nav.boilerBanks[6-n]
 assert(Math.min(s,t)>a&&Math.max(s,t)<b)
 assert(!vertical(x,s,-21.31,7.47).length)
 assert(vertical(x,t,-15.58,-.08).some(h=>Math.abs(h.point.y+15.62)<.001))
}
console.log('574 · forward bank screens, supported clearances, ladder pairs',screens,heads,nav.ladders51.length/2)

// The two coal rectangles serve the room on the forward side of each
// division. At J only the lower one gives way to the pump compartment.
if(!process.argv.includes('--geometry574')){
 const {spaces,links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
 const byId=new Map(spaces.map(o=>[o.id,o]))
 for(const [deck,first] of [['Hold',5],['Orlop',8]]){
   const row=i=>byId.get(deck+String(i).padStart(3,'0'))
   for(const [n,c,b] of nav.forward574){
     const i=first+2*(6-n),coal=row(i),room=row(i+1)
     assert.equal(room.box[1],c)
     assert.deepEqual(room.returnBox,[c,b,2.044,3.544])
     assert.deepEqual(coal.returnBox.slice(0,2),[c,b])
     assert.deepEqual(coal.aftBox.slice(0,3),[c,b,3.544])
     const pump={2:'Hold023',3:'Hold025',5:'Hold026',6:'Hold024'}[n]
     assert.equal(coal.returnBox[3],deck==='Hold'&&pump?byId.get(pump).box[2]:2.044)
     assert(Math.abs(row(i+2).box[0]-b)<1e-5)
   }
   assert(!row(first+10).returnBox)
 }
 const pocket=links.find(o=>o.id==='X329')
 assert.equal(pocket.kind,'proposed')
 assert.deepEqual(pocket.spaces,['G024','Orlop010'])
}
