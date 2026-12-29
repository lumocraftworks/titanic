import {windows233} from './windows233.mjs'
import {progress} from './progress69.mjs'
// Build once per export. Keep the 29k-node routing graph out of the viewer.
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,floor,nav,useDoorCollision,sheer} from './walk.js'
import {doorSystem} from './doors.js'
const read=name=>readFileSync('docs/spaces/'+name,'utf8')
function csv(name){
 return read(name+'.csv').trim().split('\n').slice(1).map(line=>line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v=>v.replace(/^"|"$/g,'').replaceAll('""','"')))
}
async function shell(){
 const data=readFileSync('dist/form/shell.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 const pane=scene.children.find(o=>o.userData.name==='shell.B.Window.pane')
 const aPanes=scene.children.filter(o=>['shell.Cabin.pane','shell.A.Front.pane'].includes(o.userData.name))
 const meshes=scene.children.filter(o=>['shell.chalk','shell.deck'].includes(o.userData.name))
 // Machinery partitions and floors are exported as independent shell
 // batches. Keep them out of passenger-room enclosure tests.
 const plant=scene.children.filter(o=>/^shell\.(MachineryRoom|BunkerEnd574|PumpRoom\d+)\.(chalk|port)$/.test(o.userData.name))
 for(const mesh of [...meshes,...plant,pane,...aPanes]){
   mesh.material.side=DoubleSide
   mesh.geometry.boundsTree=new MeshBVH(mesh.geometry)
   mesh.raycast=acceleratedRaycast
 }
 return (x,h,s,dx,dy,ds,limit,sideLight=false)=>{
   const ray=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,ds),0,limit)
   ray.firstHitOnly=true
   const d=ray.intersectObjects(sideLight==='ER'?plant:meshes)[0]?.distance
   if(sideLight==='ER')return d
   if(d!=null||!sideLight)return d
   if(sideLight==='A')return ray.intersectObjects(aPanes,false)[0]?.distance
   const glass=ray.intersectObject(pane,false)[0]
   if(glass&&Math.abs(Math.abs(glass.point.x)-13.471)<.001)return glass.distance
 }
}

export async function inventory(atlas){
 const hit=await shell()
 const graph=JSON.parse(read('paths37.json'))
 const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
 if(root<0)throw Error('No watch landing in route graph')
 const reachable=new Set([root])
 for(const i of reachable)for(const j of graph[i].slice(4))reachable.add(j)
 const door=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
 const paths={},separate={}
 useDoorCollision(door.blocks)
 try{
   for(let i=0;i<graph.length;i++){
     const [u,v,k,d]=graph[i]
     if(typeof k!=='string')continue
     const bank=reachable.has(i)?paths:separate
     if(clear(u/10,-v/10,k)){
       ;(bank[d]??=[]).push([u/10,v/10,k])
       continue
     }
     // Decimetre rounding can put both ends beside a closed leaf or bunk.
     // Only recover points along existing short, same-level survey edges.
     for(const j of graph[i].slice(4)){
       const [x,s,l,deck]=graph[j]
       if(j<i||l!==k||deck!==d||Math.hypot(x-u,s-v)>10||clear(x/10,-s/10,k))continue
       const X=(u+x)/20,S=(v+s)/20
       if(clear(X,-S,k))(bank[d]??=[]).push([X,S,k])
     }
   }
 }finally{useDoorCollision(null)}
 const rows=[]
 const isolated=new Set(csv('access35').filter(r=>r[2]==='Separate route sample').map(r=>r[0]))
 function add(id,deck,name,group,source,flags,box,level=null,fixtures=null,approach=null){
   const [a,b,l,r]=box,s=(a+b)/2,x=(l+r)/2
   const [targetX,targetS]=approach||[x,s]
   let best=Infinity,point
   // Prefer an audited local walk over a point in another compartment.
   const local=group==='Atlas'&&isolated.has(id)
     ?separate[deck]?.filter(([u,v])=>l<u&&u<r&&a<v&&v<b):null
   if(local?.length||!paths[deck])flags.push('Separate route network')
   for(const p of local?.length?local:paths[deck]||separate[deck]||[]){
     const [u,v,k]=p
     const cost=(u-targetX)**2+(v-targetS)**2+(level&&level!==k?10000:0)
       +(group==='Room'||group==='Atlas'?u<l||u>r||v<a||v>b?1000:0:0)
     if(cost<best){best=cost;point=p}
   }
   if((group==='Room'||group==='Atlas')&&best>=1000)flags.push('No interior sample')
   if(!point)throw Error('No clear inspection point for '+id)
   rows.push([id,deck,name,group,source,flags,+x.toFixed(3),+s.toFixed(3),point,fixtures])
   return rows.at(-1)
 }
 for(const {id,deck,name,grade,access,box,kind} of atlas.spaces){
   const flags=[]
   if(!access.length)flags.push('No mapped access')
   if(kind==='V')flags.push('Vertical space')
   if(/estimate|inferred|uncertain/.test(grade)||['E044','E053'].includes(id))flags.push('Evidence review')
   add(id,deck,name,'Atlas',grade,flags,box)
 }
 const existing=nav.thirdBerths59.map(([k,x,s,w,d])=>[k,x,s,w,d,'bunk'])
 const forward416=[...nav.fit416,...nav.fit436].map(([,,x,s,w,h,,upper])=>['E',x,s,w,h,upper?'bed with folded upper':'bed'])
 const washstands=nav.thirdWash59.map(([k,x,s])=>{
   return [nav.transverse466,...nav.transverse501].some(([level,X,S])=>k===level&&x===X&&s===S)?[k,x,s+.15*(nav.stands558.find(([,u,t])=>u===x&&t===s)?.[3]??1),.654,.50,'washstand']:
     [k,x-Math.sign(x)*.15,s,.50,.654,'washstand']
 })
 const furniture=[...existing,...[...nav.fit474,...nav.fit478,...nav.fit482,...nav.fit484,...nav.fit492,...nav.fit496].map(row=>[...row,'tiered berth']),...washstands,...nav.wash496.map(row=>[...row,'washstand']),...forward416,...[...nav.fit437,...nav.fit441,...nav.fit442,...nav.fit444,...nav.fit446].map(([,kind,x,s,w,h])=>['E',x,s,w,h,kind]),...(nav.fittings63??[]),...(nav.engineers143??[]),...(nav.mess147??[]),...(nav.galley158??[]),...(nav.stores166??[]),...(nav.port170??[]).map(([k,x,s,w,h,n])=>[k,x,s,w,h,n==='Pressing'?'worktable':'tiered berth']),...(nav.seamen171??[]).map(([k,x,s,w,h])=>[k,x,s,w,h,'tiered berth']),...(nav.linen167??[]),...(nav.post162??[]),...(nav.post174??[]),...(nav.watch179??[]),...(nav.casing180??[]),...(nav.services181??[]).map(([k,x,s,w,h,n])=>[k,x,s,w,h,n==='Rack'?'rack':'tiered berth']),...(nav.wash163??[]),...nav.wash450,...nav.wash454,...nav.wash458,...(nav.after159??[]).map(([k,x,s,w,h])=>[k,x,s,w,h,'tiered berth']),...(nav.waiters155??[]).map(([k,x,s,w,h])=>[k,x,s,w,h,'tiered berth'])]
 for(const room of atlas.fitted){
   const {id,box:[a,b,l,r],name,deck,door:[ds,dx]}=room
   const lower=id.startsWith('R36-')
   const k=lower?nav.lowerRooms[Number(id.slice(4))-1][0]:deck
   const flags=[],x=(l+r)/2,s=(a+b)/2,h=floor(x,-s,k)
   if(id==='R36-331')flags.push('Furniture unverified')
   const wing448=['R36-292','R36-293'].includes(id)
   const boxes=[[a,b,l,r]]
   if(wing448){
     const wing=atlas.spaces.find(o=>o.id===(x<0?'E003':'E004'))
     boxes.push(wing.returnBox,wing.aftBox,wing.thirdBox)
   }
   if(id==='R36-209'){
     const space=atlas.spaces.find(o=>o.id==='E005')
     boxes.push(space.returnBox,space.aftBox)
   }
   if(id==='R36-295')boxes.push(atlas.spaces.find(o=>o.id==='F002').box)
   if(['R36-335','R36-336'].includes(id))boxes.push(atlas.spaces.find(o=>o.id===(x<0?'F087':'F088')).returnBox)
   const watch456=['R36-296','R36-297'].includes(id)
   if(watch456){
     const space=atlas.spaces.find(o=>o.id===(x<0?'G002':'G003'))
     boxes.push(space.box,space.returnBox)
   }
   const contains=(X,S,w=0,d=0,t=0)=>boxes.some(([A,B,L,R])=>X-w/2>=L-t&&X+w/2<=R+t&&S-d/2>=A-t&&S+d/2<=B+t)
   // A rectangular stack may cross two open box seams. Check the full
   // width on every longitudinal slice, including the No. 2 hatch return.
   const fits460=(X,S,w,d)=>S-d/2>=a-.02&&S+d/2<=5.29&&
     boxes.every(([A,B,L,R])=>S+d/2<=A+.02||S-d/2>=B-.02||
       (X-w/2>=L-.02&&X+w/2<=R+.02))
   const fixtures=deck==='A'?[]:lower?furniture.filter(([K,X,S])=>K===k&&contains(X,S)):
     [...nav.midFit,...nav.forwardFit,...nav.fit392].filter(([label,,X,S])=>label===name&&X>=l&&X<=r&&S>=a&&S<=b)
       .map(([,type,X,S,w,d])=>[k,X,S,w,d,type])
   if(k==='ER'&&/auxiliary pump room/i.test(name)){
     // The drive bed and pipes share one collision envelope.
     const bed=nav.obstacles.find(([level,A,B,L,R])=>level==='ER'&&A>a&&B<b&&L>l&&R<r&&B-A>.7&&R-L>1)
     if(bed){
       const [,A,B,L,R]=bed
       fixtures.push([k,(L+R)/2,(A+B)/2,R-L,B-A,'duplex pump'])
     }
   }
   if(!fixtures.length&&/room|berth|cabin|quarters|[AB]-\d/i.test(name))flags.push('Furniture unverified')
   if(!clear(dx,-ds,k))flags.push('Threshold review')
   // Cardinal rays through points away from the registered door. Open
   // connections and non-shell finishes can also explain an absent hit.
   const bank=!lower&&room.outline?.length===8&&nav.midRooms.some(([n])=>n===name)
   const miss=([X,S,u,v,force=false])=>(force||Math.hypot(X-dx,S-ds)>.6)&&
     hit(X-.18*u,h+1.2,S-.18*v,u,0,v,.38,k==='ER'?'ER':deck==='A'?'A':bank&&Math.abs(X)>13&&u!==0)==null
   const probes=[[l,s,-1,0],[r,s,1,0],[x,a,0,-1],[x,b,0,1]]
   // The port aisle opens into the watch. Test the shoulder and the
   // actual room perimeter instead of treating the box seam as a wall.
   if(watch456){
     const hand=Math.sign(x)
     if(!miss([hand*2.93,a,0,-1,true]))flags.push('Wall review')
     probes[2][0]=hand*4.05
     probes.push([hand*3.39,-17.60,hand,0],[-.60,-19.20,-hand,0],
       [-1.38,-16.94,0,-hand],[hand*2.90,boxes[1][0],0,-1])
   }
   if(id==='R36-209'){
     if(!miss([-5.90,b,0,1,true])||!miss([-5.90,.115,0,1,true]))flags.push('Wall review')
     probes[3]=[-5.90,5.27,0,1]
     probes.push([-1.6,.115,0,1],[-8.68,2,-1,0],[-3.42,2,1,0])
   }
   if(id==='R36-295'){
     if(!miss([-2.93,a,0,-1,true]))flags.push('Wall review')
     probes[2][0]=-4.26
     probes.push([0,a,0,1],[0,boxes[1][0],0,-1],[-3.88,-17.24,-1,0],[3.88,-17.24,1,0])
   }
   if(['R36-335','R36-336'].includes(id)){
     const hand=Math.sign(x)
     if(!miss([hand*3.42,-9.7,-hand,0,true]))flags.push('Wall review')
     probes[hand<0?1:0]=[hand*2.2,-9.7,-hand,0,true]
     probes.push([hand*2.80,-10.49,0,-1,true],[hand*2.80,b,0,1,true])
   }
   if(k==='V'&&['R36-317','R36-318'].includes(id)){
     // The inboard midpoint is the open return to D058. Expect clear air
     // there and test the wall on each side of the door in the landing.
     const inside=x>0?0:1
     if(!miss(probes[inside]))flags.push('Wall review')
     probes[inside][1]=ds-.54
     probes[inside][4]=true
     probes.push([dx,ds+.54,-Math.sign(x),0,true])
   }
   if(bank){
     // The entrance station applies only inboard of the recess end.
     // Probe the outer divider, both entrance flanks and the return.
     const hand=Math.sign(x),fore=Math.abs(ds-a)<.01
     const bounds=room.outline.map(([S])=>S)
     const divider=fore?Math.min(...bounds):Math.max(...bounds)
     const dir=fore?-1:1
     probes[fore?2:3][1]=divider
     probes.push([hand*7.54,ds,0,dir,true],[hand*8.66,ds,0,dir,true],
                 [hand*8.85,(ds+divider)/2,-hand,0,true])
   }
   if(probes.some(miss))flags.push('Wall review')
   if(hit(x,h+1.45,s,0,1,0,2.45,k==='ER'?'ER':false)==null)flags.push('Ceiling review')
   if(hit(x,h+.16,s,0,-1,0,.34,k==='ER'?'ER':false)==null)flags.push('Floor review')
   for(const [i,[,X,S,w,d]] of fixtures.entries()){
     if(!(id==='R36-209'?fits460(X,S,w,d):contains(X,S,w,d,.02))||
        fixtures.slice(i+1).some(([,U,V,W,D])=>Math.abs(U-X)<(w+W)/2-.02&&Math.abs(V-S)<(d+D)/2-.02)){
       flags.push('Footprint review')
       break
     }
   }
   const grade=k==='ER'?'Machinery plan · room and drive fitted':/^R36-(339|34[0-9]|35[0-2])$/.test(id)?'Titanic comparison · cabin fit estimated':
     id==='R36-209'?'Inquiry · 44 seamen · tier positions estimated':
     /^R36-21[0-4]$/.test(id)?'Comparative E · sanitary equipment estimated':
     ['R36-337','R36-338'].includes(id)?'Comparative G · wash place proposed':
     id==='R36-295'?'Inquiry · third watch · fitted positions':
     id==='R36-334'?'Comparative F · crew annex · assignment unresolved':
     ['R36-335','R36-336'].includes(id)?'Comparative F · WC count and fit inferred':
     wing448||id==='R36-294'?'Inquiry · trimmers · comparative E fit':
     id==='R36-296'?'Inquiry G · port by opposition · fit estimated':id==='R36-297'?'Inquiry G · starboard stated · fit estimated':
     ['R36-332','R36-333'].includes(id)?'Comparative E · wash place proposed':
     deck==='E'&&/^E-([1-9]|1[0-24-9]|2[01])$/.test(name)?'White Star 004 · numbered room · width and swing inferred':
     id==='R36-331'?'White Star 004 · stewardess · furnishings unknown':/^R36-1(3[7-9]|40)$/.test(id)?'Provisional direct room · allocation unresolved':deck==='A'?'14b · A Deck volume · furnishing pending':lower?'Fitted lower compartment':'B Deck fitted plan'
   const counts={}
   for(const row of fixtures)counts[row[5]]=(counts[row[5]]||0)+1
   if((nav.cooling64??[]).some(([K,A,B,L,R])=>K===k&&a===A&&b===B&&l===L&&r===R))counts['cooling installation']=1
   add(id,deck,name,'Room',grade,flags,[a,b,l,r],k,Object.entries(counts))
 }
 for(const [id,family,name,X,S,H,link,spaces,status,basis] of csv('doors32')){
   const s=+S,x=+X
   const deck=atlas.links.find(g=>g.id===link)?.points[0]?.[0]||
     Object.keys(paths).sort((a,b)=>Math.abs(atlas.levels[a]+sheer(s)-H)-Math.abs(atlas.levels[b]+sheer(s)-H))[0]
   add('Door '+id,deck,name||family,'Door',basis,[status],[s,s,x,x])
 }
 const lightRows=csv('windows28'),index233=windows233(lightRows)
 for(const [i,[band,side,S,X,Z,w,d,mark,group,status,probes]] of lightRows.entries()){
   const deck=band==='T+'||band==='T'?'Boat':band
   const item=index233.get(i+1)
   // Only one record per group contributes to the outcome filters.
   const flags=[item.id===i+1?item.status:'Linked treatment']
   const paired=item.members.filter(id=>id!==i+1).concat(item.links)
   const links=paired.length?' · related '+paired.map(id=>'Light '+id).join(', '):''
   add('Light '+(i+1),deck,side+' · '+group,'Window',item.status+(status==='surface'?'':' · '+status)+links,flags,[+S,+S,+X,+X])
 }
 progress(rows,atlas,csv,add)
 // Keep the grouped access marker and the transverse door distinct.
 const byId=new Map(rows.map(row=>[row[0],row]))
 for(const [group,marker,room,X,S,branch,x,s,length] of csv('branches93')){
   const target=byId.get(room),bank=byId.get(group)
   const leaf=nav.leaves.find(d=>d.level==='l'&&d.family==='LowerLeaf'&&Math.hypot(d.x-x,d.s-s)<.001)
   if(!leaf||!target||!bank||target[1]!=='F'||bank[1]!=='F'||target[12])throw Error('Stale F Deck route '+room)
   const route=[room,+X,+S,+branch,+x,+s,+length]
   for(const row of [target,bank,byId.get(marker+'/1')].filter(Boolean)){
     if(!row[12]){
       row[12]=[]
       row[5].push('Tested second-class route')
     }
     row[12].push(route)
   }
 }
 return rows
}
