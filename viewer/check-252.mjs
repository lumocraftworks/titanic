// C-28/29 aisle and alternative storage trial. Test the exported room meshes.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {nav,floor,clear} from './walk.js'

const bytes=readFileSync('dist/form/room-bridge-2.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const meshes=new Map()
scene.traverse(o=>{
 if(o.isMesh){
   o.material.side=DoubleSide
   meshes.set(o.userData.name.slice('room-bridge-2.'.length),o)
 }
})
let count=0
for(let n=28;n<=33;n++){
 const room='C-'+n
 const fit=nav.fit28.filter(r=>r[0]===room)
 assert.deepEqual(fit.map(r=>r[1]),['Bed','Bed','Basin'])
 assert(nav.upper29.includes(room))
 const [first,second,basin]=fit
 const gap=Math.abs(first[2]-second[2])-(first[4]+second[4])/2
 if(n<=29){
   assert(Math.abs(gap-1.05)<.001)
   // Study 248 chair and press leave under 0.6 m even flush to one lower.
   for(const w of [.49,.51])assert(gap-w<.60)
 }
 const [,X,S]=nav.cabinStarts.find(r=>r[0]===room)
 for(let i=0;i<=20;i++)assert(clear(X,-S+i*.03*Math.sign(S-basin[3]),'C'),[room,i])
 for(const row of fit){
   const [,,x,s,w,h,d,axis]=row
   const L=(axis?w:h)/2,D=(axis?h:w)/2
   const origin=new Vector3(x,floor(x,-s,'C'),s)
   const local=(u,v,z)=>new Vector3(d*(axis?u:v),z,d*(axis?-v:u))
   const cabin='Cabin.'+Math.floor(s/8)+'.'+(x>0?'S':'P')
   function probe(key,u,v,z,depth,end=false){
     const mesh=meshes.get(key)
     assert(mesh,key)
     const ray=new Raycaster(origin.clone().add(local(u,v,z)),end?local(-1,0,0):local(0,-1,0),0,.14)
     const hit=ray.intersectObject(mesh,false)[0]
     assert(depth===null?!hit:hit&&Math.abs(hit.distance-depth)<.003,[room,key,u,v,z,depth,hit?.distance])
     count++
   }
   if(row===basin){
     const c=L-.073
     probe('Guard252.buff',c,.105,1.447,.022)
     probe('Guard252.buff',c,.105,1.486,.022)
     probe('Guard252.buff',c,.105,1.505,null)
     probe('Guard252.buff',c,.105,1.465,.0225)
     probe('Guard252.buff',c+.017,.105,1.465,null)
     if(n>29){
       probe('Joinery252.deck',(L-.091)/2,D,.704,.0165)
       probe(cabin+'.chalk',.10,-.11,1.025,.095)
     }
   }else if(row===second&&n<=29){
     const y=-D-.05+.271
     for(const k of [-1,1]){
       probe('Rack252.deck',k*.65,y+.06,1.77,.0465)
       probe('Rack252.buff',k*.054,y+.06,1.727,.057)
       probe('Rack252.buff',k*.081,y+.06,1.727,null)
     }
     probe('Rack252.deck',.20,y+.06,1.685,.045)
   }else if(n>29){
     assert.equal(w,.75)
     for(const j of [-1,1]){
       probe(cabin+'.deck',-.875,j*.034*.335/.38,.566,.057,true)
       probe(cabin+'.deck',-.875,j*.068*.335/.38,.566,null,true)
       probe(cabin+'.deck',-.875,j*.335,.38,.038,true)
       probe(cabin+'.deck',-.875,j*.38,.38,null,true)
     }
     probe('Joinery252.chalk',0,D,.1,.034)
     if(row===first){
       probe(cabin+'.buff',.805,-D+.2,1.119,.076)
       probe(cabin+'.chalk',.157,-D+.04,2.16,.078)
     }
   }
 }
}
const furniture=[...meshes.values()].filter(m=>/\.(Cabin\.|Joinery252\.|Basin248\.|Rack252\.|Guard252\.)/.test(m.userData.name))
let open=0
for(const row of readFileSync('docs/spaces/windows28.csv','utf8').split('\n')){
 const [deck,,s,x,z,w,h,,group]=row.split(',')
 if(deck!=='C'||group!=='shell.CabinReveal.pane'||+s<41.8||+s>47.35)continue
 for(const a of [-.25,0,.25])for(const b of [-.25,0,.25]){
   const ray=new Raycaster(new Vector3(+x,+z+a*h,+s+b*w),new Vector3(-Math.sign(x),0,0),0,1.6)
   assert(!ray.intersectObjects(furniture,false).length,[s,x,a,b])
   open++
 }
}
assert.equal(open,54)
console.log(count,'fitting probes, 126 aisle positions and',open,'C Deck window samples passed')
