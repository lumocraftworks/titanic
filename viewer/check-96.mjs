import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'
import {deckPieces} from './sections.js'
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const meshes=[]
for(const region of ['bridge','amidships'])for(const file of deckPieces(decks,region,q.levels.ER+1.65)){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('96.'))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
const near=(a,b)=>Math.abs(a-b)<.001
let receivers=0,ends=0
for(const [n,,,mid,length,xs] of nav.boilerBanks){
 for(const sign of n===1?[1]:[1,-1]){
   const s=mid-sign*length/2
   const end=meshes.filter(([,u,v])=>Math.abs(v-s)<.24)
   for(const x of xs){
     ends++
     const dial=x-sign*1.992,glass=x+sign*1.943
     assert(end.some(([part,X,V,H])=>part.includes('Pressure96.chalk')&&near(V,s-sign*.19)&&near(Math.hypot(X-dial,H-2.173),.154)))
     assert(end.some(([part,X,V,H])=>part.includes('Pressure96.iron')&&Math.hypot(X-dial,V-s+sign*.194,H-2.311)<.005))
     for(const z of [2.685,3.23]){
       assert(end.some(([name,X,V,H])=>name.includes('Level96.chalk')&&near(H,z)&&near(Math.hypot(X-glass,V-s+sign*.146),.019)))
     }
   }
   const x=xs[Math.floor(xs.length/2)]
   // Both bevelled faces carry the four orders illustrated in figure 69.
   const panes=end.filter(([part])=>part.includes('Order96.chalk'))
   const top=sign===1?3.477:3.611
   for(const side of [-1,1])for(let i=0;i<4;i++)for(const u of [-.035,.035])for(const dz of [-.020,.020]){
     const x1=x+side*.052683+u*.894427
     const v1=s-sign*(.200367-side*u*.447214)
     assert(panes.some(([,X,V,H])=>near(V,v1)&&near(X,x1)&&near(H,top-.080*i+dz)),[n,sign,i,side,u,dz])
   }
   receivers++
   // Cross the working face in both directions at one metre, or 750 mm in the shortened No. 6 aisles.
   const pos={x:x-sign*1.992,y:sign*(n===6?.75:1)-s,level:'ER'}
   for(const dir of [1,-1]){
     for(let j=0;j<100;j++)move(pos,dir*sign*.03935,0)
     assert(near(pos.x,x+sign*(dir===1?1.943:-1.992)),[n,s,pos.x])
   }
 }
}
assert.equal(ends,53)
assert.equal(receivers,11)
assert(clear(0,-42.58,'ER'))
console.log('53 dial and tube pairs, 11 order receivers and 11 return walks passed')
