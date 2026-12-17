// Reproduce the two registration trials, then check the actual streamed joinery.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {nav,floor} from './walk.js'
const b=readFileSync('dist/form/room-bridge-1.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
scene.updateMatrixWorld(true)
const meshes=new Map()
scene.traverse(o=>{
  if(o.isMesh){o.material.side=DoubleSide;meshes.set(o.userData.name,o)}
})
let probes=0
for(const [room,outer,bath,f,t,i,o,span,beam] of [
  ['C-9','C-11','Starboard bath and WC 15',412,153,241,199,191,269],
  ['C-10','C-12','Port bath and WC 14',418,167,264,224,145,251]
]){
  const [,a,end]=nav.accommodation.find(r=>r[0]===room)
  const [,aft]=nav.accommodation.find(r=>r[0]===bath)
  const fit=nav.fit28.filter(r=>r[0]===room)
  const [,,x,s,,,d]=fit[0]
  const [,,cx,cs]=fit.find(r=>r[1]==='Seat')
  const [,,wx,ws,ww,wh]=fit.find(r=>r[1]==='Basin')
  assert.equal(aft,end) // Study 238 moved the branch behind the baths.
  const [,,,left,right]=nav.accommodation.find(r=>r[0]===outer)
  const [,,bx,bs,bw,len]=nav.fit28.find(r=>r[0]===outer&&r[1]==='Bed')
  assert(Math.abs(bx)<10)
  const afterBed=bs+len/2
  for(const at of [22.96,24,aft]){
    const wall=column=>a+(f-column)*(at-a)/(f-t)
    const slope=(wall(o)-wall(i))/((right-left)*span/beam)
    const offset=Math.abs(bx)-bw/2-Math.min(Math.abs(left),Math.abs(right))
    const clearance=(wall(i)+slope*offset-afterBed)/Math.hypot(1,slope)-.05
    console.log(room,'bath',at,'inner and outer slope',wall(i).toFixed(3),wall(o).toFixed(3),
      'inner end minus bed and half wall', (wall(i)-afterBed-.05).toFixed(3),
      'normal gap at bed corner',clearance.toFixed(3),
      'centreline approach behind washstand',(at-.05-ws-wh/2).toFixed(3))
    assert(wall(i)<wall(o))
    if(at>=aft)assert(wall(i)>afterBed+.05)
  }
  assert(Math.abs(x)<Math.abs(wx)-ww/2)
  function ray(material,pos,dir,near,far){
    const mesh=meshes.get('room-bridge-1.Cabin.2.'+(d>0?'S.':'P.')+material)
    const r=new Raycaster(new Vector3(...pos),new Vector3(...dir),0,.16)
    const distance=r.intersectObject(mesh,false)[0]?.distance??Infinity
    assert(distance>=near&&distance<=far,[room,material,pos,distance,near,far])
    probes++
  }
  const panel=(u,z,min,max)=>ray('chalk',[x-.38*d,floor(x,-s,'C')+z,s+u*d],[-d,0,0],min,max)
  for(let j=-2;j<=2;j++){
    for(const side of [-1,1])panel(.38*j+.157*side,2.16,.076,.082)
    panel(.38*j,2.16,Infinity,Infinity)
    panel(.38*j,2.30,.076,.082)
    panel(.38*j,2.38,.071,.075)
    panel(.38*j,2.42,.057,.061)
  }
  const seat=(u,z,min,max)=>ray('deck',[cx+u,floor(cx,-cs,'C')+z,cs+.12],[0,0,1],min,max)
  seat(0,.73,.056,.060)
  for(const side of [-1,1]){
    seat(side*.13,.73,Infinity,Infinity)
    seat(side*.087,.73,.055,.064)
    seat(side*.185,.73,.047,.053)
    seat(side*.12,.881,.047,.051)
  }
}
console.log(probes,'lining, cornice, chair and clear gap probes passed')
