import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,clear,floor,views,shortcuts} from './walk.js'

const rooms=nav.lowerRooms.filter(row=>row[5]==='E Deck · After starboard cabin bay'||/ · Third-class (after cabin|forward berths|cabin)$/.test(row[5])||['f','g'].includes(row[0])&&row[5].endsWith(' · Forward third-class cabin'))
const [,startX,startY,,,level]=views[shortcuts.indexOf('BERTH59')]
assert(clear(startX,startY,level))
assert(nav.thirdWash59.some(([k,x,s])=>k===level&&x>startX&&Math.abs(startY+s)<.01))
const beds=[...nav.thirdBerths59,...nav.fit482]
assert.equal(rooms.length,62)
assert.equal(beds.length,106)
assert.equal(nav.thirdWash59.length,24)
const transverse=([k,x,s])=>[nav.transverse466,...nav.transverse501].some(([K,X,S])=>k===K&&x===X&&s===S)
assert.equal(nav.thirdWash59.filter(transverse).length,7)
for(const [k,a,b,l,r] of rooms){
 const inside=([K,x,s])=>K===k&&x>l&&x<r&&s>a&&s<b
 const stacks=beds.filter(inside)
 assert(k==='g'?[2,3].includes(stacks.length):[1,2].includes(stacks.length))
 const fixtures=[...stacks]
 for(const stand of nav.thirdWash59.filter(inside)){
   const [K,x,s]=stand
   fixtures.push(transverse(stand)?[K,x,s+.15*(nav.stands558.find(([,u,t])=>u===x&&t===s)?.[3]??1),.654,.50]:[K,x-Math.sign(x)*.15,s,.50,.654])
 }
 for(const [K,x,s,w,d] of fixtures){
   assert(x-w/2>l+.04&&x+w/2<r-.04&&s-d/2>a+.04&&s+d/2<b-.04)
   assert(!clear(x,-s,K))
   for(const [,u,v,W,D] of fixtures){
     if(u===x&&v===s)continue
     assert(Math.abs(x-u)>(W+w)/2||Math.abs(s-v)>(D+d)/2)
   }
 }
}
// Confirm both mattress tiers and each ceramic fitting in the streamed geometry.
const found=new Set()
for(const region of ['well','bridge','after','stern']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!/(Third(Berth|Wash)59|HatchBerth482)\.chalk/.test(o.userData.name))return
   const v=o.geometry.attributes.position
   const p=new Vector3()
   const wash=o.userData.name.includes('Wash')
   const list=wash?nav.thirdWash59:beds
   for(let i=0;i<v.count;i++){
     p.fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     const j=list.findIndex(row=>{
       const [k,x,s,w,d]=row,turn=wash&&transverse(row)
       return p.y>floor(x,-s,k)&&p.y<floor(x,-s,k)+1.81&&
         Math.abs(p.x-x)<(wash?(turn?.23:.42):w/2)&&Math.abs(p.z-s)<(wash?(turn?.42:.23):d/2)
     })
     assert(j>=0)
     const [k,x,s]=list[j]
     const h=p.y-floor(x,-s,k)
     if(wash&&h>1.1)found.add('tank'+j)
     if(!wash&&h>.38&&h<.51)found.add('lower'+j)
     if(!wash&&h>1.28&&h<1.41)found.add('upper'+j)
   }
 })
}
assert.equal(found.size,236)
console.log('62 rooms, 212 mattress tiers and 24 washstands checked in four regional exports')
