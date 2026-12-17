import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'

const pumps=nav.aux49.filter(([name])=>name==='DualAir')
assert.equal(pumps.length,4)
const bytes=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const rows=pumps.map(()=>[])
const near=(a,b)=>Math.abs(a-b)<.0001
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!/(Beam168|DualAir)\./.test(name))return
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    const matches=pumps.filter(([,x,s,w,l])=>Math.abs(p.x-x)<w/2+.0001&&Math.abs(p.z-s)<l/2)
    if(name.includes('.DualAir.')){
      assert(p.y-q.levels.ER<1.36+1.65,'old duplicate steam end')
      continue
    }
    assert.equal(matches.length,1,JSON.stringify(p))
    const [,x,s,,,dims,rise]=matches[0]
    const h=p.y-q.levels.ER-rise
    // Inner contour from plant26 between the lower and widest shoulders.
    const aboveKeel=p.y-q.keel
    const edge=7.31-(aboveKeel<=6.15?1.86:1.86+.22*(aboveKeel-6.15)/2.1)
    if(h>1.06)assert(Math.abs(p.x)<edge-.01,'beam or steam end inside condenser')
    rows[pumps.indexOf(matches[0])].push([name.split('.').at(-1),(p.x-x)*Math.sign(x),s-p.z,h])
  }
})
for(const pts of rows){
  function wheel(m,u,v,h,r,n=20){
    assert(pts.filter(([part,x,y,z])=>m===part&&near(u,x)&&near(Math.hypot(y-v,z-h),r)).length>=n,[m,u,v,h,r])
  }
  for(const h of [2.58,3.284]){
    const ring=v=>pts.filter(([m,x,y,z])=>m==='iron'&&near(h,z)&&near(Math.hypot(x,y-v),.291))
    assert(ring(.568).length>=28)
    assert.equal(ring(-.568).length,0)
  }
  for(const y of [-.568,.568]){
    wheel('buff',.191,y,1.875,.074)
    wheel('port',-.509,y,.603,.214,24)
    for(const sign of [-1,1])wheel('port',sign*.171,y,1.875,.103)
  }
  wheel('buff',.277,0,1.875,.086)
  assert(pts.some(([,u,,h])=>near(u,-.56)&&near(h,-.12)))
}
assert(clear(3.89,-146.93,'ER'))
for(const sign of [-1,1]){
  const p={level:'ER',x:sign*4.08,y:-142.6}
  for(const d of [-1,1]){
    for(let i=0;i<298;i++)move(p,0,d*.05)
    assert(near(p.y,d===-1?-157.5:-142.6))
    assert(near(p.x,sign*4.08))
  }
}
console.log('Four single steam ends, eight links, eight inspection covers and 14.90 m along both turbine aisles each way')
