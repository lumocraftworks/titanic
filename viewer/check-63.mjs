// Sprint 63. Sample each swing against fittings and confirm both tiers in the export.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,clear,floor} from './walk.js'
import {doorSystem} from './doors.js'
const sys=doorSystem(nav.leaves)
const candidates=nav.lowerRooms.filter(([level,a,,,,label])=>(level==='E'&&a>=86.98&&label==='E Deck · Second class')||/ · (Second-class room|After third-class room|Third-class (permanent room|room by court|cabin (forward of|beside) turbine store))$/.test(label))
assert.equal(candidates.length,134)
assert.deepEqual(nav.cabins63,candidates)
assert(clear(8.965,-143.14,'l'))
const seen=new Set()
const bad=[]
for(const d of sys.leaves.filter(d=>d.family==='LowerLeaf')){
 const c=nav.cabins63.find(([k,a,b,l,r,label])=>label===d.label&&d.level===k&&d.x>l-.001&&d.x<r+.001&&d.s>a-.001&&d.s<b+.001)
 if(!c)continue
 seen.add(c)
 const [k,a,b,l,r,label]=c
 const fixtures=nav.fittings63.filter(([K,x,s])=>k==K&&x>l&&x<r&&s>a&&s<b)
 const bunks=fixtures.filter(f=>f[5]==='bunk')
 assert([1,2].includes(bunks.length))
 for(const [index,[,x,s,w,h,t]] of fixtures.entries()){
  assert(!clear(x,-s,k))
  assert(x-w/2>l+.038&&x+w/2<r-.038&&s-h/2>a+.038&&s+h/2<b-.038)
  for(const [,X,S,W,H] of fixtures.slice(index+1))
    assert(Math.abs(x-X)>(w+W)/2||Math.abs(s-S)>(h+H)/2,c.join(' '))
  let min=Infinity
  for(let i=0;i<=24;i++)for(let j=0;j<=40;j++){
   const angle=i/24*Math.PI/2*d.turn
   const X=d.hx+d.w*j/40*(d.ux*Math.cos(angle)+d.us*Math.sin(angle)),S=d.hs+d.w*j/40*(d.us*Math.cos(angle)-d.ux*Math.sin(angle))
   const gap=Math.max(Math.abs(X-x)-w/2,Math.abs(S-s)-h/2)
   min=Math.min(min,gap)
  }
  if(min<.04)bad.push([k,a,l,t,min])
 }
}
assert.equal(seen.size,134)
assert.deepEqual(bad,[])
const found=new Set(),fittings=nav.fittings63
for(const region of ['well','bridge','amidships','after','stern']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh)return
  const group=o.userData.name
  const type=group.endsWith('.CabinBunk63.chalk')?'bunk':group.endsWith('.BasinMirrorWash63.chalk')?'wash':group.endsWith('.CabinLocker63.deck')?'locker':null
  if(!type)return
  const p=new Vector3(),v=o.geometry.attributes.position
  const list=fittings.filter(f=>f[5]===type)
  for(let i=0;i<v.count;i++){
   p.fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
   const f=list.find(([k,x,s,w,h])=>Math.abs(p.x-x)<=w/2+.002&&Math.abs(p.z-s)<=h/2+.002&&Math.abs(p.y-floor(x,-s,k)-.9)<1)
   assert(f,group+' '+p.toArray())
   const z=p.y-floor(f[1],-f[2],f[0])
   if(type==='bunk'&&z<.57)found.add(fittings.indexOf(f)+'lower')
   if(z>1.25)found.add(fittings.indexOf(f))
  }
 })
}
assert.equal(found.size,601)
console.log('134 rooms, 134 door sweeps, 468 berth tiers, 116 washstands and seventeen lockers passed')
