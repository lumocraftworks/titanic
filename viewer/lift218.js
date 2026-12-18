// Waygood passenger lifts. Dimensions and nominal speed in study 218.
import * as T from 'three'
import {floor,clear,q} from './walk.js'

const first=['A','B','C','d','e'],second=['T','B','C','j','k','l']
export const cars218=[-1,0,1,2].map(j=>j===2?
 {name:'Second class',levels:second,x:0,s:161.5,dir:-1}:
 {name:['Port','Centre','Starboard'][j+1],levels:first,x:j*1.84,s:q.liftFront,dir:1})
const deck=k=>({T:'Boat',j:'D',k:'E',l:'F'}[k]||k.toUpperCase())
const ease=x=>x*x*(3-2*x)
const mix=(a,b,t)=>a+(b-a)*t
export const height218=(car,k)=>floor(car.x,-car.s,k)
const landing=(car,k)=>({x:car.x,y:-car.s+car.dir*(car.dir===1?.71:1.13),level:k})
export function near218(p){
 return cars218.find(c=>{
   const offset=(p.y+c.s)*c.dir,q=landing(c,p.level)
   return c.levels.includes(p.level)&&offset>.18&&offset<(c.dir===1?1.06:1.65)&&
     Math.abs(p.x-c.x)<.85&&clear(q.x,q.y,q.level)
 })
}
// The visitor occupies one car. Calling a different car after exiting is
// independent of the parked deck recorded for each of the other three.
export function ride218(car,from,parked=from){
 const h=k=>height218(car,k)
 let time=0,phase='call',at=parked,to=from,y=h(parked),gate=0,inside=0
 const enter=p=>{phase=p;time=0}
 const go=k=>{
   if(phase!=='choose'||!car.levels.includes(k))return false
   to=k;enter(k===at?'exit':'close');return true
 }
 function tick(dt,ready,pace=1,obstructed=false){
   if(!ready)return
   time+=dt
   const t=ease(Math.min(1,time/.8))
   if(phase==='call'||phase==='ride'){
     const delta=h(to)-y
     const speed=.508*pace // 100 ft/min, accelerated only at viewer request
     y+=Math.sign(delta)*Math.min(Math.abs(delta),dt*speed)
     if(Math.abs(h(to)-y)<.0001){at=to;y=h(at);enter('open')}
   }else if(phase==='open'){
     gate=t
     if(gate===1)enter(inside?'arrived':'board')
   }else if(phase==='enter'){
     inside=ease(Math.min(1,time/1.25))
     if(inside===1)enter('choose')
   }else if(phase==='close'||phase==='leave'){
     if(obstructed||inside>0&&inside<1){
       // Reverse the same eased path without a jump at the handoff.
       const elapsed=time-dt
       enter('open');time=Math.max(0,.8-elapsed);to=at;return
     }
     gate=1-t
     if(gate===0)enter(inside?'ride':'done')
   }else if(phase==='exit'){
     inside=1-ease(Math.min(1,time/1.25))
     if(!inside)enter('leave')
   }
 }
 return {car,go,tick,get phase(){return phase},get gate(){return gate},get y(){return y},
   get at(){return at},get to(){return to},get inside(){return inside},
   act(){
     if(phase==='close'||phase==='leave')tick(0,true,1,true)
     else if(phase==='board')enter('enter')
     else if(phase==='arrived')enter('exit')
     else if(phase==='choose')enter('exit')
   }}
}

function model(scene,renderer,c){
 const root=new T.Group(),cage=new T.Group(),landingGate=new T.Group(),shaft=new T.Group()
 root.name='passengerLift218'
 root.position.set(c.x,0,c.s)
 root.rotation.y=c.dir===1?0:Math.PI
 root.add(cage,landingGate,shaft)
 scene.add(root)
 const mats=[c.dir===1?0x72402c:0x956747,0x492e24,0xc3985c,0x453f3b,0x264347,0xe0dcc6,0x35302d,0xbad0d6].map((color,i)=>{
   const m=new T.MeshStandardMaterial({color,roughness:.59,metalness:i===2?.36:.02})
   if(i===7){m.transparent=true;m.opacity=.34;m.depthWrite=false}
   return m
 })
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,12)
 function box(parent,mat,x,y,z,w,h,d,g=cube){
   const o=new T.Mesh(g,mats[mat])
   o.scale.set(w,h,d);o.position.set(x,y,z);parent.add(o);return o
 }
 const W=1.6256,D=1.8288,H=2.1336
 box(cage,1,0,-.028,D/2,W,.065,D+.25)
 box(cage,7,0,H,D/2,W,.022,D)
 box(cage,0,0,H/2,D,W,H,.06)
 for(const side of [-1,1]){
   box(cage,0,side*W/2,H/2,D/2,.06,H,D)
   for(const z of [.16,.78,1.56])box(cage,1,side*.77,H/2,z,.04,H,.05)
   for(const y of [.10,.84,1.92]){
     box(cage,1,side*.76,y,D/2,.055,.065,D)
     box(cage,1,0,y,D-.05,W,.065,.055)
   }
   box(cage,2,side*.73,.91,1.04,.034,.034,1.2)
   box(cage,0,side*.72,1.04,.095,.18,2.08,.05)
   box(cage,1,side*.47,H,.91,.04,.05,D)
   box(cage,2,side*.46,1.05,D-.067,.024,1.87,.023)
   for(const x of [.19,.58])box(cage,1,side*x,.21,1.6,.065,.42,.075)
 }
 box(cage,4,0,.446,1.55,1.34,.105,.38)

 box(cage,2,0,H-.055,.94,.31,.07,.31,cylinder)
 box(cage,5,0,H-.11,.94,.23,.055,.23,cylinder)
 box(cage,3,0,H-.02,.38,.25,.025,.24)
 for(let i=-3;i<=3;i++)box(cage,2,0,H-.043,.38+i*.032,.23,.012,.009)
 box(cage,1,.58,1.12,.155,.155,.25,.11)
 box(cage,2,.58,1.14,.255,.027,.17,.033).rotation.x=.38
 // Two independent concertina screens. Gang the outer one only at alignment.
 function grille(parent,z){
   const g=new T.Group()
   parent.add(g);g.position.set(-.675,0,z)
   for(let i=0;i<=10;i++){
     box(g,3,i*.135,1.033,0,.021,2.058,.026)
     if(i%2)continue
     if(i<10)for(let n=0;n<4;n++)for(const j of [-1,1]){
       box(g,2,i*.135+.135,.285+n*.493,j*.012,.018,.56,.013).rotation.z=j*.501
     }
   }
   box(g,2,1.32,1.07,-.025,.031,.28,.04)
   return g
 }
 const inner=grille(cage,.058),outer=grille(landingGate,-.049)
 for(const side of [-1,1]){
   box(landingGate,1,.711*side,1.047,-.05,.069,2.1,.10)
   box(shaft,3,.715*side,0,-.135,.039,52,.05)
 }
 box(landingGate,2,0,.012,-.05,1.4,.024,.18)
 box(landingGate,1,0,2.114,-.05,1.47,.077,.16)
 box(shaft,6,0,0,-.22,1.68,52,.034)
 for(const level of c.levels)box(shaft,2,0,height218(c,level)+.065,-.167,1.6,.075,.025)
 // Cut the static gate and solid proxy only within the operating cage.
 // Limit the cut to the active height so adjoining landings remain sealed.
 const planes=[new T.Plane(new T.Vector3(1,0,0),-c.x-.813),
   new T.Plane(new T.Vector3(-1,0,0),c.x-.813),
   new T.Plane(new T.Vector3(0,0,-c.dir),c.dir*c.s-.14),
   new T.Plane(new T.Vector3(0,0,c.dir),-c.dir*c.s-1.86),
   new T.Plane(new T.Vector3(0,1,0)),new T.Plane(new T.Vector3(0,-1,0))]
 const clipped=new Map(),enabled=renderer.localClippingEnabled
 renderer.localClippingEnabled=true
 function trim(){
   for(const child of scene.children)if(child!==root)child.traverse(o=>{
     if(!o.isMesh)return
     const m=o.material
     if(!m||m.isShaderMaterial||Array.isArray(m)||clipped.has(m)||m.clippingPlanes)return
     clipped.set(m,m.clipIntersection)
     m.clipIntersection=true;m.clippingPlanes=planes;m.needsUpdate=true
   })
 }
 return {
   sync(r){
     const h=r.phase==='call'?height218(c,r.to):r.y
     trim()
     planes[4].constant=-h-2.137;planes[5].constant=h-.045
     cage.position.y=r.y;landingGate.position.y=h;shaft.position.y=0
     const moving=r.phase==='ride'
     planes[2].constant=c.dir*c.s-(moving?.31:.14)
     shaft.visible=moving
     landingGate.visible=!moving
     // Present a solid return between the lift and the trunk when called empty.
     cage.visible=r.phase!=='call'
     inner.scale.x=outer.scale.x=1-.93*r.gate
   },
   dispose(){
     root.removeFromParent()
     for(const [m,v] of clipped){m.clippingPlanes=null;m.clipIntersection=v;m.needsUpdate=true}
     renderer.localClippingEnabled=enabled
     cube.dispose();cylinder.dispose();mats.forEach(m=>m.dispose())
   }
 }
}

export function passengerLifts(scene,renderer,pos,release,turn){
 const panel=document.createElement('div')
 panel.id='lift218'
 panel.style.cssText='position:fixed;left:50%;bottom:26%;transform:translateX(-50%);display:flex;gap:4px;align-items:center;justify-content:center;flex-wrap:wrap;max-width:94vw;width:max-content;padding:6px 9px;border-radius:16px;background:#0c283bf0;color:white;font:13px system-ui;z-index:3'
 panel.setAttribute('aria-label','Passenger lift')
 document.body.append(panel)
 let ride,car,geometry,loaded=false,paused=false,cached='',atLanding
 const parked=new Map(),commands=new Map()
 function reset(){
   geometry?.dispose()
   geometry=ride=car=null
   commands.clear();panel.style.display='none';cached=''
 }
 function control(text,code,act){
   const b=document.createElement('button')
   b.textContent=text;b.title=code.replace('Digit','').replace('Key','')
   b.style.cssText='padding:9px 11px;min-height:42px;min-width:42px;background:#ffe2ae;color:#102633'
   b.onclick=()=>{if(!paused){act();release();b.blur();show()}}
   commands.set(code,b)
   panel.append(b)
 }
 function call(){
   if(!loaded||!car||ride||car!==near218(pos))return
   atLanding=landing(car,pos.level)
   ride=ride218(car,pos.level,parked.get(car))
   geometry=model(scene,renderer,car)
   turn(car.dir===1?Math.PI:0)
   geometry.sync(ride)
 }
 function show(){
   const phase=ride?.phase||'idle'
   const key=[car?.name,pos.level,phase,paused,loaded].join('/')
   if(key===cached)return
   commands.clear();panel.replaceChildren();cached=key
   panel.style.display=!car||paused||!loaded?'none':'flex'
   if(!car||paused||!loaded)return
   const current=deck(pos.level)
   const label=t=>{const span=document.createElement('span');span.textContent=t;panel.append(span)}
   if(!ride){control('Call lift · '+car.name,'KeyE',call);return}
   if(phase==='choose'){
     label('Deck')
     car.levels.forEach((k,i)=>{
       if(k!==ride.at)control((i+1)+' · '+deck(k),'Digit'+(i+1),()=>ride.go(k))
     })
     control('Exit · '+current,'KeyE',()=>ride.act())
   }else if(phase==='board'||phase==='arrived'){
     control(phase==='board'?'Board lift':'Exit · '+current,'KeyE',()=>ride.act())
   }else if(phase==='close'||phase==='leave'){
     control('Reopen gates','KeyE',()=>ride.act())
   }else if(phase==='ride')label(current+' → '+deck(ride.to))
   else label(({open:'Opening gates',call:'Calling lift',enter:'Boarding',exit:'Leaving lift'})[phase]||current)
 }
 window.addEventListener('keydown',e=>{
   if(paused||!car||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||document.querySelector('dialog[open]'))return
   const b=commands.get(e.code)
   if(!b&&!(ride&&/^Digit[0-9]$/.test(e.code)))return
   e.stopImmediatePropagation();e.preventDefault()
   if(b&&!e.repeat)b.click()
 },true)
 reset()
 return {
   reset,
   get active(){return !!ride},
   get hint(){return car?(ride?.phase==='choose'?'Select a numbered deck or exit here':'Lift · E or tap the control') : ''},
   loadingHeight(eye){return ride&&ride.phase==='ride'?height218(car,ride.to)+eye:undefined},
   ready(value){loaded=value},
   step(dt,away,dialog){
     paused=!!dialog
     if(away){if(car)reset();return}
     if(!ride)car=near218(pos)
     else if(!paused){
       const was=ride.phase
       const speed=Number(document.getElementById('speed')?.textContent.match(/[136]/)?.[0])||1
       ride.tick(dt,loaded,speed)
       if(was==='enter'&&ride.phase==='choose')turn((car.dir===1?0:Math.PI)+.34)
       if(ride.phase==='open'&&ride.at!==pos.level){
         atLanding=landing(car,ride.at)
         Object.assign(pos,atLanding)
       }
       if(ride.phase==='done'){
         parked.set(car,ride.at);Object.assign(pos,atLanding)
         reset();release();return
       }
       geometry.sync(ride)
     }
     show()
   },
   camera(camera,eye){
     if(!ride)return
     const t=ride.inside
     camera.position.set(mix(pos.x,car.x,t),eye+mix(floor(pos.x,pos.y,pos.level),ride.y,t),
       mix(-pos.y,car.s+car.dir*1.015,t))
   }
 }
}
