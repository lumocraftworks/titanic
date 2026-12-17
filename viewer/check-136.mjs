import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q} from './walk.js'

const bytes=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const panels=new Map()
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!/(Ammeter|Integrator|Voltmeter)136\./.test(name))return
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    v.y-=q.levels.EP
    assert(Math.abs(v.x)<2.24&&v.z>160.80&&v.z<160.975&&v.y>.849&&v.y<2.002,JSON.stringify(v))
    if(name.endsWith('.chalk')){
      if(!panels.has(name))panels.set(name,[])
      panels.get(name).push(v)
    }
  }
})
const near=(a,b)=>Math.abs(a-b)<.001
const get=name=>panels.get('after.'+name+'136.chalk')
function dial(name,x,z,r){
  const face=get(name).filter(v=>near(v.z,160.819)&&near(Math.hypot(v.x-x,v.y-z),r*.862))
  assert(face.length>=32,[name,x,z])
}
assert.equal(panels.size,3)
for(const hand of [-1,1]){
  for(const z of [1.593,1.866])dial('Voltmeter',hand*.145,z,.118)
  for(const station of [.56,1.72]){
    const x=hand*(station+.095)
    dial('Ammeter',x,1.692,.152)
    for(const dx of [-.0725,.0725])for(const y of [1.716,1.754])
      assert(get('Integrator').some(v=>near(v.x,x+hand*.305+dx)&&near(v.y,y)&&near(v.z,160.8195)))
  }
}
assert(clear(.42,-159.36,'EP'))
const p={level:'ER',x:2.91,y:-164.26}
move(p,0,4.16)
assert.equal(p.level,'EP')
for(const sign of [-1,1]){
  for(let i=0;i<123;i++)move(p,.05*sign,0)
  assert(near(p.x,sign===-1?-3.24:2.91))
  assert(near(p.y,-160.1))
}
move(p,0,-4.16)
assert.equal(p.level,'ER')
assert(near(p.y,-164.26))
console.log('Four ammeters, four integrators, four voltmeters, two 6.15 m gallery crossings and stair return')
