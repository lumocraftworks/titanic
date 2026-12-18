// Offline C fore block. Build all meshes in the exported Three.js frame.
// Do not mutate navigation, the shell, or the rooms delivered to visitors.
import {BoxGeometry,DoubleSide,Mesh,MeshBasicMaterial,Group} from 'three'
import {floor} from './walk.js'

const z=(s,x)=>floor(x,-s,'C')
const bearing=(s,x,axis,t)=>axis==='x'?[s+t,x]:[s,x+t]
const at=(axis,c,t)=>axis==='x'?[t,c]:[c,t]
const range=(a,b)=>a<b?[a,b]:[b,a]
const lining=s=>s<34.25?12.65:s<59.75?13.24:13.57
const palette={wall:0xf2e1c6,trim:0xb8a795,header:0xe4dabf,leaf:0xae794b,bed:0x608394,fixture:0x977d68}
const material=Object.fromEntries(Object.entries(palette).map(([name,color])=>[name,new MeshBasicMaterial({color,side:DoubleSide})]))
const heights={Press:2.03,Seat:.90,Sofa:1.02,Bed:1.05,WC:.9,Basin:1.64,Desk:1.60,Shelf:1.9,Bath:.74}

export function pilot319({cells,links,layout,reserve},{step=true,skinny=false}={}){
 const scene=new Group(),wall=[],fittings=[],frames=[],openings={},seams=new Map()
 function slab(type,name,a,l,b,r,w,y,h){
   const length=Math.hypot(a-b,l-r)
   if(length<.0001)return
   const g=new BoxGeometry(w,h,length,1,1,Math.ceil(length/.6))
   const m=new Mesh(g,material[type])
   m.name=name
   m.userData.kind=type
   const v=g.attributes.position
   const dx=(r-l)/length,ds=(b-a)/length
   for(let i=0;i<v.count;i++){
     const u=v.getX(i),t=v.getZ(i)+length/2
     const s=a+ds*t-dx*u,x=l+dx*t+ds*u
     v.setXYZ(i,x,z(s,x)+v.getY(i)+h/2+y,s)
   }
   g.computeVertexNormals()
   g.computeBoundingBox()
   scene.add(m)
   return m
 }
 function seam(axis,c,a,b){
   const key=axis+':'+c
   if(!seams.has(key))seams.set(key,{axis,c,spans:[],holes:[]})
   seams.get(key).spans.push(range(a,b))
 }
 for(const [name,poly] of Object.entries(cells)){
   for(const [i,[s,x]] of poly.entries()){
     const [t,u]=poly[(i+1)%poly.length]
     // The side strips are analytical portions of a larger open hall.
     // Generate only edges defined by the real accommodation next to it.
     if(name.includes('Grand ')||name.includes('suite alley'))continue
     if(x===u&&Math.abs(x)>12.5)continue
     if(s===t){
       const adjust=v=>step&&Math.abs(v)>12.5?Math.sign(v)*lining(s):v
       seam('s',s,adjust(x),adjust(u))
     }else if(x===u)seam('x',x,s,t)
     else if(poly.length===4)wall.push(slab('wall',name,s,x,t,u,.1,0,2.72))
   }
 }
 // One closing wall between the hall side strips. Leave each X416/7
 // portal to its forward alley. No shift of the elevator grille.
 seam('s',links.X416[0],-5.15,5.15)
 for(const [id,[s,x,axis,width]] of Object.entries(links)){
   const center=axis==='s'?s:x,along=axis==='s'?x:s
   const row=seams.get(axis+':'+center)
   if(!row)throw Error('Absent wall '+id)
   row.holes.push([along-width/2,along+width/2,id])
   const pack=[]
   function trim(k,v,d,th,y,h){
     const m=slab(k,id,...bearing(s,x,axis,v-d/2),...bearing(s,x,axis,v+d/2),th,y,h)
     pack.push(m)
     frames.push(m)
   }
   const trimLimit=skinny?2*(reserve[id]-.052):1
   const limit=w=>Math.min(trimLimit,w)
   trim('header',0,width,.1,2.17,.55)
   for(const side of [-1,1]){
     const jamb=(span,depth,y,h)=>{
       const scotia=skinny?Math.min(reserve[id]-.052+.012,span,.078):span
       const offset=skinny?scotia/2-.012:0
       trim('trim',side*(width/2+offset),scotia,depth,y,h)
     }
     jamb(.095,.18,0,2.2)
     jamb(.15,.2,0,.22)
     jamb(.16,.2,2.05,.13)
   }
   trim('trim',0,width+limit(.24),.18,2.18,.112)
   trim('trim',0,width+limit(.34),.205,2.29,.043)
   openings[id]={s,x,axis,width,pack}
 }
 for(const {axis,c,spans,holes} of seams.values()){
   const runs=[]
   for(const [a,b] of spans.sort((p,q)=>p[0]-q[0])){
      const p=runs.at(-1)
      if(p&&p[1]>=a-.0001)p[1]=Math.max(p[1],b)
      else runs.push([a,b])
   }
   for(let [a,b] of runs){
      const panel=(u,v)=>{
        if(v-u>.0001)wall.push(slab('wall',axis+':'+c,...at(axis,c,u),...at(axis,c,v),.1,0,2.72))
      }
      for(const [l,r,id] of holes.sort((p,q)=>p[0]-q[0])){
        if(l<a-.0001||r>b+.0001)continue
        panel(a,l)
        a=r
        openings[id].cut=true
      }
      panel(a,b)
   }
 }
 for(const [id,o] of Object.entries(openings))if(!o.cut)throw Error('Uncut '+id)
 for(const [n,inventory] of Object.entries(layout))for(const [k,q] of inventory){
   if(!q)continue
   const [s,x,d,e]=q
   fittings.push(slab(k==='Bed'?'bed':'fixture',n+' · '+k,s-d,x,s+d,x,2*e,0,heights[k]))
 }
 scene.updateMatrixWorld(true)
 return {scene,wall,fittings,frames,openings}
}
