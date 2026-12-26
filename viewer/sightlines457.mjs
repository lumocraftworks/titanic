// Test the whole stepped forward crew spaces from the actual lining to the sea.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {clear,floor,p,nav,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const panes=csv('windows28'),ports=csv('ports237'),previous=csv('lining433')
export async function meshes(extra,aftLimit,inspect){
 const objects=[]
 for(const pack of ['shell','bow','fine-bow',...extra]){
  const b=readFileSync('dist/form/'+pack+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
  scene.updateMatrixWorld(true)
  scene.traverse(m=>{
    if(!m.isMesh)return
    const g=m.geometry
    g.computeBoundingBox()
    const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
    if(max.y< -14||min.y> -5||max.z< -26||min.z>aftLimit) return
    glaze219(m)
    m.material.side=DoubleSide
    g.boundsTree=new MeshBVH(g,{indirect:true})
    m.raycast=acceleratedRaycast
    objects.push(m)
  })
 }
 inspect?.(objects)
 return (a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(objects,false)
}
export const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(doors.blocks)
// Each row gives id, hand, station, diameter (mm), absolute eye x,
// vertical aim (mm), optional eye station offset and aft aim (mm).
export async function verifyWatch({study,archive=false,band,forwardFace,expected,assignment,marks,lowEyes=[],scan=false,includeRise=false,extra=[],wallFactor=1.24,seatedAims={},doorsAt,level=band.toLowerCase()}){
 const cast=await meshes(extra,Math.max(...marks.map(row=>row[2]))+.5)
 const nearby=doors.leaves.filter(d=>d.level===level&&(doorsAt?doorsAt(d):d.s< -9&&d.s> -12))
 assert.equal(nearby.length,expected[1]/marks.length)
 const table=['id,side,station_m,atlas,room,prior_state,diameter_mm,lining_x,glass_x,eye,eye_x,eye_station,aim_aft_mm,aim_up_mm']
 if(includeRise)table[0]+=',rise_mm'
 if(scan)table[0]+=',clear_min_mm,clear_max_mm,standing_samples,seated_samples'
 let seated=0,open=0,rays=0,edges=0,relieved=0
 for(const [id,k,s,D,u,up,ds=0,aft=0] of marks){
  const [deck,side,station,X,Z,,,d,mesh]=panes[id-1]
  const [,,,,,atlas,,,,review]=ports.find(row=>+row[0]===id)
  const forward=s< -16.27
  const [owner,room,face=forward?forwardFace:4.633,matched=forward,added=false,rise=0]=assignment(s,k,id)
  assert.deepEqual([deck,side,+station,+d,mesh,atlas,review],[band,k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',owner,'Recessed through port'],id)
  const old=previous.find(row=>+row[0]===id)
  if(old){
    assert.deepEqual([old[6],old[11]],[(k*(face+.074)).toFixed(3),matched?room:''],id)
    relieved++
  }else if(!added)assert(k*X-(face+.074)>2.25,id)
  const point=(x,t=0,v=0)=>new Vector3(x*k,+Z+v,s+t)
  const check=(a,b)=>{
    const hits=cast(a,b)
    assert(hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(name)])
    rays++
  }
  const r=.383*d
  for(let i=0;i<=36;i++){
    const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18)
    const at=(x,f=i===36?0:.73,lift=0)=>point(x,r*f*c,r*f*v+lift)
    const a=at(face-.04),b=at(k*X+.12)
    check(a,b);check(b,a)
    if(i===36)continue
    const rim=cast(at(face-.04,1.07,rise),at(face+.003,1.07,rise))
    assert(rim.some(h=>name(h).endsWith('.Port244.'+band+'.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'rim'])
    const wall=cast(at(face-.04,wallFactor,rise),at(face+.105,wallFactor,rise)).filter(h=>name(h)==='shell.chalk')
    for(const x of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-x)<.001),[id,i,x,'wall'])
    edges++
  }
  const low=lowEyes.includes(id),eyeX=k*u,t=s+ds
  if(low)seated++
  const eye=new Vector3(eyeX,floor(eyeX,-t,level)+(low?p.seated:p.standing),t)
  assert(clear(eyeX,-t,level),[id,'closed',eyeX,t])
  check(eye,point(k*X,aft/1000,up/1000).lerp(eye,-.04))
  if(id in seatedAims){
    const e=new Vector3(eyeX,floor(eyeX,-t,level)+p.seated,t)
    check(e,point(k*X,0,seatedAims[id]/1000).lerp(e,-.04))
  }
  // With the leaf swung open, there must still be room to stand or sit.
  for(const door of nearby){
    assert(doors.set(door,true));doors.advance(1)
    assert(clear(eyeX,-t,level),[id,'open',door.label,eyeX,t])
    assert(doors.set(door,false));doors.advance(1)
    open++
  }
  // A single clear ray can be a very narrow view. Measure the vertical
  // slice through the chosen aim at 1 mm spacing, retaining the actual rim.
  const slice=[]
  if(scan){
    const samples=height=>{
      const e=new Vector3(eyeX,floor(eyeX,-t,level)+height,t)
      const values=[]
      for(let mm=-100;mm<=100;mm++){
        const hits=cast(e,point(k*X,aft/1000,mm/1000).lerp(e,-.04))
        if(hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent))values.push(mm)
      }
      return values
    }
    const high=samples(p.standing),sitting=samples(p.seated),primary=low?sitting:high
    assert(primary.includes(up)&&primary.length>=5,id)
    slice.push(primary[0],primary.at(-1),high.length,sitting.length)
  }
  table.push([id,side,s.toFixed(2),atlas,room,old?matched?'433 matched':'433 unmatched':added?'new lining':'beyond survey',D,k*face,X,low?'seated':'standing',eyeX,t.toFixed(2),aft,up,...(includeRise?[rise*1000]:[]),...slice].join(','))
 }
 assert.deepEqual([seated,open,rays,edges,relieved],expected)
 const file='docs/spaces/sightlines'+study+'.csv',data=table.join('\n')+'\n'
 if(archive){
   const rows=readFileSync(file,'utf8').trimEnd().split('\n')
   assert.deepEqual(rows.filter((r,i)=>!i||marks.some(m=>m[0]===parseInt(r))),table)
 }else{
   if(process.argv.includes('--write'+study))writeFileSync(file,data)
   assert.equal(readFileSync(file,'utf8'),data)
 }
 console.log(marks.length,band,'lights,',rays-marks.length-Object.keys(seatedAims).length,'two-way rays,',edges,'rim and lining checks,',marks.length-seated,'standing and',seated+Object.keys(seatedAims).length,'seated views,',relieved,'old flags closed')
}
