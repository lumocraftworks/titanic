import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q} from './walk.js'

const bytes=readFileSync('dist/form/after-deck-engine.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!/(Feeder64|Protection140)\./.test(name))return
  const pos=o.geometry.attributes.position
  const points=[]
  for(let i=0;i<pos.count;i++){
    const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    v.y-=q.levels.EP
    if(name.includes('Protection140'))assert(Math.abs(v.x)<3.81&&v.z>158.894&&v.z<159.05&&v.y>.16&&v.y<1.65)
    points.push(v)
  }
  parts.set(name,points)
})
const near=(a,b)=>Math.abs(a-b)<.001
const get=(m,id='Protection140')=>parts.get('after.'+id+'.'+m)
const tubes=get('chalk')
const handles=get('deck')
const metal=get('buff')
for(let i=-12;i<=12;i++){
  const x=i*.305
  const dial=get('chalk','Feeder64').filter(v=>near(v.z,158.946)&&near(Math.hypot(v.x-x,v.y-1.51),.118))
  assert(dial.length>=24)
  for(const u of [x-.071,x+.071]){
    for(const y of [.994,1.174]){
      assert(tubes.filter(v=>near(v.y,y)&&near(Math.hypot(v.x-u,v.z-158.958),.028)).length>=10)
    }
    for(const y of [.974,1.026,1.142,1.194]){
      assert(metal.some(v=>near(v.y,y)&&near(Math.hypot(v.x-u,v.z-158.958),.035)))
    }
    assert(handles.filter(v=>near(Math.hypot(v.x-u,v.y-.683,v.z-159.027),.023)).length>=8)
  }
}
for(const z of [.22,.32]){
  for(const end of [-3.78,3.78])for(const y of [z-.024,z+.024])
    assert(metal.some(v=>near(v.x,end)&&near(v.y,y)&&near(v.z,158.974)))
  for(let i=-6;i<=6;i++)
    assert(get('port').some(v=>near(v.z,158.952)&&near(Math.hypot(v.x-i*.61,v.y-z),.041)))
}
assert(clear(-.56,-160.13,'EP'))
const p={x:2.91,y:-160.13,level:'EP'}
for(const d of [-1,1]){
  for(let i=0;i<123;i++)move(p,.05*d,0)
  assert(near(p.x,d===-1?-3.24:2.91))
  assert(near(p.y,-160.13))
}
console.log('25 feeder dials, 50 fitted fuse and cut-out pairs, two bars with 26 supports and two 6.15 m crossings')
