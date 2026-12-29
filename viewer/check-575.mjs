// The projected shaft is a clearance study. Keep the two approaches separate.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,ladder as ladderAt,escapeAt} from './walk.js'
import {assets} from './sections.js'
const meshes=[]
const bounds=new Box3(new Vector3(-4,-22,193),new Vector3(-1,-6,195))
for(const part of assets){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,s,y,dx,ds,dz,r)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,dz,ds),0,r).intersectObjects(meshes,false)
const nam=r=>r.object.userData.name||r.object.name

const x=-2.23,s=193.58,sideLo=s-.28,sideHi=s+.28
const at=(u,t,k)=>floor(u,-t,k)
const Z=at(x,s,'E'),H=Z+21.35
assert(Math.abs(H-11.60066)<.0001)
const boxes=meshes.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const affected=B=>boxes.filter(([box,tree,inv])=>box.intersectsBox(B)&&tree.intersectsBox(B,inv)).map(r=>r[3])
const bx=(l,r,a,b,lo,hi)=>new Box3(new Vector3(l,lo,a),new Vector3(r,hi,b))
// For each proposed subtraction remove only intersections within that exact box and that specific family.
const voids=[
 [bx(-2.58,-1.88,193.27,193.97,-18.631,-18.529),['shell.MachineryRoom.chalk']],
 [bx(-2.58,-1.88,193.27,193.97,-18.451,-15.829),['shell.Hold5.deck','shell.Hold5.chalk','stern.Cold208.deck','stern.Cold208.chalk']],
 [bx(-2.58,-1.88,193.27,193.97,-14.88,-9.954),['shell.Returns557.deck','shell.Returns557.chalk']],
 [bx(-2.67,-2.45,sideLo,sideHi,Z-.016,Z+2.10),['shell.chalk','shell.iron','shell.deck']]
]
const hits={}
function test(b,label){
 const ap=affected(b)
 for(const name of ap){
   const v=voids.find(([cut,names])=>names.includes(name)&&cut.intersectsBox(b))?.[0]
   if(!v)throw Error(JSON.stringify([label,b,ap]))
   for(const k of ['x','y','z'])for(const key of ['min','max']){
     const side=b.clone()
     side[key==='min'?'max':'min'][k]=v[key][k]
     assert(side.isEmpty()||!affected(side).includes(name),JSON.stringify([label,name,b,k,key]))
   }
   hits[name]=(hits[name]||0)+1
 }
}
const ladder=[]
for(const u of [x-.188,x+.292])ladder.push(bx(u-.018,u+.018,193.824,193.86,-21.35+.001,Z+1.03))
for(let j=1;j<=39;j++){
 const v=-21.35+H*j/39
 ladder.push(bx(x-.188,x+.292,193.827,193.857,v-.015,v+.015))
}
for(let i=0;i<ladder.length;i++)test(ladder[i],i)
const guards=[bx(-2.58,-1.88,193.27,193.28,Z-.24,Z+2.13),bx(-2.58,-1.88,193.96,193.97,Z-.24,Z+2.13),bx(-1.89,-1.88,193.27,193.97,Z-.24,Z+2.13),bx(-2.58,-1.88,193.27,193.97,Z+2.1,Z+2.13)]
let n=0
function body(u,t,h){
 const b=bx(u-.21,u+.21,t-.21,t+.21,h+.01,h+1.82)
 test(b,'body')
 assert(![...ladder,...guards].some(g=>g.intersectsBox(b)))
 n++
}
for(let j=0;j<=581;j++)body(x,s,-21.35+H*j/581)
for(let j=0;j<=83;j++)body(x+j*.01,s,-21.35)
for(let j=0;j<=73;j++)body(x-j*.01,s,Z)
console.log(n,hits)
// Test a straight floor hatch inside the projected casing without moving the alley.
let floors=0,usable=0,head=0,total=0
for(let i=0;i<=70;i++)for(let j=0;j<=70;j++){
 const u=(-188-i)/100,t=(19327+j)/100,h=at(u,t,'E')
 const plate=ray(u,t,h+.015,0,0,-1,.04).some(o=>nam(o)==='shell.deck')
 if(plate)floors++
 if(clear(u,-t,'E'))usable++
 if(plate&&clear(u,-t,'E')&&!affected(bx(u-.21,u+.21,t-.21,t+.21,h+.015,h+1.82)).length)head++
 total++
}
const profile=[]
for(const t of [193.30,193.58,193.86]){
 let plate=null,walk=null,body=null
 for(let i=0;i<=130;i++){
  const u=(-188-i)/100,h=at(u,t,'E')
  const foot=ray(u,t,h+.015,0,0,-1,.04).some(o=>nam(o)==='shell.deck')
  if(foot)plate??=u
  if(foot&&clear(u,-t,'E')){
    walk??=u
    if(!affected(bx(u-.21,u+.21,t-.21,t+.21,h+.015,h+1.82)).length)body??=u
  }
 }
 profile.push([t,plate,walk,body])
}
console.log({floors,usable,total,head,profile})
assert.equal(floors,213)
assert.equal(total,5041)
assert.equal(usable,0)
assert.equal(head,0)
assert.deepEqual(profile,[[193.3,-2.56,-2.82,-2.88],[193.58,-2.56,-2.82,-2.88],[193.86,-2.56,-3.03,-3.03]])
assert.equal(n,740)
assert.deepEqual(new Set(Object.keys(hits)),new Set(voids.flatMap(v=>v[1])))
assert(affected(bx(-2.581,-2.579,193.55,193.59,-18.30,-18.15)).includes('shell.Casing571.iron'))
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const foot=graph.findIndex(([u,t,k])=>k==='ER'&&u===-14&&t===1935)
assert(foot>=0)
const visited=new Set([foot])
for(const i of visited)for(const j of graph[i].slice(4))visited.add(j)
assert([...visited].every(i=>graph[i][2]==='ER'&&graph[i][0]<0))
const headNode=graph.findIndex(([u,t,k])=>k==='E'&&u===-34&&t===1936)
const root=graph.findIndex(([u,t,k])=>k==='U'&&u===0&&t===-113)
assert(headNode>=0&&root>=0)
const main=new Set([root])
for(const i of main)for(const j of graph[i].slice(4))main.add(j)
assert(main.has(headNode)&&!main.has(foot))
for(const i of [foot,headNode]){
 const [u,t,level]=graph[i],pos={x:u/10,y:-t/10,level}
 assert(clear(pos.x,pos.y,level)&&!ladderAt(pos)&&!escapeAt(pos))
}
// The atlas preserves the earlier 184 m sketches. Neither point was
// measured on the closed casing, nor is the transverse crossing confirmed.
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const id of ['X317','X318']){
 const link=links.find(v=>v.id===id)
 assert.equal(link.kind,'escape')
 assert.deepEqual(link.points[1],['E',184,-3.7])
}
assert.equal(links.find(v=>v.id==='X325').kind,'proposed')
console.log('Port inspection remains separate from E')
