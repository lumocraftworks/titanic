import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,floor} from './walk.js'

const b=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!/(Lathe144|Wheel144)\./.test(name))return
  const s=name.includes('Lathe')?133.2:137.8
  const pos=o.geometry.attributes.position
  const points=[]
  for(let i=0;i<pos.count;i++){
    const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    v.y-=floor(12.94,-s,'i')
    assert(v.x>12.55&&v.x<13.33&&v.y>.88&&v.y<2.13&&v.z>131.6&&v.z<139.4,JSON.stringify(v))
    points.push(v)
  }
  parts.set(name,points)
})
const near=(a,b)=>Math.abs(a-b)<.001
for(const [part,s] of [['Lathe',133.2],['Wheel',137.8]]){
  const get=m=>parts.get('after.'+part+'144.'+m)
  function rim(m,h,offset,r,n=20){
    const pts=get(m).filter(v=>near(v.z,s+offset)&&near(Math.hypot(v.x-12.94,v.y-h),r))
    assert(pts.length>=n,[part,h,offset,r,pts.length])
  }
  for(const h of [1.332,1.94])rim('port',h,1.34,.113)
  for(const dx of [-.113,.113])for(const h of [1.332,1.94])
    assert(get('deck').some(v=>near(v.x,12.94+dx+.0045)&&near(v.y,h)))
  if(part==='Lathe'){
    rim('buff',1.332,.559,.158,32)
    rim('port',1.332,-1.255,.124)
  }else{
    rim('chalk',1.332,1.187,.194,32)
    rim('chalk',1.332,.345,.155,32)
  }
  assert(!clear(12.94,-s,'i'))
  assert(clear(12.1,-s,'i'))
}
assert(clear(12.10,-132.37,'i'))
const p={level:'i',x:12.1,y:-127.1}
for(const d of [-1,1]){
  for(let i=0;i<242;i++)move(p,0,d*.05)
  assert(near(p.y,d===-1?-139.2:-127.1))
}
console.log('Workshop lathe, two grinding wheels, four belt pulleys and 12.10 m aisle in both directions')
