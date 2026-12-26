// Combined placement, count and access checks for Study 64.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Box3} from 'three'
import {nav,clear,q,floor,move} from './walk.js'

const groups=new Map()
for(const zone of ['after-deck-hold','after-deck-engine','amidships-deck-hold','bridge-deck-hold']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(o.isMesh&&o.userData.name?.includes('64.'))groups.set(o.userData.name,o)
 })
}
function points(name){
 const obj=groups.get(name)
 assert(obj,name)
 const v=obj.geometry.attributes.position
 return Array.from({length:v.count},(_,i)=>new Vector3().fromBufferAttribute(v,i).applyMatrix4(obj.matrixWorld))
}
const instrument=points('after.Feeder64.chalk')
assert.equal(new Set(instrument.map(p=>Math.round(p.x/.305))).size,25)
const handles=points('after.DynamoControl64.deck')
for(const base of [-1.72,-.56,.56,1.72])for(let i=-2;i<=2;i++)
 assert(handles.some(p=>Math.abs(p.x-base-i*.19)<.04))
assert.equal(new Set(points('after.GalleryStair64.port').map(p=>p.y.toFixed(3))).size,36)
const gallery=new Box3().setFromPoints(points('after.Feeder64.iron'))
const hold=nav.cargo37.find(([id])=>id===4)
assert(gallery.max.z<159&&gallery.min.x> -hold[4]&&gallery.max.x<hold[4])
assert(Math.abs(gallery.max.y-q.levels.EP-1.9)<.001)
const pos={x:2.91,y:-164.26,level:'ER'}
move(pos,0,4.16)
assert.equal(pos.level,'EP')
assert.equal(floor(pos.x,pos.y,pos.level),q.levels.EP)
move(pos,0,-4.16)
assert.equal(pos.level,'ER')
assert.equal(nav.cooling64.length,7)
const coils=points('after.Cooling64.port')
for(const [level,a,b,l,r] of nav.cooling64){
 const s=(a+b)/2
 const box=new Box3().setFromPoints(coils.filter(p=>p.z>a&&p.z<b&&p.x>l&&p.x<r))
 assert(box.max.y-box.min.y>1.29)
 assert(!clear((box.min.x+box.max.x)/2,-s,level))
 assert(clear((l+r)/2,-s,level))
}
for(const [n,,,mid,length,centres] of nav.boilerBanks){
 const region=mid<65?'bridge':'amidships'
 const feed=points(region+'.BoilerFeed64.buff')
 for(const x of centres)assert(feed.some(p=>Math.abs(p.x-x)<.15&&Math.abs(p.z-mid+length/2+.12)<.15),n)
}
for(const [,x,s] of nav.aux49.filter(([name])=>name==='MainFeed')){
 assert(points('amidships.FeedChest64.buff').some(p=>Math.abs(p.x-x-.50*Math.sign(x))<.15&&Math.abs(p.z-s)<.15))
}
assert(new Box3().setFromPoints(points('after.BrineHeader64.iron')).min.x< -9)
console.log('25 panels, 20 controls, transverse clearance, 18 steps, 7 cooling rooms, 29 boiler and 8 feed pump branches passed')
