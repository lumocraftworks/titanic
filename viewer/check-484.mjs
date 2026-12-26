// Room beside the single flight. Preserve the stair axis and independently
// compare the ironwork and the full stepped shell envelope to the new lining.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,views,shortcuts} from './walk.js'
import {room,verifyCabins} from './central472.mjs'

const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b])
const [,x,y,,,level]=views[shortcuts.indexOf('GCAB484')]
near(x,6.95);near(-y,-.425);assert(level==='g'&&clear(x,y,level))
assert.deepEqual(room('G100').box,[-2.88,-.78,5.91,7.49])
assert.deepEqual(room('G100').returnBox,[-4.98,-2.88,5.91,7.11])
assert.deepEqual(room('G076').thirdBox,[-.78,-.07,5.99,7.49])
assert.deepEqual(room('G078').aftBox,[-4.98,-.78,3.29,5.91])
assert.deepEqual(nav.stairs.find(([name,k])=>name==='Third class'&&k==='g'),
  ['Third class','g','f',5.1829,-4.67,-2.18,1.2192])
assert.deepEqual(nav.fit484,[['g',6.257,-3.93,.59,1.95],['g',6.257,-1.83,.59,1.95]])
verifyCabins({
 title:'G Deck · Third-class cabin beside stair',
 numbers:['G100'],roomStart:355,linkStart:1840,
 outline:key=>[room(key).returnBox[0],room(key).box[1],...room(key).returnBox.slice(2)],
 access:()=>({station:-.78,aisle:'G076',path:[
   [4.23,-1.41],[4.23,-.425],[6.95,-.425],[6.95,-.78],[6.95,-2.23]
 ]}),
 extra:[[[6.95,-2.23],[6.81,-2.23],[6.81,-4.53]],
        [[3.91,-5.53],[5.1829,-5.53],[5.1829,-5.46],[6.34,-5.46],[6.34,-5.99]]],
 lanes(sight,off){
   sight(4.23+off,-1.41,4.23+off,-.425)
   sight(4.23,-.425+off,6.95,-.425+off)
   sight(6.95,-2.23+off,6.81,-2.23+off)
   sight(6.81+off,-2.23,6.81+off,-4.53)
 }
})

const loft=[],parts={}
for(const pack of ['shell','bow','fine-bow']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(o.parent?.userData.name==='Hull | station loft')loft.push(o)
   else if(name==='bow.SillSeat119.iron'||name==='bow.FixedJamb.LowerLeaf.iron')parts[name]=o
   else if(/^(shell\.(iron|deck|chalk)$|bow\.Stair(Berth|Edge)484\.)/.test(name))parts[name]=o
   else return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
 })
}
function cast(list,x,s,y,dx,dy,max){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,0),0,max)
 ray.firstHitOnly=true
 return ray.intersectObjects(list,false)[0]
}
const H=(x,s)=>floor(x,-s,'g')
// The rigid sill spans the falling deck. Probe the exported support
// from below and the floor from above, including both outboard corners.
const leaf=nav.leaves.find(o=>o.label==='G Deck · Third-class cabin beside stair')
let maximumDrop=0
for(const u of [6.54,6.95,7.36])for(const s of [-.79,-.705,-.62]){
  const below=name=>cast([parts[name]],u,s,leaf.z-.10,0,1,.20)?.distance
  const seat=below('bow.SillSeat119.iron')
  const sill=below('bow.FixedJamb.LowerLeaf.iron')
  const deck=cast([parts['shell.deck']],u,s,leaf.z+.10,0,-1,.20)?.distance
  near(seat,.076)
  near(sill,.10)
  assert(deck+seat<.2)
  maximumDrop=Math.max(maximumDrop,sill+deck-.20)
}
assert(maximumDrop>.007&&maximumDrop<.011)
let min=Infinity,maxRail=0,maxTread=0
for(const [a,b,r] of [[-4.98,-2.88,7.11],[-2.88,-.78,7.49]]){
 for(let i=0;i<=80;i++){
   const s=a-.037+(b-a+.074)*i/80,edge=r+.051
   for(const h of [-.085,.01,.5,1,1.5,2.20,2.25]){
     const hit=cast(loft,0,s,H(edge,s)+h,1,0,16)
     if(h<=.01)assert(hit)
     if(hit)min=Math.min(min,hit.distance-edge)
   }
 }
}
assert(min>.20&&Number.isFinite(min))
for(let i=0;i<=80;i++){
 const s=-4.67+i*2.49/80
 for(let h=.05;h<=2.17;h+=.02){
   for(const name of ['shell.iron','shell.deck']){
     const hit=cast([parts[name]],5.85,s,H(5.85,s)+h,-1,0,1.3)
     if(!hit)continue
     if(name==='shell.iron')maxRail=Math.max(maxRail,hit.point.x)
     else maxTread=Math.max(maxTread,hit.point.x)
   }
 }
}
near(maxTread,5.7925)
assert(maxRail>=maxTread&&maxRail<5.83)
for(const [,u,s] of nav.fit484){
 const head=s< -2.88?-1:1
 for(const base of [.33,1.23]){
   const hit=(name,dx,ds)=>cast([parts['bow.Stair'+name]],u+dx,s+ds,H(u,s)+base+.35,0,-1,.36)?.distance
   near(hit('Berth484.chalk',0,head*.715),.075)
   near(hit('Berth484.chalk',0,-head*.715),.172)
   near(hit('Edge484.deck',.271,0),.112)
   near(hit('Berth484.buff',.285,head*.55),.070)
 }
}
console.log('484 · G Deck stair room, four tiers',{maximumDrop,min,maxTread,maxRail,railToTrim:5.859-maxRail})
