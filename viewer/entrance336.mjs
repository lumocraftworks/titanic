// A measured section through the existing Grand, in trial coordinates.
// Keep the 1912 side-branch fit independent of the main room register.
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'

import {q} from './walk.js'

// Between successive sheer stations the deck is exactly linear in s.
// Keep the original 550 mm maximum camber chord and split at every
// change of longitudinal slope, including those inside a room.
export function deckBand({data,triangle,base},a,l,b,r){
 data.floor.push([a,l,b,r])
 const rows=[a,...q.sheer.map(([s])=>s).filter(s=>s>a&&s<b),b]
 const m=Math.ceil((r-l)/.55)
 for(let j=1;j<rows.length;j++)for(let k=0;k<m;k++){
   const s=rows[j-1],t=rows[j],x=l+(r-l)*k/m,y=l+(r-l)*(k+1)/m
   for(const [key,h] of [['floor',0],['ceiling',2.512]]){
     const [u,v,w,e]=[[s,x],[t,x],[t,y],[s,y]].map(([i,z])=>[z,-i,base(i,z)+h])
     if(!h){triangle(key,u,v,w);triangle(key,u,w,e)}
     else{triangle(key,u,e,w);triangle(key,u,w,v)}
   }
 }
}

export async function entrance336({data,triangle,base,officeWall}){
 const [screen]=data.links.X416,back=data.cells['Port Grand return'][1][0]
 const cells=data.cells,walls=data.walls
 const box=(key,a,l,b,r,z,h)=>{
   const v=[0,h].flatMap(d=>[[a,l],[a,r],[b,r],[b,l]].map(([s,x])=>[x,-s,base(s,x)+z+d]))
   for(const [i,j,k,m] of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]){
     triangle(key,v[i],v[j],v[k]);triangle(key,v[i],v[k],v[m])
   }
 }
 function panel(a,l,b,r){
   walls.push([a,l,b,r])
   box('wall',a,l,b,r,0,2.512)
 }
 // The plan changes from the solid Purser wall to a dashed Enquiry
 // frontage. Test a serving counter, retaining jambs at either end.
 const enquiry='Starboard Enquiry office',purser='Starboard Purser office'
 const [[first,x],[last]]=cells[enquiry],[a,b]=officeWall
 const l=first+.13,r=last-.13
 if(a>=first||b<last-.001)throw Error('Missing enquiry frontage')
 panel(a,x-.05,l,x+.05)
 panel(r,x-.05,b,x+.05)
 // Return the worktop on the office side beyond the X349 door arc.
 const clear=first+1.21
 box('deck',l,x-.06,r,x+.05,0,.945)
 box('trim',l,x-.165,r,x+.05,.945,.062)
 box('trim',clear,x+.05,r,x+.44,.945,.062)
 box('header',l,x-.05,r,x+.05,2.12,.392)
 walls.push([l,x-.165,r,x+.05],[clear,x+.05,r,x+.44])
 data.fixtures.push([enquiry,'Desk',12.6,63.92,.65,1.46,-1,0],
                    [enquiry,'Seat',11.88,63.88,.49,.49,1,0],
                    [purser,'Desk',12.6,59.36,.65,1.46,-1,0],
                    [purser,'Seat',11.88,59.33,.49,.49,1,0])
 // Keep the actual deck opening for the stair. The central rectangle
 // is deliberately outside this one-level walker's supported surface.
 const band=(...args)=>deckBand({data,triangle,base},...args)
 // Six chairs along the forward screen, three settees and two chairs along
 // the after bulkhead. Enlarge the named hall only where the returns widen.
 const hall='Forward Grand and lifts',step=64.6
 cells[hall]=[[screen,-5.15],[step,-5.15],[step,-7.03],[back,-7.03],
              [back,7.03],[step,7.03],[step,5.15],[screen,5.15]]
 data.fixtures.push([hall,'Sofa',0,back-.48,2.54,.72,1,1])
 for(const [sign,n] of [[-1,'Port'],[1,'Starboard']]){
   const ret=cells[n+' Grand return']
   ret.splice(1,1,[step,sign*5.15],[step,sign*7.03],[back,sign*7.03])
   data.fixtures.push([hall,'Seat',sign*2.29,back-.46,.66,.63,1,1],
                      [hall,'Sofa',sign*5.21,back-.48,2.4,.72,1,1])
   for(const x of [.705,1.56,2.54])data.fixtures.push([hall,'Seat',sign*x,screen+.46,.63,.59,-1,1])
 }
 band(screen,-5.15,55.6,5.15)
 band(55.6,-5.15,60.9,-3.05)
 band(55.6,3.05,60.9,5.15)
 band(60.9,-5.15,back,5.15)
 walls.push([53.205,-3.11,60.975,3.11],[61.03,-.15,61.33,.15])
 // Close the casing side up to the two aft alleys.
 panel(back-.05,-3.05,back+.05,3.05)
 for(const sign of [-1,1]){
   const x=sign*7.03
   const far=cells['C-114'][1][0]
   band(cells['Port suite alley'][1][0],x<0?x:3.05,far,x<0?-3.05:x)
 }
 // The stair void has no lift shaft lining on its after edge.
 // Use the dimensions already fitted between the grilles and stair.
 box('deck',53.4,-3.05,55.6,3.05,0,2.51)
 // Keep side and fore return flights in their actual positions. Limit
 // the section at the adjoining deck faces. No vertical travel is claimed.
 for(const file of ['shell','bridge','fine-bridge']){
   const bytes=readFileSync('dist/form/'+file+'.glb')
   const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
   scene.updateMatrixWorld(true)
   scene.traverse(o=>{
     if(!o.isMesh)return
     const name=o.userData.name||''
     if(!/^(shell|bridge)[.](deck|iron|buff|Grand[.]|Detail[.]|LiftArch)/.test(name))return
     const {index,attributes:{position:pos}}=o.geometry
     const p=new Vector3(),vertices=[]
     for(let i=0;i<pos.count;i++){
       p.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
       if(p.z<53.15||p.z>61.5||Math.abs(p.x)>3.5||p.y< -7.6||p.y>-.9)continue
       const h=p.y-base(p.z,p.x)
       if(h< -3.20||h>2.72)continue
       if(p.z<55.59&&h<-.02)continue
       if(h<-.13&&Math.abs(p.x)>3.10)continue
       vertices[i]=[p.x,-p.z,p.y]
     }
     const key='hall_'+name.split('.').at(-1)
     for(let i=0;i<(index?.count??pos.count);i+=3){
       const a=vertices[index?index.getX(i):i],b=vertices[index?index.getX(i+1):i+1],c=vertices[index?index.getX(i+2):i+2]
       if(!a||!b||!c)continue
       if([a,b,c].every(([x,s,h])=>Math.abs(h-base(-s,x))<.01))continue
       triangle(key,a,b,c)
     }
   })
 }
}
