import * as T from 'three'

// Keep transforms independent of the lifetime of individual GLB sections.
// Coordinates in the exported model are starboard, elevation, station aft.
export function doorSystem(schedule,spaces=[],obstacles=[]){
 const partitions=obstacles.filter(([level,a,b,l,r])=>(level==='C'||level==='B'||level==='T'||level==='Bath'||level==='Racquet'||level==='V'||level==='U'||level==='d'||level==='j'||level==='AftStore')&&Math.min(b-a,r-l)<.16)
 function behindWall(level,eye,dx,ds){
   for(const [deck,a,b,l,r] of partitions){
     if(deck!==level)continue
     const x1=(l-eye.x)/(dx||1e-9),x2=(r-eye.x)/(dx||1e-9)
     const s1=(a-eye.z)/(ds||1e-9),s2=(b-eye.z)/(ds||1e-9)
     if(Math.max(0,Math.min(x1,x2),Math.min(s1,s2))<Math.min(.98,Math.max(x1,x2),Math.max(s1,s2)))return true
   }
   return false
 }
 const leaves=schedule.map(d=>({...d,hx:d.hingeX??(d.x-d.ux*d.w/2),hs:d.hingeStation??(d.s-d.us*d.w/2),
   angle:0,open:false,progress:0,dx:d.ux,ds:d.us}))
 const families=new Map()
 for(const d of leaves){
   if(d.kind==='room'){
     // Open into the named compartment, including cabins inboard of an alley.
     const room=spaces.find(([label,a,b,l,r])=>label===d.label&&d.x>=l-.001&&d.x<=r+.001&&d.s>=a-.001&&d.s<=b+.001)
     if(room){
       const [,a,b,l,r]=room
       d.turn=Math.sign(((l+r)/2-d.x)*d.us-((a+b)/2-d.s)*d.ux)
     }else if(d.us)d.turn=Math.sign(d.x)||1
   }
   // Plate IV shows the surgery door swinging into the alley.
   if(d.stop618)d.turn=1
   // Keep the narrow bath lobbies clear of perpendicular WC approaches.
   if(d.kind==='room'&&/bath lobby|bath passage|bath return|wardrobe (74|76)/i.test(d.label)){
     const lobby=spaces.find(([name,a,b,l,r])=>/bath lobby|bath passage|wardrobe/i.test(name)&&
       d.x>l&&d.x<r&&(Math.abs(d.s-a)<.001||Math.abs(d.s-b)<.001))
     if(lobby)d.turn=d.s<(lobby[1]+lobby[2])/2?1:-1
     if(/^Wardrobe (74|76)/.test(d.label))d.turn*=-1
   }
   // The two compact bath bays have less depth than a door sweep in
   // front of the tubs. Keep the existing hinges and open into the bedrooms.
   if(d.label==='Port private bath 120'||d.label==='Starboard private bath 113')d.turn=1
   // Study 390. Exhibit 14b shows the forward hinge returning into the pantry.
   if(d.label==='Starboard maids and valets station')d.turn=-1
   // Study 407. Both WC doors open into their bath so an occupant
   // can shut the door without standing inside the sweep.
   if(d.label==='Starboard WC 79'||d.label==='Starboard WC 89'||d.label==='Starboard WC 83')d.turn=1
   if(d.label==='Starboard WC 81'||d.label==='Starboard WC 91'||d.label==='Starboard WC 85')d.turn=-1
   // 423. Swing into the stepped recess, leaving the 1.08 m passage free.
   if(/^(?:Port WC (?:64|68|80)|Starboard WC (?:57|61|67|73))$/.test(d.label))d.turn=-Math.sign(d.x)
   // Study 396. X654 swings into the recess, clear of the alley.
   if(d.label==='Starboard Marconi and postal staff')d.turn=1
   if(!families.has(d.family))families.set(d.family,[])
   families.get(d.family).push(d)
 }
 const shell=leaves.filter(d=>d.kind==='shell')
 for(const name of ['DoorStrap','DoorPin','DoorLights'])families.set(name,shell)
 // One pair per fitted press. Either handle operates both leaves.
 const presses=new Map()
 for(const d of leaves)if(d.kind==='press'){
   if(!presses.has(d.label))presses.set(d.label,[])
   presses.get(d.label).push(d)
 }
 function partners(d){
   if(d.gate55)return families.get(d.family).filter(o=>o.gate55===d.gate55)
   if(d.kind==='press')return presses.get(d.label)
   if(d.family==='GrandLobby')return families.get(d.family).filter(o=>o.x===d.x&&o.entrance54===d.entrance54)
   if(d.family==='GrandEntry')return families.get(d.family).filter(o=>o.x*d.x>0)
   if(['ThirdSide','LobbyLeaf'].includes(d.family))return families.get(d.family).filter(o=>o.x===d.x)
   return [d]
 }
 const moving=new Set()
 let revision=0
 function set(d,open,eye){
   const group=partners(d)
   if(!open&&eye&&group.some(o=>(o.kind==='room'||o.kind==='suite'||o.kind==='gym'||o.kind==='officer'||o.kind==='lamp'||['leisure','public'].includes(o.kind))&&inClosedDoor(o,eye)))return false
   for(const leaf of group){
     leaf.open=open
     moving.add(leaf)
   }
   return true
 }
 function advance(dt,eye){
   if(!moving.size)return false
   revision++
   for(const d of moving){
     if(!d.open&&(['leisure','public'].includes(d.kind)||d.kind==='lamp'||d.kind==='room'||d.kind==='suite'||(d.kind==='gym'||d.kind==='officer'))&&eye&&eye.y>d.z&&eye.y<d.z+d.h&&inClosedDoor(d,eye))set(d,true)
     const t=d.progress=Math.max(0,Math.min(1,d.progress+(d.open?1:-1)*dt*3))
     const eased=t*t*(3-2*t)
     d.raise=(d.lift||0)*eased
     d.shift=(d.slide||0)*eased
     // 506. The chart locker’s outboard lever reaches the port lining
     // before a right angle. Keep the inboard front independent.
     const stop=d.family==='ChartLocker'&&d.x*d.ux<0?80*Math.PI/180:(d.stop618??90)*Math.PI/180
     d.angle=d.slide||d.lift?0:d.turn*eased*stop
     const c=Math.cos(d.angle),s=Math.sin(d.angle)
     d.dx=d.ux*c+d.us*s
     d.ds=d.us*c-d.ux*s
     if(t===Number(d.open))moving.delete(d)
   }
   return true
 }
 function distance(d,x,s,dx=d.dx,ds=d.ds,shift=0){
   x-=d.hx-shift*d.ux;s-=d.hs-shift*d.us
   const t=Math.max(0,Math.min(d.w,x*dx+s*ds))
   return Math.hypot(x-t*dx,s-t*ds)
 }
 const wellDoor=d=>d.s===0&&(d.family==='CrewLeaf'||d.level==='L')
 const lamp=leaves.filter(d=>d.kind==='lamp')
 const rooms={E:leaves.filter(d=>d.across==='E'),e:leaves.filter(d=>d.family==='GrandService'),L:[...lamp],W:[...lamp,...leaves.filter(wellDoor)],T:leaves.filter(d=>(d.kind==='gym'||d.kind==='officer')),C:leaves.filter(d=>d.kind==='room'),B:leaves.filter(d=>d.kind==='suite'||d.kind==='wardrobe')}
 for(const d of leaves)if(['leisure','public'].includes(d.kind))(rooms[d.level]??=[]).push(d)
 // The D-end leaves can be approached from both sides of the seam.
 rooms.Mail=[...(rooms.Mail||[]),...leaves.filter(d=>d.gate530)]
 rooms.Cargo=[...(rooms.Cargo||[]),...leaves.filter(d=>d.gate521)]
 function blocks(x,s,level){return !!blockingLeaf(x,s,level)}
 // Study 600. At the open tank door the handle projects into the
 // narrow passage. Include the moving fittings on both faces. Project
 // the same 420 mm shoulder square used for the fixed tank boundaries.
 function atBrineLeaf(d,x,s,dx=d.dx,ds=d.ds){
   const a=x-d.hx,b=s-d.hs
   const along=a*dx+b*ds,across=a*ds-b*dx
   const margin=.21*(Math.abs(dx)+Math.abs(ds))
   return along>=-.018-margin&&along<=d.w+.004+margin&&across>=-.105-margin&&across<=.123+margin
 }
 // The X573 axis lies beyond the panel. Rotate the actual offset
 // together with the opposing handles and the 420 mm body envelope.
 function atAlleyLeaf(d,x,s,dx=d.dx,ds=d.ds){
   const a=x-d.hx,b=s-d.hs
   const along=a*dx+b*ds,across=a*ds-b*dx-(d.x-d.hx)*d.us
   const margin=.21*(Math.abs(dx)+Math.abs(ds))
   return along>=-margin&&along<=d.w+margin&&Math.abs(across)<=.094+margin
 }
 function inClosedDoor(d,eye){
   if(d.stop618)return atAlleyLeaf(d,eye.x,eye.z,d.ux,d.us)
   return d.brine196?atBrineLeaf(d,eye.x,eye.z,d.ux,d.us):distance(d,eye.x,eye.z,d.ux,d.us)<.26
 }
 function blockingLeaf(x,s,level){
   return rooms[level]?.find(d=>!(level==='W'&&s<0&&wellDoor(d))&&!(d.raise>=(d.gate593?d.lift:1.94))&&Math.abs(d.s-s)<1.6+(d.shift||0)&&Math.abs(d.x-x)<1.6+(d.shift||0)&&(d.stop618?atAlleyLeaf(d,x,s):d.brine196?atBrineLeaf(d,x,s):distance(d,x,s,d.dx,d.ds,d.shift)<.232))
 }
 // Keep the original material batches. Only the small batches that move
 // need CPU updates. Assign whole triangles so trim never tears at a seam.
 function bind(group,name,geometry,material){
   if(!name)return false
   const family=name.split('.').slice(1,-1).join('.').replace(/^Detail\.DoorTrim\./,'')
   const options=families.get(family)
   if(!options)return false
   const geo=geometry.index?geometry.toNonIndexed():geometry
   const {position,normal}=geo.attributes
   const p=position.array,n=normal.array
   const ranges=[]
   for(let i=0;i<p.length;i+=9){
     const x=(p[i]+p[i+3]+p[i+6])/3,y=(p[i+1]+p[i+4]+p[i+7])/3,s=(p[i+2]+p[i+5]+p[i+8])/3
     let best=Infinity,leaf
     for(const d of options){
       const a=x-d.x,b=s-d.s
       if(Math.abs(b)>1.6||Math.abs(a)>1.6)continue
       const depth=a*d.us-b*d.ux
       const score=a*a+b*b+3*depth*depth+(y-d.z-d.h/2)**2
       if(score<best){leaf=d;best=score}
     }
     if(!leaf)throw Error('Unassigned door in '+name)
     if(ranges.at(-1)?.leaf!==leaf)ranges.push({leaf,start:i})
     ranges.at(-1).end=i+9
   }
   for(const {leaf} of ranges)if(leaf.kind==='wardrobe'){
     const map=group.userData.mirrorHinges??=new Map()
     map.set(leaf.label,leaf)
   }
   const original=p.slice(),normals=n.slice()
   const mesh=new T.Mesh(geo,material)
   material.side=T.DoubleSide
   geo.computeBoundingSphere()
   geo.boundingSphere.radius+=3
   mesh.castShadow=mesh.receiveShadow=true
   mesh.name=name
   group.add(mesh)
   ;(group.userData.doors??=[]).push({ranges,p,n,position,normal,original,normals})
   return true
 }
 function sync(group){
   if(!group.userData.doors||group.userData.revision===revision)return
   group.userData.revision=revision
   for(const batch of group.userData.doors){
     const {p,n,position,normal,original:o,normals:v}=batch
     // Signed normalized shorts can wrap at a rotation maximum when
     // the quantized source normal is a fraction longer than one.
     const short=normal.normalized&&n instanceof Int16Array
     let dirty=false
     for(const span of batch.ranges){
       const {leaf:d,start,end}=span
       if((span.angle??0)===d.angle&&span.raise===d.raise&&span.shift===d.shift)continue
       span.shift=d.shift
       span.raise=d.raise
       dirty=true
       span.angle=d.angle
       const c=Math.cos(d.angle),s=Math.sin(d.angle)
       for(let i=start;i<end;i+=3){
         const a=o[i]-d.hx,b=o[i+2]-d.hs
         if(d.lift)p[i+1]=o[i+1]+(d.raise||0)
         p[i]=d.hx+c*a+s*b-(d.shift||0)*d.ux
         p[i+2]=d.hs+c*b-s*a-(d.shift||0)*d.us
         const nx=c*v[i]+s*v[i+2],nz=c*v[i+2]-s*v[i]
         n[i]=short?Math.max(-32767,Math.min(32767,Math.round(nx))):nx
         n[i+2]=short?Math.max(-32767,Math.min(32767,Math.round(nz))):nz
       }
       position.addUpdateRange(start,end-start)
       normal.addUpdateRange(start,end-start)
     }
     if(dirty)position.needsUpdate=normal.needsUpdate=true
   }
 }
 function target(eye,dir,level){
   let best=Infinity,result
   for(const d of leaves){
     if(Math.abs(eye.z-d.s)>3||Math.abs(eye.x-d.x)>3||eye.y<d.z||eye.y>d.z+d.h+.15)continue
     if((d.kind==='room'||d.kind==='press')&&level!=='C')continue
     if((d.kind==='gym'||d.kind==='officer')&&level!=='T')continue
     if(['leisure','public'].includes(d.kind)&&d.level!==level&&d.across!==level&&!(level==='e'&&d.family==='GrandService')&&!(level==='W'&&wellDoor(d)))continue
     if(d.kind==='lamp'&&level!=='L'&&level!=='W')continue
     if((d.kind==='suite'||d.kind==='wardrobe')&&level!=='B')continue
     // Only the C landing ports have a clear opening and an inside face.
     if(d.kind==='shell'&&Math.abs(eye.x)<Math.abs(d.x)&&!(d.landing634&&level==='C'))continue
     if((d.kind==='press'||d.kind==='wardrobe')&&(eye.x-d.x)*d.us*d.turn-(eye.z-d.s)*d.ux*d.turn<0)continue
     // N and O. The hand gear is forward of the opening. Use the
     // existing gate state and never reach it through the centre shaft.
     if(d.control624&&eye.x>0&&dir.z>0){
       const [u,s]=d.control624,t=(s-eye.z)/dir.z
       const h=eye.y+t*(dir.y||0)-d.z
       if(t>0&&t<=2.25&&Math.abs(eye.x+t*dir.x-u)<=.23&&h>=.79&&h<=1.58)return d
     }
     // Aim at the leaf or the original opening to shut it from either side.
     for(const [x,s] of [[d.hx+d.dx*d.w*.55-(d.shift||0)*d.ux,d.hs+d.ds*d.w*.55-(d.shift||0)*d.us],[d.x,d.s]]){
       const a=x-eye.x,b=s-eye.z,r=Math.hypot(a,b)
       if(r>2.25)continue
       const along=a*dir.x+b*dir.z,lateral=Math.abs(a*dir.z-b*dir.x)
       if(r>.26&&(along<=0||lateral>d.w*.48+along*.23))continue
       // Looking through a watertight opening, prefer its controls over
       // a nearer cabin handle beside the line of sight. Retain distance
       // ranking for oblique views and for doors behind the viewer.
       const across=dir.z*d.ux-dir.x*d.us
       const aim=d.family==='SaloonSlide'&&along>0&&Math.abs(across)>.85&&
         Math.abs((d.x-eye.x)*dir.z-(d.s-eye.z)*dir.x)<d.w*.45*Math.abs(across)
       const score=aim?r*.7:r+2*lateral
       if(score>=best||(['leisure','public'].includes(d.kind)||level==='C'||d.kind==='suite'||d.kind==='wardrobe'||(d.kind==='gym'||d.kind==='officer'))&&behindWall(level,eye,a,b))continue
       best=score
       result=d
     }
   }
   return result
 }
 // Guided walks stop at a closed leaf until the real opening is clear.
 // Intersect the upcoming segment with the resting leaf, including the
 // meeting seam of a pair. Manual walks keep the usual interaction.
 function prepare(pos,dx,dy){
   const length=Math.hypot(dx,dy)
   for(const d of rooms[pos.level]??[]){
     if((!d.gate55&&d.study!==401&&d.gate488!=='X147'&&d.gate500!=='X175'&&d.gate504!=='X170'&&!d.gate508&&!d.gate512&&!d.gate544&&!d.gate551&&!d.gate553&&!d.gate519&&!d.gate520&&!d.gate521&&!d.gate530&&!d.gate593&&!d.gate613&&!d.gate618&&d.label!=='Starboard surgery'&&d.label!=='Isolation ward'&&d.family!=='AfterAccess')||d.progress===1)continue
     const a=d.hx-pos.x,b=d.hs+pos.y
     const den=dx*d.us+dy*d.ux
     if(Math.abs(den)<1e-8)continue
     const t=(a*d.us-b*d.ux)/den
     if(t<0||t>1||t*length>3.5)continue
     const along=(dx*t-a)*d.ux+(-dy*t-b)*d.us
     if(along<-.03||along>d.w+.03)continue
     if(!d.open)set(d,true)
     if(t*length<2.45)return false
   }
   return true
 }
 return {leaves,bind,sync,set,blocks,blockingLeaf,target,advance,prepare}
}
