// Retain the uncut observations from 481e0fe, then rescan every profile light.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'
import {clear,floor,p} from './walk.js'
const csv=file=>readFileSync(file,'utf8').trim().split('\n').slice(1).map(line=>line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/))
const path='docs/spaces/lining433.csv'
const baseline=csv(path).map(r=>r.slice(0,11)),rooms=csv('docs/spaces/rooms36.csv')
const panes=csv('docs/spaces/windows28.csv'),ports=csv('docs/spaces/ports237.csv')
const shell=[],local=[]
const chunks=readdirSync('dist/form').filter(f=>/^bridge-deck-.*\.glb$/.test(f)).map(f=>f.slice(0,-4))
for(const pack of [...assets,...chunks]){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
   const inRoom=max.x>=7&&max.y>=-10&&min.y<=-6&&max.z>=36&&min.z<=48
   const survey=pack==='shell'&&min.y<=-.8&&max.y>=-14&&(min.x<=-2||max.x>=2)
   if(!inRoom&&!survey)return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g)
   m.raycast=acceleratedRaycast
   if(inRoom)local.push(m)
   if(survey&&!m.material.transparent)shell.push(m)
 })
}
const cast=(a,b,set=local)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(set,false)
const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
const now=[]
for(const [id,deck,side,S,,atlas,,,,method] of ports){
 const [,,,X,Z,w,h]=panes[id-1],k=Math.sign(X),s=+S,x=+X,z=+Z
 const nearest=(u,v)=>cast(new Vector3(x-.01*k,z+v,s+u),new Vector3(x-2.25*k,z+v,s+u),shell).find(h=>name(h).startsWith('shell.'))
 const hit=nearest(0,0)
 if(!hit||hit.distance<.98)continue
 const wall=hit.point.x
 let count=0
 for(const u of [-.15,0,.15])for(const v of [-.15,0,.15]){
   const probe=nearest(u*w,v*h)
   if(probe&&name(probe)===name(hit)&&Math.abs(probe.point.x-wall)<.005)count++
 }
 now.push([id,deck,side,String(s),atlas,Math.abs(x-wall).toFixed(3),wall.toFixed(3),name(hit),Math.abs(hit.face.normal.x).toFixed(3),String(count),method])
}
const fitted=new Map([[448,133],[468,134],[476,134],[494,135],[511,135],[525,136]])
assert.equal(baseline.length,223)
assert.deepEqual(now,baseline.filter(([id])=>!fitted.has(+id)))
const output=['id,deck,side,station,atlas,depth,face,material,normal_x,same_face,method,matching_envelopes,study433']
const counts={E:0,F:0,G:0}
let rays=0
for(const row of baseline){
 const [id,deck,side,S,atlas,,wall,material,n,c]=row,k=Math.sign(wall),s=+S
 const matches=material==='shell.chalk'&&c==='9'&&+n===1?rooms.filter(r=>r[1]===deck&&+r[4]<=s&&+r[5]>=s&&Math.abs(+r[k>0?7:6]+.037*k-wall)<.005).map(r=>r[0]):[]
 if(matches.length)counts[deck]++
 const room=fitted.get(+id)
 output.push([...row,matches.join('|'),room?'opened':matches.length?'review lining':'inspect separately'].join(','))
 if(!room)continue
 assert.deepEqual([deck,side,atlas,+wall,...matches],['E','starboard','E043',12.387,'R36-'+room])
 const [,,station,X,Z,,,d,mesh]=panes[id-1]
 assert.equal(+station,s)
 const point=(x,u=0,v=0)=>new Vector3(x,+Z+v,s+u)
 const check=(a,b)=>{
   const hits=cast(a,b)
   assert(hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(name)])
   rays++
 }
 for(const [height,x,aim] of [[p.standing,9.45,0],[p.seated,7.95,.126]]){
   assert(clear(x,-s,'E'),[id,x])
   const eye=new Vector3(x,floor(x,-s,'E')+height,s)
   check(eye,point(+X,0,aim).lerp(eye,-.08))
 }
 for(let j=0;j<24;j++){
   const angle=j*Math.PI/12,r=+d*.383
   const off=(x,f)=>point(x,f*r*Math.cos(angle),f*r*Math.sin(angle))
   const a=off(12.273,.70),b=off(+X+.14,.70)
   check(a,b);check(b,a)
   assert(cast(off(12.273,1.07),off(12.315,1.07)).some(h=>name(h).endsWith('.Port244.E.buff')&&Math.abs(h.point.x-12.305)<.001),[id,j])
 }
}
assert.deepEqual(counts,{E:59,F:56,G:43})
const result=output.join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync(path,result)
else assert.equal(readFileSync(path,'utf8'),result)
console.log(now.length,'deep candidates remain, 152 with room planes.',rays,'clear rays and 144 retained lip samples across six E openings.')
