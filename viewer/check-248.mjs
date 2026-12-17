// Measure the shipped fitting profiles along local axes, independent of the
// Blender transforms. The two narrow lowers are on opposite sides of the ship.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {nav,floor} from './walk.js'

const meshes=new Map()
for(const i of [1,2]){
 const file=readFileSync('dist/form/room-bridge-'+i+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
const counts={beds:0,presses:0,chairs:0,narrow:0,basins:0,uppers:0}
let checks=0
for(const row of nav.fit28){
 const [room,kind,x,s,w,h,d,axis]=row
 if(!/^C-(9|1[0124-9]|2[0-9])$/.test(room))continue
 const next=room.startsWith('C-2')
 const L=(axis?w:h)/2,D=(axis?h:w)/2
 const local=(u,v,z)=>new Vector3(d*(axis?u:v),z,d*(axis?-v:u))
 const origin=new Vector3(x,floor(x,-s,'C'),s)
 const cabin='Cabin.'+Math.floor(s/8)+'.'+(x>0?'S':'P')
 function probe(group,material,u,v,z,depth,along=false){
   const key='room-bridge-'+Math.floor(s/16)+'.'+group+'.'+material
   const mesh=meshes.get(key)
   assert(mesh,key)
   const ray=new Raycaster(origin.clone().add(local(u,v,z)),along?local(-1,0,0):local(0,-1,0),0,.14)
   const hit=ray.intersectObject(mesh,false)[0]
   assert(depth===null?!hit:hit&&Math.abs(hit.distance-depth)<.003,[room,kind,key,u,v,z,depth,hit?.distance])
   checks++
 }
 if(kind==='Basin'){
   counts.basins++
   for(const j of [-1,1]){
     for(const z of [.253,.661]){
       probe('Basin248','iron',j*(L-.092),D,z,.0185)
       probe('Basin248','buff',j*(L-.092),D,z+.015,.019)
     }
     probe('Basin248','buff',j*(L-.063),.10,.895,.049)
     probe('Basin248','chalk',j*.12,-.1,1.098,.060)
     if(next)probe('Joinery248','deck',j*(L-.091)/2,D,.704,.0165)
   }
 }
 if(kind==='Bed'&&D<.4){
   assert(['C-16','C-17'].includes(room))
   counts.narrow++
   for(const j of [-1,1]){
     probe(cabin,'deck',-.875,j*.28,.38,.043,true)
     probe(cabin,'deck',-.875,j*.36,.38,null,true)
   }
 }
 if(!next)continue
 if(kind==='Bed'){
   counts.beds++
   assert.equal(2*L,1.97)
   probe('Joinery248','chalk',0,D,.1,.034)
   probe('Joinery248','chalk',.036,D,.1,.057)
   for(const j of [-1,1]){
     probe(cabin,'deck',-.875,j*.034,.566,.057,true)
     probe(cabin,'deck',-.875,j*.068,.566,null,true)
   }
   if(nav.fit28.find(r=>r[0]===room&&r[1]==='Bed')===row){
     counts.uppers++
     assert(nav.upper29.includes(room))
     probe(cabin,'chalk',.157,-.38,2.16,.078)
     probe(cabin,'buff',.805,-.22,1.119,.076)
   }
 }else if(kind==='Press'){
   counts.presses++
   probe('Joinery248','buff',0,.04,1.675,.081)
   probe('Joinery248','buff',0,.04,1.59,null)
   probe('Joinery248','deck',0,D,2.028,.006)
 }else if(kind==='Seat'){
   counts.chairs++
   probe(cabin,'deck',0,-.12,.71,.0575)
   probe(cabin,'deck',.143,-.12,.71,null)
 }
}
assert.deepEqual(counts,{beds:20,presses:8,chairs:8,narrow:2,basins:20,uppers:10})
console.log(checks,'three-berth cabinet, bed end and fitting probes')
// Sample the inboard side of the 12 hull lights along this run. The shell
// tests stop at the lining. Check a further 1.6 m against streamed fittings.
const furniture=[...meshes.values()].filter(m=>/\.(Cabin\.|Joinery248\.|Basin248\.)/.test(m.userData.name))
let clear=0
for(const row of readFileSync('docs/spaces/windows28.csv','utf8').split('\n')){
 const [deck,,s,x,z,w,h,,group]=row.split(',')
 if(deck!=='C'||group!=='shell.CabinReveal.pane'||+s<31.75||+s>40.9)continue
 for(const a of [-.25,0,.25])for(const b of [-.25,0,.25]){
   const ray=new Raycaster(new Vector3(+x,+z+a*h,+s+b*w),new Vector3(-Math.sign(x),0,0),0,1.6)
   const hit=ray.intersectObjects(furniture,false)[0]
   assert(!hit,[row,a,b,hit?.object.userData.name,hit?.distance])
   clear++
 }
}
assert.equal(clear,108)
console.log(clear,'C Deck light sightlines clear of streamed furniture')
