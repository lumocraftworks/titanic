// Offline broad phase only. A low mesh in the box can be the plinth of a
// taller object, or the surface beside an opening. Never edit collisions here.
import {nav,clear,floor} from './walk.js'
import {assets} from './sections.js'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const rows=[],grid=new Map()
function cells(a,b,l,r,visit){
 for(let i=Math.floor(a);i<=b;i++)for(let j=Math.floor(l);j<=r;j++)visit(i*100+j)
}
for(const [k,a,b,l,r] of nav.obstacles){
 const x=(l+r)/2,y=-(a+b)/2
 const across=r-l<1&&clear(l-.27,y,k)&&clear(r+.27,y,k)
 const along=b-a<1&&clear(x,-a+.27,k)&&clear(x,-b-.27,k)
 if(!across&&!along)continue
 const row={k,a,b,l,r,z:floor(x,y,k),names:new Set(),h:0}
 rows.push(row)
 cells(a-.01,b+.01,l-.01,r+.01,key=>{
   if(!grid.has(key))grid.set(key,[])
   grid.get(key).push(row)
 })
}
for(const asset of assets){
 const buf=readFileSync('dist/form/'+asset+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const p=o.geometry.attributes.position,index=o.geometry.index
   const vertices=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld))
   for(let i=0;i<index.count;i+=3){
     const u=vertices[index.getX(i)],w=vertices[index.getX(i+1)],t=vertices[index.getX(i+2)]
     const l=Math.min(u.x,w.x,t.x),r=Math.max(u.x,w.x,t.x)
     const a=Math.min(u.z,w.z,t.z),b=Math.max(u.z,w.z,t.z)
     const z=Math.min(u.y,w.y,t.y),y=Math.max(u.y,w.y,t.y)
     cells(a,b,l,r,key=>{
       for(const row of grid.get(key)??[]){
         if(row.h>.46||r<row.l-.01||l>row.r+.01||b<row.a-.01||a>row.b+.01||y<=row.z+.04||z>row.z+1.88)continue
         row.h=Math.max(row.h,y-row.z)
         row.names.add(o.userData.name)
       }
     })
   }
 })
}
const low=rows.filter(r=>r.h>0&&r.h<=.46)
writeFileSync('output/low229.json',JSON.stringify(low.map(({names,...r})=>({...r,names:[...names]})),null,2))
console.log(nav.obstacles.length,'boxes',rows.length,'possible approaches',low.length,'low overlaps',rows.filter(r=>!r.h).length,'without a height sample')
