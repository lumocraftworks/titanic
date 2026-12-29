import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,move,floor,walk,views,shortcuts} from './walk.js'
import {assets} from './sections.js'
import './browne.mjs'

const parts=new Map()
let shell
for(const name of assets){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 if(name==='shell')shell=scene
 for(const mesh of scene.children){
   if(!mesh.isMesh)continue
   parts.set(mesh.userData.name,[mesh,name])
   mesh.material.side=DoubleSide
 }
}
function part(id,file){
 const pair=parts.get(id)
 assert(pair,id)
 assert.equal(pair[1],file,id)
 return pair[0]
}
const banks=nav.stairs.filter(([,level])=>['E','N'].includes(level))
assert.equal(banks.length,10)
assert.equal(banks.filter(([,level,x,c,u])=>level==='E'&&u<0&&c<0).length,0)
let probes=0
for(const [,lo,hi,x,u,v,w] of banks){
 assert.equal(w,1.2192)
 for(const [level,s] of [[lo,u+Math.sign(u-v)*.68],[hi,v+Math.sign(v-u)*.68]]){
   for(const offset of [-.34,0,.34]){
     const X=x+offset,h=floor(X,-s,level)
     const hit=new Raycaster(new Vector3(X,h+.23,s),new Vector3(0,-1,0),0,.38).intersectObject(shell)[0]
     assert(hit&&Math.abs(hit.point.y-h)<.008,JSON.stringify({level,X,s,h,actual:hit?.point.y}))
     probes++
   }
 }
}
for(const [key,goal] of [[';','E'],["'",'N'],['~','E'],['B1','B'],['B2','B']]){
 const [,x,y,yaw,,level]=views[shortcuts.indexOf(key)]
 for(const speed of [1,3,6]){
   const pos={x,y,level}
   for(let i=0;i<185;i++)walk(pos,1,0,yaw,.1,speed)
   assert.equal(pos.level,goal,key)
   if(goal==='B')assert(-pos.y>79&&-pos.y<79.84)
   else assert(clear(pos.x,pos.y,pos.level))
   move(pos,0,goal==='E'&&key==='~'?5:-5)
   assert.equal(pos.level,goal)
 }
}
// The fifth gangway leaf is confined to starboard. Port retains glass.
const glass=part('shell.Utley.glass','shell')
const door=part('shell.BoardingDoor.deck','shell')
const y=floor(12,-77.65,'B')+1.5
for(const side of [-1,1]){
 const hit=new Raycaster(new Vector3(12*side,y,77.65),new Vector3(side,0,0),0,2).intersectObjects([glass,door])[0]
 assert.equal(hit?.object,side>0?door:glass,'service door handedness')
}
for(let i=1;i<=4;i++){
 const area=i<3?'well':'stern'
 const assembly=part('shell.Winch.'+i+'.chalk','shell')
 const brake=part(area+'.Detail.Brake.'+i+'.iron','fine-'+area)
 assert(new Box3().setFromObject(assembly).intersectsBox(new Box3().setFromObject(brake)))
}
// These boat-deck supports belong in the upper half of each split pack.
for(const area of ['bridge','after'])part(area+'.Detail.WelinBed.iron','fine-'+area+'-high')
for(const area of ['well','stern'])part(area+'.Detail.DrainFrame.port','fine-'+area)
part('bow.Detail.SteamBranch.iron','fine-bow')
console.log('Passed',probes,'D/E mesh heights, five starts at three speeds, private door handedness, winches and regional fittings')
