import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map(),layers=[]
const bounds=new Box3(new Vector3(-10,-1,17.9),new Vector3(10,2.5,25))
for(const zone of ['shell','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   const named=/^shell\.(chalk|deck|iron|ForwardLeaf\.|B\.Front\.|StairLight\.)|^bridge\.FixedJamb\.ForwardLeaf\./.test(name)
   const local=bounds.intersectsBox(new Box3().setFromObject(o))
   if(!named&&!local)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   if(named)parts.set(name,o)
   if(local)layers.push(o)
 })
}
function hit(group,x,s,h,dx,ds,dy,max=.45){
 const p=new Vector3(x,floor(x,-s,'B')+h,s)
 const ray=new Raycaster(p,new Vector3(dx,dy,ds),0,max)
 ray.firstHitOnly=true
 return ray.intersectObject(parts.get(group),false)[0]?.distance
}
const cabins=nav.forwardCabins.filter(([n])=>/^B-(?:[1-9]|10)$/.test(n))
let samples=0
const test=(d,t,label,tol=.005)=>{
 samples++
 assert(Number.isFinite(d)&&Math.abs(d-t)<tol,[label,d,t])
}
const front=[1.94,5.18,8.01]
const stairs=[20.42,22.43,24.46]
assert.equal(cabins.length,10)
function inspect([name,a,b,l,r]){
 const d=nav.leaves.find(door=>door.label===name)
 assert(d)
 for(let i=0;i<15;i++)for(let j=0;j<14;j++){
   const x=l+.12+(r-l-.24)*i/14,s=a+.12+(b-a-.24)*j/13
   test(hit('shell.deck',x,s,.12,0,0,-1),.12,name+' floor',.012)
   // The A Deck coaming at station 19 spans the cabin ceiling.
   // Probe its underside and the deckhead behind it independently.
   if(Math.abs(s-19)<.07){
     const beam=hit('shell.chalk',x,s,2.26,0,0,1)
     assert(beam>.22&&beam<.31,[name,s,beam])
   }
   test(hit('shell.chalk',x,s,2.54,0,0,1),.03,name+' ceiling',.012)
 }
 for(const side of [-1,1])for(const across of [true,false]){
   const line=across?(side<0?l:r):(side<0?a:b)
   const isFront=!across&&line===18.12
   const isStair=across&&Math.abs(line)===9.53
   const door=Math.abs((across?d.x:d.s)-line)<.001
   const centers=isFront?front:isStair?stairs:[]
   const dx=across?side:0,ds=across?0:side
   for(let i=0;i<=48;i++){
      const along=across?a+.12+(b-a-.24)*i/48:l+.12+(r-l-.24)*i/48
      const x=across?line:along,s=across?along:line
      const opening=door&&Math.abs(along-(across?d.s:d.x))<.42
      const light=centers.some(u=>Math.abs(Math.abs(along)-u)<.28)
      for(const h of [.04,.94,1.31,1.93,2.27,2.54]){
        if(opening&&h<2.065||light&&h>1.16&&h<2.11)continue
        for(const dir of [-1,1]){
          const thick=isFront||isStair?(dir===1?.084:0):.042
          const t=hit('shell.chalk',x-.114*dir*dx,s-.114*dir*ds,h,dx*dir,ds*dir,0,.25)
          test(t,.114-thick,[name,'wall',line,along,h,dir],.001)
        }
      }
   }
 }
}
for(const cabin of cabins)inspect(cabin)
console.log('Floor ceiling walls',samples)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
let returns=0
try{
 for(const [name] of cabins){
   const leaf=doors.leaves.find(d=>d.label===name)
   const {x,s,z,ux,us,w}=leaf
   // The fixed jamb, moving panel and head must close the same opening.
   for(const side of [-1,1])for(const u of [0,-.25,.25,-.403,.403]){
     const X=x+ux*u-us*side*.18,S=s+us*u+ux*side*.18
     for(const h of [.008,.24,1.37,1.96,2.035]){
       const material=h<.02?'bridge.FixedJamb.ForwardLeaf.iron':h>2||Math.abs(u)>w/2?
           'bridge.FixedJamb.ForwardLeaf.chalk':'shell.ForwardLeaf.deck'
       const d=hit(material,X,S,h+z-floor(X,-S,'B'),us*side,-ux*side,0,.36)
       assert(d!==undefined,[name,material,side,h,u])
     }
   }
   // Cross one leaf at a time with the remainder closed.
   for(const speed of [1,3,6]){
     const p={x:x-us*.40,y:-s-ux*.40,level:'B'}
     assert(clear(p.x,p.y,p.level),name)
     for(const side of [1,-1]){
       assert(!clear(x,-s,'B'))
       const eye={x:p.x,y:z+1.55,z:-p.y}
       const dir={x:us*side,z:-ux*side}
       assert.equal(doors.target(eye,dir,'B'),leaf,name)
       doors.set(leaf,true)
       doors.advance(1)
       const dt=.8/travelSpeed(speed),n=Math.ceil(dt*30)
       for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dir.x,-dir.z),dt/n,speed)
       assert(p.level==='B'&&Math.hypot(p.x-x-dir.x*.4,-p.y-s-dir.z*.4)<.001,name)
       doors.set(leaf,false)
       doors.advance(1)
       assert(clear(p.x,p.y,p.level),name)
     }
     returns++
   }
 }
}finally{useDoorCollision(null)}
console.log(returns,'two-way local B door trials')
let rays=0
for(const side of [-1,1]){
  function light(stair,x,s,w,h,sill){
    const label=stair?'shell.StairLight':'shell.B.Front'
    const dx=stair?side:0,ds=stair?0:-1
    const pane=parts.get(label+'.pane')
    assert(pane?.material.transparent&&pane.material.opacity<.2,label)
    assert(!clear(x,-s,'B'),label)
    for(const dir of [-1,1]){
      function ray(material,u,v){
        const X=x+ds*u-dx*dir*.19,S=s-dx*u-ds*dir*.19
        return hit(material,X,S,floor(x,-s,'B')+sill+v-floor(X,-S,'B'),dx*dir,ds*dir,0,.38)
      }
      for(const u of [-.34,0,.34])for(const v of [.15,.5,.85]){
        assert.equal(ray('shell.chalk',u*w,v*h),undefined,[label,x,s,u,v])
        assert.equal(ray(label+'.deck',u*w,v*h),undefined,[label,x,s,u,v])
        test(ray(label+'.pane',u*w,v*h),.19+dir*.021,label+' glass',.001)
        // Inspect every overlapping layer, including the old interior sash backing.
        const from=new Vector3(x+ds*u*w-dx*dir*.19,floor(x,-s,'B')+sill+v*h,s-dx*u*w-ds*dir*.19)
        const through=new Raycaster(from,new Vector3(dx*dir,0,ds*dir),0,.38)
        through.firstHitOnly=true
        assert.deepEqual(through.intersectObjects(layers,false).map(hit=>hit.object.userData.name),[label+'.pane'])
        rays++
      }
      for(const [u,v] of [[-w/2+.012,h/2],[w/2-.012,h/2],[0,.014],[0,h-.014]]){
        assert(ray(label+'.deck',u,v)!==undefined,[label,'reveal',x,s,u,v])
      }
    }
  }
  for(const x of front)light(false,side*x,18.12,.5,.90,1.19)
  for(const s of stairs)light(true,side*9.53,s,.54,.94,1.16)
}
assert.equal(rays,216)
console.log(rays,'two-sided rays through twelve fixed cabin lights and 96 reveal checks')
