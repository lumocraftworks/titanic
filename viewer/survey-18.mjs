// Run check-routes --survey first. Depth thumbnails, independent of WebGL LOD.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Ray,Vector3,BufferGeometry,BufferAttribute,DoubleSide} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {assets} from './sections.js'
const read=file=>JSON.parse(readFileSync(file))
const stations=read('output/stations18.json').filter(([,s,l])=>!process.argv.includes('--cabins')||(l==='C'&&s>=15&&s<158))
const {standing,seated}=read('dist/form/layout.json')
const chunks=[]
for(const n of assets){
 const file=readFileSync('dist/form/'+n+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||o.userData.name?.includes('.Detail.Oars.'))return
   const g=o.geometry,idx=g.index,pos=g.attributes.position,v=new Vector3()
   const chunk=new Float32Array((idx?.count??pos.count)*3)
   for(let i=0;i<chunk.length/3;i++)v.fromBufferAttribute(pos,idx?idx.getX(i):i).applyMatrix4(o.matrixWorld).toArray(chunk,i*3)
   chunks.push(chunk)
 })
}
const vertices=new Float32Array(chunks.reduce((s,c)=>s+c.length,0))
let cursor=0
for(const c of chunks){vertices.set(c,cursor);cursor+=c.length}
chunks.length=0
const g=new BufferGeometry().setAttribute('position',new BufferAttribute(vertices,3))
const tree=new MeshBVH(g)
const dir=process.argv.includes('--cabins')?'output/depth28':'output/depth18'
mkdirSync(dir,{recursive:true})
const ray=new Ray(),w=32,h=20,cols=4,rows=32,width=w*4*cols,height=h*2*rows
const image=Buffer.alloc(width*height),flags=[]
for(const [i,[x,s,level,floor]] of stations.entries()){
 const n=i%(cols*rows)
 if(!n)image.fill(0)
 for(const [j,eye] of [seated,standing].entries()){
   ray.origin.set(x,floor+eye,s)
   for(const [k,[dx,dz]] of [[0,-1],[0,1],[-1,0],[1,0]].entries()){
     let close=0,hits=0
     for(let row=0;row<h;row++)for(let col=0;col<w;col++){
       const u=(2*col+1-w)/w
       ray.direction.set(dx-dz*u,(h-2*row-1)/w,dz+dx*u).normalize()
       const d=tree.raycastFirst(ray,DoubleSide,0,280)?.distance
       if(d!==undefined)hits++
       if(d<.2)close++
       image[((n%cols)*4+k)*w+col+width*((Math.floor(n/cols)*2+j)*h+row)]=d===undefined?0:Math.round(255/(1+d*.18))
     }
     if(close>w*h*.4||!hits)flags.push({i,x,s,level,eye,k,close,hits})
   }
 }
 if(n===cols*rows-1||i===stations.length-1){
   writeFileSync(dir+'/'+(i-n)+'.pgm',Buffer.concat([Buffer.from('P5\n'+width+' '+height+'\n255\n'),image]))
   console.log(i+1,'stations',flags.length,'flags')
 }
}
writeFileSync(dir+'/flags.json',JSON.stringify(flags,null,2))
