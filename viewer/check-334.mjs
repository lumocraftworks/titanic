// Reconstruct the 331/332 boundary in plan. No changes to navigation or meshes.
import {execFileSync} from 'node:child_process'
import {routes332} from './routes332.js'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const raw=path=>readFileSync(path,'utf8')
const nav=JSON.parse(raw('dist/form/routes.json'))
const csv=name=>raw('docs/spaces/'+name+'.csv').trim().split('\n').slice(1).map(r=>r.split(','))
const ink=csv('d291-lights'),print=csv('d291'),glass=csv('windows28'),access=csv('access')
const close=(a,b)=>Math.abs(a-b)<1e-5
const mean=a=>a.reduce((x,y)=>x+y)/a.length
const station=r=>+r[8],fore=r=>station(r)-r[4]/2
const route=id=>access.find(r=>r[0]===id&&r[7]==='D')
const rect=(a,b,l,r)=>nav.obstacles.some(([d,u,v,x,y])=>d==='d'&&close(a,u)&&close(b,v)&&close(l,x)&&close(r,y))
const [,, , , ,turn]=nav.stairs.find(([flight,level])=>flight==='Grand forward'&&level==='d')
const gate=53.4
assert(rect(gate,55.6,-3.05,3.05)&&close(turn,57.76))
// Photo 6 crop (840,1790) 780 x 440. Plate reference via studies 270/291.
const byLift=u=>gate+(1256-u)*(turn-gate)/(1256-1005)
const plate=92.06+(3405.69-4454)*.9144/22.08461
// Evaluate the unmodified fitting generator on independent copies. This does
// not require Blender and writes no viewer assets.
const trial=48.69
const rooms=nav.tandem331.filter(r=>r[2]>44.9)
assert.equal(rooms.length,4)
const furniture=JSON.parse(execFileSync('python3',['-B','-c',`
import json,sys
sys.path.insert(0,'exterior')
from berths332 import layout
rooms,axes=json.load(sys.stdin)
fits={}
for axis in axes:
    for room in rooms: room[3]=axis-.05
    n=dict(tandem331=rooms,obstacles=[])
    layout(n)
    fits[str(axis)]=n['fit332']
print(json.dumps(fits))
`],{input:JSON.stringify([rooms,[48,plate,48.9,trial]])}))
for(const row of furniture[trial]){
 const current=nav.fit332.find(r=>r[0]===row[0]&&r[1]===row[1]&&close(r[2],row[2])&&close(r[3],row[3]))
 assert(current&&close(current[4],row[4])&&close(current[5],row[5]))
}
const proposed={...nav,tandem331:rooms.map(r=>r.with(3,trial-.05)),fit332:furniture[trial]}
const paths=routes332(proposed)
assert.equal(paths.length,26)
const gap=(x,s,[,,X,S,w,d])=>Math.hypot(Math.max(0,Math.abs(x-X)-w/2),Math.max(0,Math.abs(s-S)-d/2))
let minSwing=Infinity,minGap=Infinity
for(const [name,,a,b,l,r,wall,door,width,,hinge] of proposed.tandem331){
 const pieces=proposed.fit332.filter(row=>row[0]===name)
 for(const [i,item] of pieces.entries()){
   const [,kind,x,s,w,d]=item
   assert(x-w/2>l&&x+w/2<r&&s-d/2>a&&s+d/2<b)
   for(const [,,X,S,W,D] of pieces.slice(0,i))assert(Math.abs(x-X)>(W+w)/2||Math.abs(s-S)>(D+d)/2)
   // Study 332 leaf, at one-degree and 10 mm intervals.
   for(let degree=0;degree<=90;degree++)for(let p=0;p<=80;p++){
     const theta=degree*Math.PI/180,t=width*p/80
     minSwing=Math.min(minSwing,gap(door+hinge*(t*Math.cos(theta)-width/2),wall+t*Math.sin(theta),item)
       -(kind!=='Berth 3'&&t>=.585&&t<=.736?.096:.04))
   }
 }
}
for(const [i,path] of paths.entries()){
 const item=proposed.fit332.filter(r=>r[1]!=='Return')[i]
 const room=proposed.tandem331.find(r=>r[0]===item[0])
 const [name,,a,b,l,r]=room
 assert(gap(...path.at(-1).slice(0,2),item)<.62)
 for(let j=1;j<path.length;j++){
   const [x,s]=path[j-1],[X,S]=path[j]
   const count=Math.ceil(Math.hypot(X-x,S-s)*100)
   for(let k=0;k<=count;k++){
     const u=x+(X-x)*k/count,v=s+(S-s)*k/count
     minGap=Math.min(minGap,u-l,r-u,v-a,b-v,...proposed.fit332.filter(f=>f[0]===name).map(f=>gap(u,v,f)))
   }
 }
}
assert(minSwing>0&&minGap>.21,[minSwing,minGap])
const rows=['side,inner,outer,wall_u,window28,light_u,light_m,registration,wall_axis_m,clear_length_m,cabin_ring_margin_m,lip_margin_m,wing_overlap_m2,central_overlap_m2,shell_door_gap_m,screen_gap_m,lift_gap_m,stair_gap_m,return_margin_if_relaid_m']
const controls=[]
for(const side of ['P','S']){
 const p=side==='P',sign=p?-1:1
 const pts=ink.filter(r=>r[0]===side&&r[6]==='ink').map(([,id,a,b,,s])=>({id:+id,u:(+a+ +b)/2,s:+s}))
 const U=mean(pts.map(t=>t.u)),S=mean(pts.map(t=>t.s))
 const slope=mean(pts.map(t=>(t.u-U)*(t.s-S)))/mean(pts.map(t=>(t.u-U)**2))
 const shell=u=>S+slope*(u-U)
 const [last,next]=pts
 const [,h,s,,,,,D]=glass[last.id-1]
 assert(h[0].toUpperCase()===side&&+s===last.s&&last.id===(p?540:543))
 const pair=nav.tandem331.filter(r=>r[1]===side+'1'&&r[2]>44.9)
 const [inner,outer]=pair.map(r=>r[0])
 assert.deepEqual([inner,outer],p?['D-34','D-36']:['D-35','D-37'])
 const u=+print.find(r=>r[0]===outer)[3]
 const local=last.s+(last.u-u)*(last.s-next.s)/(next.u-last.u)
 assert(last.u>u&&+print.find(r=>r[0]===inner)[3]===u)
 const screenGap=t=>{
   const f=furniture[t].find(r=>r[0]===outer&&r[1]==='Return')
   assert(close(Math.abs(f[2])+f[4]/2,13.43))
   return last.s-.337-f[3]-f[5]/2
 }
 assert(screenGap(48.9)<0&&screenGap(trial)>.052)
 const wall=48 // Preserve the original study in the comparison table.
 assert(pair.every(r=>close(r[2],45.025)&&close(r[3],trial-.05)))
 const mouth=route(p?'X1226':'X699'),door=route(p?'X950':'X984'),screen=route(p?'X350':'X353')
 const stair=route(p?'X050':'X051')
 assert(close(station(mouth),trial)&&close(fore(stair),55.6)&&close(fore(screen),55.825))
 const lane=Math.abs(+mouth[9])+mouth[4]/2
 const cabin=nav.areas.find(([d,a,b,l,r])=>d==='d'&&close(a,pair[0][6])&&close(b,trial)&&close(p?l:r,sign*13.45))
 const edge=Math.abs(cabin[p?4:3])
 assert(close(edge-lane,.04))
 const sideWall=(a,b,l,r)=>rect(a,b,...[l*sign,r*sign].sort((x,y)=>x-y))
 assert(sideWall(trial-.05,trial+.05,lane,13.45))
 assert(sideWall(52.94,fore(screen),7.55,7.65)&&sideWall(trial,107.436,13.29,13.39))
 const trials={current:wall,gate_turn:byLift(u),two_lights:local,plate,all_lights:shell(u),wide:48.9,trial}
 for(const [key,t] of Object.entries(trials)){
   const delta=Math.max(0,t-wall),end=t+.05
   const ring=t-.05-last.s-.337,lip=t-.05-last.s-1.14*.31*D
   assert.equal(ring>0,!['current','gate_turn'].includes(key))
   if(key==='trial')assert(ring>.052&&fore(door)-end>2&&gate-end>4.6)
   const numbers=[t,t-.05-pair[0][2],ring,lip,delta*(13.34-7.6),delta*(7.6-edge),
     fore(door)-end,fore(screen)-end,gate-end,fore(stair)-end]
   rows.push([side,inner,outer,u,last.id,last.u,last.s,key,...numbers.map(a=>a.toFixed(3)),furniture[t]?screenGap(t).toFixed(3):''].join(','))
 }
 controls.push({sign,pair,edge,last,mouth,door,screen})
}
const publish=(path,data)=>{
 if(process.argv.includes('--write'))writeFileSync(path,data)
 assert.equal(raw(path),data,path)
}
publish('docs/spaces/return334.csv',rows.join('\n')+'\n')

// Plan and enlarged sections along the two outboard linings.
const blue='#183753',green='#006757',red='#ad3b24',pale='#ecf2f6',white='#ffffff'
const svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 930" role="img" aria-labelledby="title desc">',
 '<title id="title">D Deck, the boundary between the cabins and the forward entrance</title>',
 '<desc id="desc">The proposed cabin boundary moves aft 690 millimetres. Two existing lights then face the cabins. Enlargements show the projected gaps between each circular frame, the dressing return and the end wall.</desc>',
 '<style>text{font-family:Arial,Helvetica,sans-serif;fill:'+blue+'}</style>']
function box(x,y,w,h,fill){svg.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`)}
function label(x,y,text,size=16,color=blue,anchor='middle',weight=500){
 svg.push(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" style="fill:${color}">${text}</text>`)
}
function line(a,b,c,d,color=blue,w=2,dash='none'){
 svg.push(`<path d="M${a} ${b} L${c} ${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}"/>`)
}
const X=x=>580+35*x,Y=s=>185+35*(s-45)
const area=(l,r,a,b,fill)=>box(X(l),Y(a),35*(r-l),35*(b-a),fill)
box(0,0,1160,930,white)
label(48,47,'D Deck   /   Where should the cabins end?',32,blue,'start',700)
label(48,79,'Study 334   ·   Fit trial only   ·   Stations in metres aft of the forecastle break   ·   Bow up',18,blue,'start')
line(49,112,100,112,red,3,'7 4')
label(112,118,'Existing wall 48.00',17,red,'start')
line(352,112,401,112,green,4)
label(413,118,'Trial wall 48.69',17,green,'start')
box(655,103,40,18,'#a8ddd3')
label(705,118,'Proposed extension',17,blue,'start')
line(956,112,1026,112,blue,4)
label(1036,118,'2 m',17,blue,'start')
for(const s of [45,46,48,50,52,54,56]){
 label(70,Y(s)+5,s.toFixed(0),15,blue,'end')
 line(78,Y(s),88,Y(s))
}
for(const {sign:k,pair,edge,last,mouth,door,screen} of controls){
 const x=a=>X(k*a),mid=x(10.52)
 label(mid,165,k<0?'PORT':'STARBOARD',16,blue,'middle',700)
 for(const [name,,a,,l,r] of pair){
   area(l,r,a,48,pale)
   label(X((l+r)/2),Y(46.4)+5,name,17,blue,'middle',700)
   for(const z of [l,r])line(X(z),Y(a),X(z),Y(48),blue,1.5)
 }
 area(...[k*edge,k*13.45].sort((a,b)=>a-b),48,trial,'#a8ddd3')
 line(x(edge),Y(48),x(13.45),Y(48),red,3,'7 4')
 line(x(edge),Y(trial),x(13.45),Y(trial),green,4)
 line(x(13.45),Y(trial),x(13.34),Y(trial))
 line(x(13.34),Y(trial),x(13.34),Y(57.76))
 line(x(7.6),Y(trial),x(7.6),Y(fore(screen)))
 for(const s of [46.4,last.s]){
   svg.push(`<circle cx="${x(13.45)}" cy="${Y(s)}" r="7" stroke="white" stroke-width="2" fill="${green}"/>`)
 }
 label(x(11.88),Y(48.42),last.id+' · '+last.s.toFixed(2),14,green,'middle',700)
 line(x(6.06),Y(45.2),x(6.06),Y(50.18),green,2,'5 4')
 label(x(6.06),Y(50.75),mouth[0],15,green)
 const after=route(k<0?'X951':'X985')
 for(const d of [door,after]){
   line(x(13.86),Y(fore(d)),x(13.86),Y(fore(d)+Number(d[4])),blue,7)
   label(x(12.23),Y(station(d))+.2,d[0],15)
   label(x(12.23),Y(station(d))+18,station(d).toFixed(2),14)
 }
 label(x(9.9),Y(53.45),'Gangway',17,blue,'middle',700)
 label(x(9.9),Y(54.02),'entrance',17)
 line(x(7.6),Y(fore(screen)),x(8.725),Y(fore(screen)),blue,3)
 label(x(7.6),Y(57.11),screen[0],15)
 label(x(4.86),Y(57.11),k<0?'X050':'X051',15)
}
area(-5.51,5.42,45,48,pale)
label(580,Y(46.25),'Central block',17)
label(580,Y(46.95),'internal divisions omitted',14)
line(X(-5.55),Y(48),X(5.46),Y(48),blue)
label(580,Y(50.3),'Forward Grand entrance',21,blue,'middle',700)
label(580,Y(51.14),'Gate and stair stay fixed',16)
area(-3.05,3.05,gate,55.6,blue)
label(580,Y(54.62),'Lift gates 53.40',18,white)
area(-3.05,3.05,55.6,57.76,pale)
label(580,Y(56.85),'Stair returns',17)
line(X(-1.35),Y(turn),X(1.35),Y(turn))
box(0,660,1160,270,pale)
label(48,699,'At the cabin lining   /   674 mm outside diameter',23,blue,'start',700)
label(48,729,'Station increases to the right. Gaps are projected along the lining, from the outside of the frame.',17,blue,'start')
for(const {last,sign} of controls){
 const left=sign<0?65:620
 const x=s=>left+(s-47.68)*410
 const a=last.s-.337,b=last.s+.337
 const f=furniture[trial].find(r=>r[0]===(sign<0?'D-36':'D-37')&&r[1]==='Return')
 const end=f[3]+f[5]/2
 label(left,769,f[0]+'  ·  light '+last.id+' at '+last.s.toFixed(2)+' m',18,blue,'start',700)
 box(x(end-f[5]),787,f[5]*410,36,blue)
 box(x(a),787,410*.674,36,green)
 label(x(last.s),811,'Frame',16,white)
 box(x(trial-.05),787,.10*410,36,blue)
 for(const [u,v] of [[end,a],[b,trial-.05]]){
   const mid=x((u+v)/2)
   line(mid,810,mid,841,red,1.7)
   label(mid,862,Math.round(1000*(v-u))+' mm',17,red,'middle',700)
 }
 label(left,903,'Dressing return',16,blue,'start')
 label(x(trial+.05),903,'Cabin wall',16,blue,'end')
}
svg.push('</svg>')
publish('docs/plan-334.svg',svg.join('\n')+'\n')
console.log('334 · 14 wall fits ·',paths.length,'furniture paths · min swing and path gaps (m)',minSwing.toFixed(3),minGap.toFixed(3))

// Optional baseline. Probe the existing gangway slab under the projected rooms.
// Do not treat a light collar or the deck below as a floor.
if(process.argv.includes('--mesh')){
 const {floor}=await import('./walk.js')
 const {DoubleSide,Vector3,Raycaster}=await import('three')
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
 const {MeshBVH,acceleratedRaycast}=await import('three-mesh-bvh')
 const objects=[]
 for(const file of ['shell','bridge','fine-bridge']){
   const data=readFileSync('dist/form/'+file+'.glb')
   const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
   scene.updateMatrixWorld(true)
   scene.traverse(o=>{
     if(!o.isMesh||o.userData.name!=='shell.deck')return
     o.geometry.computeBoundingBox()
     const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
     if(b.max.z<48||b.min.z>trial||b.min.y>-2||b.max.y< -10)return
     o.geometry.boundsTree=new MeshBVH(o.geometry)
     o.material.side=DoubleSide
     o.raycast=acceleratedRaycast
     objects.push(o)
   })
 }
 let supported=0,head=Infinity
 for(const k of [-1,1])for(const s of [48.16,48.275,48.405,48.545,48.635]){
   for(const distance of [7.1,7.4,7.8,9.41,10.4,12.4,13.19,13.44]){
     const x=k*distance,origin=new Vector3(x,floor(x,-s,'d')+.15,s)
     // At 13.44 m the lower ring can be above the ray origin. Find
     // the structural soffit there, outside the visitor corridor.
     const cast=dy=>new Raycaster(origin,new Vector3(0,dy,0),dy>0&&distance===13.44?2.5:0,dy<0?.25:4).intersectObjects(objects,false)[0]
     const down=cast(-1),up=cast(1)
     assert(down&&Math.abs(down.distance-.15)<.007&&up&&up.distance+.15>2.9,[x,s,down?.distance,up?.distance])
     head=Math.min(head,up.distance+.15)
     supported++
   }
 }
 console.log('Slab samples',supported,'· minimum structural overhead (m)',head.toFixed(3))
}
