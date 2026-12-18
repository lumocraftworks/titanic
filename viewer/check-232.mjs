// Sample the two Grand Staircases independently of the Python trim generator.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,grandCurve,sheer,views,shortcuts,clear} from './walk.js'

const [,,half,,r]=q.grand.forward, published=16*.3048
assert(2*(r+q.grandCurves.forward.flare+q.newelRadius)<published&&2*half>published)
const [,u,v,,,level]=views[shortcuts.indexOf('R10')]
assert(clear(u,v,level)&&level==='C')
let flowers=0,leaves=0,posts=0,joints=0
for(const [region,key] of [['bridge','forward'],['after','after']]){
 const bytes=readFileSync('dist/form/fine-'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 const [a,run,w,len,radius]=q.grand[key]
 for(const [index,[name,lo,hi,x,start,end,width,cross]] of nav.stairs.entries()){
   if(!name.startsWith('Grand')||Math.abs((cross?x:start)-a)>run+len+.01)continue
   const {flare}=grandCurve(key,lo)
   const prefix=region+'.Detail.Craft.Detail.Stair.'+String(index).padStart(2,'0')+'.'
   function mesh(mat){
     const m=scene.children.find(o=>o.userData.name===prefix+mat)
     assert(m,prefix+mat)
     m.material.side=DoubleSide
     return m
   }
   const wood=mesh('deck'),metal=mesh('buff')
   const rise=q.levels[hi]-q.levels[lo]
   const n=lo==='d'?q.grandCurves.reception.risers[0]:
     lo==='2'?q.grandCurves.reception.risers[1]:
     key==='forward'&&['C','B'].includes(lo)?q.grandCurves.intermediateRisers[0]:
     ['3','4'].includes(lo)?q.grandCurves.intermediateRisers[1]:Math.ceil(rise/q.maxRiser)
   assert(rise/n<=q.maxRiser)
   for(const side of cross?[Math.sign(start)]:[-1,1]){
     const pos=t=>{
       const X=cross?start+t*(end-start):side*(width/2+flare*(1-t)**1.55)
       const S=cross?x+width/2:end+(1-t)*(start-end)
       return new Vector3(X,q.levels[lo]+t*rise+sheer(S)-q.camber*(2*X/q.beam)**2,S)
     }
     for(const t of [0,1]){
       const origin=pos(t)
       origin.y+=1.30
       const hit=new Raycaster(origin,new Vector3(0,-1,0),0,.085).intersectObject(wood,false)[0]
       if(cross&&!t){assert(!hit,'Duplicate finial '+index);joints++}
       else{assert(hit&&Math.abs(hit.distance-.036)<.002,'Finial '+index);posts++}
     }
     for(let i=1;i<n;i+=2){
       const t=i/n,centre=pos(t),axis=pos(t+.001).sub(centre)
       axis.y=0
       axis.normalize()
       const normal=new Vector3(axis.z,0,-axis.x)
       function cast(x,y){
         const origin=centre.clone().addScaledVector(axis,x).addScaledVector(normal,-.05)
         origin.y+=y
         assert(new Raycaster(origin,normal,0,.10).intersectObject(metal,false).length,JSON.stringify({index,i,side,x,y}))
       }
       cast(.051,.56)
       flowers++
       if(i%4===1)for(const sign of [-1,1]){
         cast(sign*.054,.671)
         leaves++
       }
     }
   }
 }
}
assert.equal(posts,42)
assert.equal(joints,14)
assert.equal(flowers,110)
assert.equal(leaves,124)
console.log(posts,'finials,',joints,'shared joints,',flowers,'flowers and',leaves,'leaves on both Grand Staircases')
