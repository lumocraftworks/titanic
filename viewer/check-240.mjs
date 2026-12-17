// A Deck public room relationships and the fittings in the exported geometry.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,nav,q} from './walk.js'

const p=q.publicA,[,,,arch,fore]=p.forward
const {spaces}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const reviews=readFileSync('docs/spaces/reviews69.csv','utf8').split(/\r?\n/)
function room(id){
 const r=spaces.find(o=>o.id===id)
 assert.equal(r.deck,'A')
 assert.equal(reviews.filter(line=>line.startsWith('Atlas/'+id+'/Located,'+r.name+',Pass,')).length,1)
 return r
}
const recess=room('A041'),reading=room('A043'),lounge=room('A045'),smoke=room('A065')
assert.equal(recess.box[1],arch)
assert(recess.box[3]<0&&reading.box[0]===arch&&reading.box[1]===fore)
assert(lounge.box[0]===fore&&lounge.box[1]===p.bookcase)
assert(smoke.box[0]===p.ventEnd&&smoke.box[1]===p.hearth)
const port=room('A070'),starboard=room('A071')
assert(port.box[0]>p.hearth&&port.box[0]===starboard.box[0]&&port.box[3]<0&&starboard.box[2]>0)
assert(port.access.includes('X369')&&port.access.includes('X788'))
assert.deepEqual(starboard.access,['X789'])

const meshes=new Map()
for(const name of ['after','amidships','fine-after']){
 const b=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
let probes=0
function probe(name,x,s,dx,ds,z,len=.04){
 const mesh=meshes.get((s<128?'amidships.':'after.')+name)
 assert(mesh,name)
 const ray=new Raycaster(new Vector3(x+dx,floor(x,-s,'A')+z,s+ds),new Vector3(0,1,0),0,len)
 assert(ray.intersectObject(mesh,false).length,[name,x,s,dx,ds,z].join(' '))
 probes++
}
for(const k of [-1,1])probe('Salon.Arch.chalk',-6,arch,0,k*.13,2.697)
// Centre of the middle carved field on the forward starboard lounge wall.
probe('Salon.Panelling.deck',6.78,fore+.056,0,.063,q.levels.R-q.levels.A-.714)
for(const [x,s,side] of [[-2.48,fore-.14,-1],[1.08,fore+.14,1],[0,p.hearth,-1]])
 probe('Salon.Mantel.chalk',x,s,0,side*.393,1.302)
for(const [type,x,s] of nav.salon){
 if(type==='Column')probe('Salon.Column.'+(s===84.3?'chalk':'deck'),x,s,.104,0,3.01)
 if(type!=='Occasional'||s<p.afterHall[1]||x===0)continue
 probe('Salon.Card240.deck',x,s,.385,0,.67)
 probe('Salon.Card240.deck',x,s,.102,0,-.01,.06)
 const angles=x===-6.59?[0,Math.PI]:[1,3,5,7].map(i=>i*Math.PI/4)
 for(const t of angles)probe('Salon.Card240.buff',x,s,-.319*Math.sin(t)+.049,.319*Math.cos(t),.708)
}
for(const x of [-8.17,-4.35,4.35,8.17])for(const station of q.courtTables)
 for(const j of [-1,1])for(const t of [.46,.63])
   probe('Detail.Cane.deck',x,station+j*.762,0,j*(.22+.08*t),.402+t*.482)
assert.equal(probes,93)
console.log('Six A Deck location reviews and',probes,'exported fitting probes passed')
