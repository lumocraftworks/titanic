import * as T from 'three'
import {load323} from './load323.js'
import {walk323,passage323} from './walk323.js'
const $=id=>document.getElementById(id)
async function get(name){
 const r=await fetch(name)
 if(!r.ok)throw Error('Study resource unavailable '+name)
 return r
}
const [data,model]=await Promise.all([
  get('trial.json').then(r=>r.json()),
  load323(name=>get(name).then(r=>r.arrayBuffer()))
]).catch(err=>{
 $('hint').textContent='The study could not load. Refresh to try again.'
 throw err
})
const {doors,room,clear,tick,advance}=walk323(data)
const scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true})
scene.add(model)
document.body.append(renderer.domElement)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
scene.background=new T.Color(0xa1bac5)
scene.add(new T.HemisphereLight(0xfff7e8,0xd5e4ee,2.1))
const light=new T.DirectionalLight(0xfff4db,1.3)
light.position.set(-6,12,8)
scene.add(light)
const lamp=new T.PointLight(0xfff4e0,.46,5,1.1)
scene.add(lamp)
const eye=new T.PerspectiveCamera(69,1,.035,110)
const top=new T.OrthographicCamera(-35,35,20,-20,.1,140)
top.up.set(-1,0,0)
top.position.set(0,55,52)
top.lookAt(0,-4,52)
const roof=scene.getObjectByName('Study323_ceiling')
const floor=scene.getObjectByName('Study323_floor')
const ray=new T.Raycaster()
scene.updateMatrixWorld(true)
const start={x:-5.8,s:51.6,yaw:0,pitch:-.09}
const p={...start}
const selector=$('jump'),keys=new Set()
const panels=new Map(Object.values(doors).map(d=>[d,scene.getObjectByName(d.id)]))
const group=label=>{
 const el=document.createElement('optgroup')
 el.label=label
 selector.append(el)
 return el
}
const views=group('Passages'),cabins=group('Cabin interiors'),ends=group('Compare locker heights'),entrances=group('Door approaches')
let blockedUntil=0
let map=true,seated=false,near=null,drag
import {stepsViews359} from './lining359.mjs'
const stops=[
 ...stepsViews359.map(v=>[v.label,v.x,v.s,v.yaw,0]),
 ['Cross passage · aft of casing',-6.44,85.05,Math.PI/2,-.13],
 ['Ladies’ lavatory · five stalls',1.108,83.999,0,-.193],
 ['Stewardess station',-4.593,83.836,-.674,-.31],
 ['Central bath · passage side',.42,86.9,-Math.PI/2,-.56],
 ['Bath by the cross passage',-2.498,82.325,1.205,-.63],
 ['Forward Grand · stair foot',.88,63.5,0],['Three lift gates',0,51.35,Math.PI],
 ['Enquiry counter',7,63.4,Math.PI/2],['Service cross passage',-4.4,50.0476,Math.PI/2],
 ['Grand screen · port',-5.8,51.6,0],['Grand screen · starboard',5.8,51.6,0],
 ['C-55 · table and mantel',11.68,66.57,-2.57,-.29],['C-62 · sitting room',-9.45,68.43,Math.PI*-.41,-.28],
 ['C-57 · bedroom',10.38,72.31,.39],['C-64 · bedroom',-10.38,72.31,-.39],
 ['C-57/59 · bath',11.61,74.852,Math.PI/2,-.52],['C-64/66 · bath',-11.61,74.852,-Math.PI/2,-.52],
 ['Three baths · crossing',-4.35,24.4444,Math.PI/2,-.15],
 ['Gentlemen’s lavatory',-.18,27.635,-2.56,-.29],
 ['Forward bath 1',-1.61,25.47,-2.33,-.66],
 ['Starboard return · C-39',6.12,57.3628,Math.PI/2],
 ['Forward crossing',0,20.787,-Math.PI/2],['Bath and C-39',7.77,57.36,Math.PI/2],
 ['Port singles',-7.4,61.935,-Math.PI/2],['Sitting room 62',-7.68,68.42,-Math.PI/2],
 ['Sitting room 55',7.68,68.42,Math.PI/2]]
const upper=scene.getObjectByName('Study323_screen')
$('locker').onclick=()=>{
 upper.visible=!upper.visible
 $('locker').textContent=upper.visible?'Try low lockers':'Try solid fronts'
 $('locker').setAttribute('aria-pressed',String(!upper.visible))
}
for(const [name,a,b,x] of data.fronts){
 const hand=Math.sign(x)
 stops.push(['L · '+name.split(' ')[0]+' '+((a+b)/2).toFixed(1)+' m',hand*10.65,(a+b)/2,hand*Math.PI/2])
}
for(const [n,...v] of stops){
 if(clear(v[0],v[1]))(n.startsWith('L ·')?ends:views).append(new Option(n,JSON.stringify(v)))
}
for(const [name,x,s,yaw] of data.starts)cabins.append(new Option(name,JSON.stringify([x,s,yaw,-.24])))
for(const [id,d] of Object.entries(doors)){
 const sign=d.side,ds=d.axis==='s'?sign:0,dx=sign-ds
 const n=room(d.x+.4*dx,d.s+.4*ds)
 const [a,b]=passage323(id,data)
 const x=b-.4*dx,s=a-.4*ds
 if(clear(x,s))entrances.append(new Option(id+' · '+n,JSON.stringify([x,s,Math.atan2(dx,-ds)])))
}
function resize(){
 renderer.setSize(innerWidth,innerHeight)
 const a=innerWidth/innerHeight
 eye.aspect=a
 eye.updateProjectionMatrix()
 top.top=Math.max(20,40/a)
 top.bottom=-top.top
 top.right=top.top*a
 top.left=-top.right
 top.updateProjectionMatrix()
}
addEventListener('resize',resize)
resize()
function mode(v){
 map=v
 roof.visible=!v
 $('map').textContent=v?'Walk':'Plan'
 $('pose').hidden=v
}
mode(true)
// A trial position is accepted only via the set of checked starts.
const requested=new URLSearchParams(location.search).get('cabin')
const entry=data.starts.find(([n])=>n===requested)
if(entry){
 const [name,x,s,yaw]=entry
 if(clear(x,s)&&room(x,s)===name){
   Object.assign(p,{x,s,yaw,pitch:-.24})
   mode(false)
 }
}
const ship=$('ship350')
let previousCabin=null
$('map').onclick=()=>mode(!map)
$('pose').onclick=()=>{seated=!seated;$('pose').textContent=seated?'Stand up':'Sit down'}
$('all').onclick=()=>{
 const opened=Object.values(doors).some(d=>d.target===0)
 for(const d of Object.values(doors))d.target=+opened
 labelDoors()
}
function labelDoors(){
 $('all').textContent=Object.values(doors).every(d=>d.target)?'Close all doors':'Open all doors'
}
function act(){
 if(!map&&near){near.target=1-near.target;labelDoors()}
}
$('action').onclick=act
selector.onchange=()=>{
 if(!selector.value)return
 blockedUntil=0
 const [x,s,yaw,pitch=-.09]=JSON.parse(selector.value)
 if(!clear(x,s)){
    blockedUntil=performance.now()+2600
    selector.value=''
    return
 }
 Object.assign(p,{x,s,yaw,pitch})
 selector.value=''
 selector.blur()
 mode(false)
}
addEventListener('keydown',e=>{
 if(e.target===selector)return
 if(e.code==='Space'&&!map){e.preventDefault();if(!e.repeat)$('pose').click()}
 if(e.code==='KeyE'&&!e.repeat)act()
 if(e.code==='KeyM'&&!e.repeat)mode(!map)
 keys.add(e.code)
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>{keys.clear();drag=null})
const canvas=renderer.domElement
canvas.onpointerdown=e=>{
 if(map){
   const q=new T.Vector3(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,0).unproject(top)
   if(clear(q.x,q.z)){p.x=q.x;p.s=q.z;mode(false)}
   return
 }
 canvas.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,move:e.pointerType==='touch'&&e.clientX<innerWidth*.45}
}
canvas.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(drag.move){drag.forward=T.MathUtils.clamp(-dy/68,-1,1);drag.right=T.MathUtils.clamp(dx/68,-1,1)}
 else{p.yaw+=dx*.005;p.pitch=T.MathUtils.clamp(p.pitch-dy*.005,-1.35,1.35);drag.x=e.clientX;drag.y=e.clientY}
}
canvas.onlostpointercapture=()=>drag=null
let last=performance.now()
function run(now){
 const dt=Math.min((now-last)/1000,.1)
 last=now
 const key=k=>Number(keys.has(k))
 if(!map){
   p.yaw+=(key('ArrowRight')-key('ArrowLeft'))*1.65*dt
   const f=key('KeyW')-key('KeyS')+key('ArrowUp')-key('ArrowDown')+(drag?.forward||0)
   const r=key('KeyD')-key('KeyA')+(drag?.right||0)
   const step=1.4*dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?6:1)/Math.max(1,Math.hypot(f,r))
   if(f||r)advance(p,step*(f*Math.sin(p.yaw)+r*Math.cos(p.yaw)),step*(-f*Math.cos(p.yaw)+r*Math.sin(p.yaw)))
 }
 tick(p,dt)
 let score=2.15
 near=null
 for(const d of Object.values(doors)){
   const m=panels.get(d)
   m.position.set(d.pose.x,d.z,d.pose.s)
   m.rotation.set(0,d.pose.angle,0)
   const dx=d.x-p.x,ds=d.s-p.s,distance=Math.hypot(dx,ds)
   if(distance<score&&dx*Math.sin(p.yaw)-ds*Math.cos(p.yaw)>distance*.45){near=d;score=distance}
 }
 if(!map){
   ray.set(new T.Vector3(p.x,1,p.s),new T.Vector3(0,-1,0))
   const h=ray.intersectObject(floor,false)[0]?.point.y??-4
   eye.position.set(p.x,h+(seated?1.15:1.65),p.s)
   eye.rotation.set(p.pitch,-p.yaw,0,'YXZ')
   lamp.position.copy(eye.position)
 }
 lamp.visible=!map
 const current=map?null:room(p.x,p.s)
 if(current!==previousCabin){
   previousCabin=current
   ship.hidden=!data.starts.some(([name])=>name===current)
   if(!ship.hidden){
     ship.href='../../explore/?start='+current.replace('-','')
     ship.textContent='Main ship · '+current
   }
 }
 $('where').textContent=map?'C Deck · Forward accommodation':(room(p.x,p.s)||'C Deck')+' · '+(seated?'1.15':'1.65')+' m'
 $('hint').textContent=now<blockedUntil?'Approach blocked. Wait for the door to finish moving.':map?'Bow right · Select clear floor or choose a view. C Deck only. Stairs and lifts are shown in section.':navigator.maxTouchPoints?'Drag left side to walk · Drag right side to look':'WASD to walk · Drag to look · E for doors · Shift for 6× · M for plan'
 $('action').hidden=map||!near
 if(near)$('action').textContent=(near.target?'Close ':'Open ')+near.id
 renderer.render(scene,map?top:eye)
 requestAnimationFrame(run)
}
requestAnimationFrame(run)
