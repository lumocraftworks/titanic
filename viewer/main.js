import {plantRegion} from './sections.js'
import {comparison350} from './compare350.js'
import {locationMenu,locationLink,readLocation,walkLink,readWalk} from './location.js'
import {departure as walkStart,instruction,stepRoute} from './promenade.js'
import {evidence,showEvidence} from './evidence.js'
import {cutaway,cutawayTitle,workingPassage} from './escape52.js'
import {sectionViewer} from './section52.js'
import {dashboard} from './dashboard65.js'
import {destinations} from './destinations.js'
import {lighting} from './lighting.js'
import {streamReport228,bindReport228} from './report228.js'
import {comments} from './comments.js'
import {touchControls} from './touch.js'
import * as T from 'three'
import {passengerLifts} from './lift218.js'
import {mirrorPool} from './mirror220.js'
import {stream} from './stream.js'
import {doorSystem} from './doors.js'
import {clear,useDoorCollision,q,escapeAt,platformDeck} from './walk.js'
import {eye488} from './headroom488.js'
import {stepLift225,p,nav,views,floor,zone,walk,clamp,ladder,ladderTrip,travelSpeed,guidance,shortcuts,forwardCode,forwardRoom,houseRoom} from './walk.js'
const $=id=>document.getElementById(id)
async function init(){
 if(navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch')
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
 const canvas=renderer.domElement
 document.body.prepend(canvas)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=true
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1,.035,3500)
 camera.rotation.order='YXZ'
 let scale=Math.min(devicePixelRatio,1.65)
 // CSS tracks the dynamic viewport as Safari's bars expand and collapse.
 // Size the drawing buffer to the actual canvas without adding inline CSS.
 function resize(){
   const width=canvas.clientWidth,height=canvas.clientHeight
   if(!width||!height)return
   if(renderer.getPixelRatio()!==scale)renderer.setPixelRatio(scale)
   if(canvas.width!==Math.floor(width*scale)||canvas.height!==Math.floor(height*scale)){
     renderer.setSize(width,height,false)
   }
   camera.aspect=width/height
   camera.updateProjectionMatrix()
 }
 resize()
 new ResizeObserver(resize).observe(canvas)
 window.addEventListener('pageshow',resize)
 scene.fog=new T.FogExp2(0xc5dde5,.0015)
 const sky=new T.Mesh(new T.SphereGeometry(2350,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 ray;
 void main(){
 vec3 d=normalize(ray);
 float h=pow(clamp(d.y,0.,1.),.54);
 vec3 c=mix(vec3(.86,.91,.9),vec3(.052,.295,.59),min(1.,h*1.4));
 c+=vec3(.9,.71,.43)*pow(max(0.,dot(d,normalize(vec3(-.85,.74,.65)))),16.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 scene.add(sky)
 // The ocean ends at the shell. Local shape Y becomes negative station after rotation.
 const ocean=new T.Shape([[-2100,-2100],[-2100,2100],[2100,2100],[2100,-2100]].map(([x,y])=>new T.Vector2(x,y)))
 const ring=p.waterline.map(([x,y])=>new T.Vector2(x,y))
 ocean.holes.push(new T.Path([...ring,...ring.slice(1,-1).reverse().map(v=>new T.Vector2(-v.x,v.y))]))
 const sea=new T.Mesh(new T.ShapeGeometry(ocean),new T.ShaderMaterial({
 vertexShader:`varying vec3 pos;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
 fragmentShader:`varying vec3 pos;
 float hash(vec2 a){return fract(sin(dot(mod(a,1000.),vec2(73.47,17.84)))*7821.33);}
 float noise(vec2 a){vec2 u=fract(a);u=u*u*(3.-2.*u);vec2 b=floor(a);
 return mix(mix(hash(b),hash(b+vec2(1,0)),u.x),mix(hash(b+vec2(0,1)),hash(b+vec2(1)),u.x),u.y);}
 void main(){
 vec3 d=normalize(pos-cameraPosition);float dist=distance(cameraPosition,pos);
 vec2 q=pos.xz*vec2(.43,1.75);
 float waves=.55*noise(q)+.3*noise(q*2.5)+.15*noise(q*7.);
 vec3 c=mix(vec3(.012,.079,.13),vec3(.118,.38,.49),waves);
 c+=vec3(.85,.89,.92)*smoothstep(.69,.88,waves)*exp(-dist*.006);
 c=mix(c,vec3(.31,.54,.65),smoothstep(45.,770.,dist));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 sea.rotation.x=-Math.PI/2;sea.position.y=q.water;scene.add(sea)
 const skyLight=new T.HemisphereLight(0xe0f0ff,0xb3a187,1.58)
 scene.add(skyLight)
 const sun=new T.DirectionalLight(0xffebcf,2.22)
 sun.position.set(-30,31,32);sun.target.position.z=-10
 Object.assign(sun.shadow.camera,{left:-30,right:30,top:31,bottom:-31,near:.5,far:110})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;sun.shadow.bias=-.00035
 sun.castShadow=true;scene.add(sun,sun.target)
 const lights=lighting(scene,renderer,skyLight,sun)
 const params=new URLSearchParams(location.search)
 const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
 useDoorCollision(doors.blocks)
 let target,stepClearUntil=0
 const action=$('doorAction'),direction=new T.Vector3()
 action.onclick=()=>{
   if(overview){
     const open=doors.leaves.some(d=>!d.open)
     for(const d of doors.leaves)doors.set(d,open)
   }else if(target)stepClearUntil=doors.set(target,!target.open,camera.position)?0:performance.now()+1200
   action.blur()
 }
 const manager=await stream(scene,renderer,{doors,stairs:nav.stairs,floor,lowerWire:params.get('wires')!=='1',covered:params.get('boats')!=='open'})
 function add(geo,mat,x,y,z,parent=scene){
  const obj=new T.Mesh(geo,mat)
  obj.position.set(x,z,-y);obj.castShadow=obj.receiveShadow=true
  parent.add(obj);return obj
 }
 const paint=color=>new T.MeshStandardMaterial({color,roughness:.85})
 const iron=paint(0x3b5260),ivory=paint(0xeee6cf)
 const people=new T.Group(); scene.add(people)
 for(const [x,y] of [[-5.9,19],[6.6,7],[-7,-8],[9,-47],[-8,-109],[5,-204]]){
   const z=floor(x,y,y< -199?"P":y< -20?"T":"W")
   for(const side of [-1,1]){
    add(new T.CapsuleGeometry(.09,.76,4,10),iron,x+side*.105,y,z+.47,people)
    add(new T.CapsuleGeometry(.065,.5,4,10),ivory,x+side*.236,y,z+1.13,people)
   }
   add(new T.CylinderGeometry(.22,.165,.64,14),ivory,x,y,z+1.15,people)
   add(new T.SphereGeometry(.135,16,12),ivory,x,y,z+1.605,people)
 }
 function figures(){
   $('figures').textContent=(people.visible?'Hide':'Show')+' 1.74 m scale figures'
   renderer.shadowMap.needsUpdate=true
 }
 figures()
 $('figures').onclick=()=>{people.visible=!people.visible;figures()}
 const pos={},keys=new Set()
 const mirrors=mirrorPool(scene,nav.mirrors220,manager,renderer,nav,doors)
 const renderSection=sectionViewer()
 let climb=null
 let yaw,pitch,eye,standing,drag,locked=false,overview=false,range=208,shadowAt=-999
 let start=performance.now(),frames=0,slow=0,fast=0,compact=false
 function metrics(now){
   frames++
   if(now-start<1000)return
   const ms=(now-start)/frames
   frames=0;start=now
   slow=ms>32?slow+1:0;fast=ms<19?fast+1:0
   if(slow>=3||fast>=8){
     const before=scale
     scale=clamp(scale+(slow>=3?-.2:.1),.75,Math.min(devicePixelRatio,1.65))
     if(before!==scale)resize()
     compact=scale<1
     slow=fast=0
   }
   const info=renderer.info
   $('stats').textContent=[
     Math.round(1000/ms)+' fps   '+ms.toFixed(1)+' ms   '+scale.toFixed(2)+'×',
     info.render.calls+' draws   '+info.render.triangles.toLocaleString()+' triangles',
     info.memory.geometries+' geometries   '+info.memory.textures+' textures',
     (manager.bytes/1048576).toFixed(2)+' MiB processed   '+manager.unloaded+' evictions',
     'Active · shell '+Array.from(manager.live.keys()).join(' '),
     manager.pending.size?'Loading · '+Array.from(manager.pending.keys()).join(' '):''
   ].filter(Boolean).join('\n')
 }
 $('monitor').onclick=()=>$('stats').toggleAttribute('hidden')
 function zoom(factor,pointer){
   // Panning changes targetX, but the preset still determines the near limit.
   const minimum=angles[study]?.[5] ? 1.4 : 3
   const next=clamp(range*factor,minimum,520)
   if(pointer&&!locked&&next!==range){
     // Shift the orbit centre by the part of the pointer offset lost to zoom.
     // Use the clamped ratio so hitting a zoom limit never causes drift.
     const rect=canvas.getBoundingClientRect()
     const shift=next/range-1
     pan((pointer.clientX-rect.left-rect.width/2)*shift,
         (pointer.clientY-rect.top-rect.height/2)*shift)
   }
   range=next
 }
 canvas.onwheel=e=>{
   if(!overview)return
   e.preventDefault()
   zoom(Math.exp(e.deltaY*.001),e)
 }
 let previousPlace,previousDoor,record
 const basis=$('basis')
 basis.title='Review evidence (Shift + R)'
 basis.onclick=()=>{if(record)showEvidence(record)}
 const dialog=()=>document.querySelector('dialog[open]')
 function pose(up){
   standing=up
   $('stand').textContent=up?'Sit down':'Stand up'
   $('pose').textContent=(up?'Standing · ':'Seated · ')+(up?p.standing:p.seated).toFixed(2)+' m'
 }
 const parallel=new T.OrthographicCamera(-1,1,1,-1,.01,3500)
 let targetX=0,focus=96,elevation=0,profile=false,departure=false,portBow=false
 // Browne comparison centred on the calibrated optical axis.
 const [bx,bs,eyeOffset,az,tilt,bank,lens]=q.browne
 const distance=7
 let browne=false,gallery=false,study
 // Camera and aim point in browser world space. Last column is vertical field of view.
 const photos={
   Screen:[-11.9,floor(-11.9,-34,'A')+1.6,34,-11.1,floor(-11.1,-42,'A')+1.38,42,61],
   Cradles:[-8.9,floor(-8.9,-39,'T')+1.14,39,-11.2,floor(-11.2,-42,'T')+.74,42,61],
   Collapsible:[8.8,floor(8.8,-28.4,'T')+1.14,28.4,11.93,floor(11.93,-30.89,'T')+.44,30.89,61],
   AftHall:[11.85,floor(11.85,-127.32,'A')+1.54,127.32,8.4,floor(8.4,-130.5,'A')+1.4,130.5,61],
   AftCourt:[2.82,floor(2.82,-177.1,'A')+1.5,177.1,2.18,floor(2,-164.6,'A')+1.95,164.6,38],
   Spedden:[-5.44,floor(-5.44,-166.5,'A')+1.38,166.5,3.8,floor(2,-166,'A')+1.04,166,42],
   Gym:[11.99262,5.34729,79.9538,9.76086,5.10525,70.20903,46.73041],
   WingCab:[8.82,floor(8.82,-q.wingCab,'T')+1.39,q.wingCab,13.22,floor(13.22,-q.wingCab,'T')+1.21,q.wingCab,45],
   ForeSheer:[30,-3.5,-3,12.4,-2,7.62,34],
   AftSheer:[-31,-3.5,201,-13,-2,191,34],
   BowWell:[11.94,floor(11.94,-19.85,'A')+1.6,19.85,10.6,floor(10.6,1,'W')-1.45,-1,42],
   Counter:[-34,-14,238,0,-13.84,221,42],
   Wake:[1.34,floor(1.34,-181.4,'A')+1.55,181.4,1.38,1.24,208.4,35],
 }
 function orbit([x,y,z,X,Y,Z]){
   const r=Math.hypot(x-X,y-Y,z-Z)
   return [Math.atan2(Z-z,x-X),Math.asin((y-Y)/r),r,Z,Y,X]
 }
 const angles={
   ...Object.fromEntries(Object.entries(photos).map(([k,v])=>[k,orbit(v)])),
   Cobh:[-.77684,.080882,429.775115,79.238427,-46.206324],
   Browne:[-Math.PI/2-az,-tilt,distance,bs-distance*Math.cos(az)*Math.cos(tilt),
           floor(bx,-bs,'A')+eyeOffset+distance*Math.sin(tilt),bx+distance*Math.sin(az)*Math.cos(tilt)],
   Departure:[1.056287,-.056159,308.46159,47.874345,7.430639],
   PortBow:[1.995348,-.10979,176.488638,18.665652,9.45451],
   Rudder:[-.39,-.09,16,223,-16.7],
   ShelterC:[.15,.04,9,175.6,-2.68,13.55],
   Hatch1:[.65,.8,6,-13.75,.94],
   Bunker:[.5,.7,7,9.3,-2.18],
   Stores:[-.68,.41,4.3,177,-1.04,7.55],
   Hatch6:[.52,.79,7,197.38,-3.3],
   Gates:[-1.23,.22,4.4,182.88,-.52,10.8],
   Couplings:[-.56,.48,3.9,117.36,7.08,3.08],
   Chains:[.6,.66,3.45,-24.1,1.07,1.27],
   Treads:[-.86,.1,4.1,.98,-1.33,5.25],
   Ladder:[-1.34,.095,4.8,169.65,2.9,9.35],
   Joint:[.36,.08,5.25,47.89,2.74,13.16],
   Roof:[.93,.5,8.3,29,7.87,3.3],
   Screws:[-1.32,-.045,22,215,-20.6],
   Orbit:[.33,.20,180,96,0],
   Profile:[0,0,168,96,8],
   Bow:[1.02,.065,60,-15,-2],
   SternProfile:[.16,-.08,18,222,-4],
   SternLights:[-Math.PI/2,-.39,10,229.9,-2.1],
   Stern:[-1.05,.075,61,209,-3],
   Bridge:[.84,.095,41,28,5],
   Amidships:[-.36,.91,33,94,5],
   Aft:[.25,.91,33,149,5],
   Well:[-.55,.82,25,189,0],
   Controller:[2.61,.22,3.15,12.95,-.27,7.04],
   Gallery:[Math.PI/2,.071,3.39,64.60,-.61,-11.47],
   Winch:[3.36,.21,3.24,192.345,-3.51],
   Steam:[.68,.54,2.21,-10.31,.97,.49],
   Cowls:[-1.19,.32,3.65,139.12,8.51,1.96],
   Drains:[3.36,.23,2.75,5.65,-2.53,12.89],
   Cranes:[.115,.145,17.8,9.9,1.25],
   Pipes:[-1.33,.22,13.5,116.5,11.6],
   Oars:[.98,1.02,6.9,41.05,5.88,11.55],
   Aerial:[.65,.23,11,9,44],
   Boats:[.20,.25,25,44,5.5],
   Davits:[2.89,.20,4.38,46.207,5.84,12.2],
   Vents:[-1.24,.46,12,124,9],
   Engine:[-1.13,.61,16,124.1,8.45],
   Reading:[-2.72,.31,7,78,6.32,-4.25],
   Galley:[2.11,.48,9,139.5,8.1],
   Forecastle:[.58,.66,25,-21,1.8],
   Recess:[.81,1.02,6.45,-34.25,1.25],
   Mooring:[.9,.6,11,-23,1.1,5.6],
   Poop:[-.92,.55,27,216,0],
   Lookout:[.89,.32,6,-2,14.06],
   Helm:[-1.03,.26,4.9,217.66,2.43],
   Anchor:[-.24,.25,14,-32,1.8],
   Plating:[.44,.08,12,74,-8,14],
   Rivets:[.55,.16,2.7,74,-2.72,14],
   Gangways:[.32,.14,12,53.5,-5.35,14],
   Wireless:[-.9,.36,5.8,47,8.42,-2.02],
   ForeShrouds:[.74,.34,19,2,5,6],
   Bridle:[.39,.23,19,9,42],
   Hawse:[.94,.025,11,-34.8,-1.48],
   BowName:[.47,.05,9,-23.2,-.96,7.66],
   Liverpool:[-1.5708,.025,8,230.8,-1.93],
   Sashes:[.41,.075,10,53,2,13],
   Wings:[1.24,.17,25,22,6.1],
   Chairs:[2.53,.137,2.84,93.6,1.67,-10.18],
   Bearings:[-.69,.23,3.45,21,5.92,5.02],
   Wheelhouse:[-1.57,.08,1.83,25.25,5.98],
   Shelter:[-.94,.04,2.35,20.6,5.97,0],
   Passage:[.82,.045,3.55,62.5,2.52,6.83],
   Coal:[2.95,.025,8,46.4,-11, -14],
   Bands:[.54,.12,1.5,40.9,17.40,2.77],
   Shrouds:[.26,.12,5.4,41,18.8,2.9],
   Funnels:[1.08,.16,17,40,19],
   Cover:[-.285,.095,4.45,q.stewards[3]-.13,4.95]
 }
 let autoDock=false
 function inspect(name){
   study=name
   gallery=name==='Gallery'
   browne=name==='Browne'
   portBow=name==='PortBow'
   departure=portBow||name==='Departure'||name==='Cobh'
   if(autoDock)dry(false)
   autoDock=['Screws','Rudder','Counter'].includes(name)&&sea.visible
   if(autoDock)dry(true)
   if(departure)dry(false)
   profile=name==='Profile'
   ;[yaw,pitch,range,focus,elevation,targetX=0]=angles[name]
   for(const b of $('inspection').children){
     if(b.id!=='dry')b.setAttribute('aria-pressed',String(b.textContent===name))

   }
 }
 for(const name of Object.keys(angles)){
   const b=document.createElement('button')
   b.textContent=name
   b.onclick=()=>{if(!overview)jump(9);else $('picker').close();inspect(name)}
   $('inspection').append(b)
 }
 function dry(enabled){
   sea.visible=!enabled
   $('dry').setAttribute('aria-pressed',String(enabled))
 }
 $('dry').onclick=()=>{autoDock=false;dry(sea.visible)}
 const touch=touchControls(canvas,look,zoom,()=>overview)
 let tour
 function stopWalk(){
   tour=null
   $('tour').hidden=true
 }
 $('stopWalk').onclick=stopWalk
 $('pauseWalk').onclick=()=>{
   if(tour.finished){
     tour.path=[...tour.original].reverse()
     tour.original=[...tour.path]
     tour.back=!tour.back
     tour.finished=false
   }
   tour.paused=!tour.paused
   $('pauseWalk').textContent=tour.paused?'Resume':'Pause'
 }
 for(const button of $('walks').querySelectorAll('button'))button.onclick=()=>{
   const route=button.dataset.trip
   const {path,here}=walkStart(pos,route)
   if(!here){
     jump(6)
     const [x,s,level]=path[0]
     Object.assign(pos,{x,y:-s,level})
     yaw=route==='crew'?Math.PI:0
   }else{
     keys.clear();touch.reset();dialog()?.close()
   }
   startTour(path,button.textContent)
 }
 $('followEscape').onclick=()=>{
   const section=escapeAt(pos)
   if(!section||section.up||pos.level!=='E'||tour||climb||overview)return
   keys.clear()
   touch.reset()
   startTour(workingPassage(section.row.top),'Escape stair',true)
 }
 function startTour(path,name,escape=false){
   lifts.reset()
   pose(true)
   tour={path,original:[...path],name,escape}
   $('tour').hidden=false
   $('pauseWalk').textContent='Pause'
   $('stage').textContent=instruction(path[0])
   $('tripName').textContent=tour.name
 }
 function guide(dt,speed){
   const [x,s]=tour.path[0]
   $('tripName').textContent=tour.back?'Return to '+tour.original.at(-1)[2]+' Deck':tour.name
   $('stage').textContent=instruction(tour.path[0])
   if(Math.hypot(x-pos.x,s+pos.y)>.001){
     // Turn before entering the next flight, including the returns around the lift.
     const turn=Math.atan2(x-pos.x,-s-pos.y)-yaw
     const error=Math.atan2(Math.sin(turn),Math.cos(turn))
     yaw+=clamp(error,-dt*2.5,dt*2.5)
     pitch=T.MathUtils.damp(pitch,-.27,5,dt)
     if(Math.abs(error)>.22)return
   }
   const result=stepRoute(pos,tour.path,dt,speed,doors)
   if(result.to)climb=ladderTrip(pos,result.to)
   if(result.blocked){
     tour.paused=true
     $('stage').textContent='Path blocked · take control'
     $('pauseWalk').textContent='Resume'
   }
   if(result.done){
     if(tour.escape){stopWalk();return}
     tour.finished=tour.paused=true
     $('stage').textContent='Arrived'
     $('pauseWalk').textContent='Walk back'
   }
 }
 const lifts=passengerLifts(scene,renderer,pos,()=>{keys.clear();touch.reset()},a=>{yaw=a;pitch=0})
 function jump(i){
   $('sharedPoint').hidden=true
   lifts.reset()
   stopWalk()
   touch.reset()
   // The previous view may still be ready until the next animation frame.
   $('notice').hidden=false
   $('notice').textContent='Loading nearby decks…'
   const [name,x,y,a,b]=views[i]
   climb=null;Object.assign(pos,{x,y,level:views[i][5]});yaw=a;pitch=b
   // The wide view also includes the berth. Keep the glass inside a portrait crop.
   if(camera.aspect<.85&&['BATH378P','BATH378S'].includes(shortcuts[i])){
     // A narrow crop looking squarely across the bath hides both controls.
     const [,u,s,,length]=nav.fit378.find(([label])=>name.endsWith(label))
     yaw=Math.atan2(u-x,-y-s-length/2+.14)
     pitch=-.70
   }
   if(shortcuts[i]==='BASIN214'&&camera.aspect<.85){
     const plate=nav.mirrors220.find(r=>r.family==='Racked washstand'&&r.center[0]>0)
     if(plate)yaw=Math.atan2(plate.center[0]-x,-y-plate.center[2])
   }
   drag=null
   overview=i===9
   $('overview').textContent=overview?'Back aboard':'Whole ship'
   $('heading').hidden=overview
   $('dry').hidden=!overview
   autoDock=false
   dry(['ER','EP','Bunker'].includes(pos.level))
   if(overview)inspect('Orbit')
   $('stand').hidden=overview
   $('pad').hidden=overview
   $('speed').hidden=overview
   $('hint').hidden=i!==0
   shadowAt=-999
   pose(i>1)
   if(overview)$('pose').textContent=document.body.classList.contains('touch')?'Drag to orbit · Pinch to zoom':'Drag to orbit · Right-drag to pan · Scroll to zoom'
   eye=standing?p.standing:p.seated
   keys.clear();dialog()?.close()
 }
 const serviceKeys=['KeyZ','KeyX','KeyC','KeyV','KeyB','KeyN','KeyM','KeyA','KeyS']
 const linkKeys=['BracketLeft','BracketRight','Comma','Period','Semicolon','Quote']
 views.forEach(([name],i)=>{
   const button=document.createElement('button')
   const displayName=name.replace(/ · inferred$/,()=> ' · '+evidence(name).summary)
   button.innerHTML='<kbd>'+shortcuts[i].replace(/^K$/,'⇧K').replace(/^S([1-9])$/,(_,n)=>'⇧'+'ZXCVBNMAS'[n-1]).replace(/^E([1-6])$/,(_,n)=>'⇧'+"[],.;'"[n-1]).replace(/^B([12])$/,'⇧$1').replace(/^G([1-8])$/,(_,n)=>'⇧'+((+n+2)%10))+'</kbd>'+displayName
   button.onclick=()=>jump(i)
   $('list').append(button)
 })
 const initial=Object.keys(angles).find(name=>name.toLowerCase()===params.get('view')?.toLowerCase())
 const startCode=params.get('start')?.toUpperCase().replace(/^C[ -]+(?=\d)/,'C')
 // Preserve links to the former C282 reservation after the plan correction.
 const startIndex=shortcuts.indexOf(startCode==='CPORTMAIDSANDVALETSSTATION'?'CPORTPANTRYPASSAGE':startCode)
 jump(initial?9:Math.max(0,startIndex))
 const startWalk=!initial&&readWalk(params,q.levels,nav.stairs)
 if(startWalk){
   const {x,y,level}=startWalk
   // A shared position may be in a doorway that starts closed on reload.
   const blocking=doors.blockingLeaf(x,-y,level)
   if(blocking){doors.set(blocking,true);doors.advance(1)}
   if(clear(x,y,level)&&Number.isFinite(floor(x,y,level))){
     Object.assign(pos,{x,y,level})
     yaw=startWalk.yaw;pitch=startWalk.pitch
     pose(startWalk.standing)
     eye=standing?p.standing:p.seated
     dry(params.has('dry')||['ER','EP','Bunker'].includes(level))
     $('hint').hidden=true
   }else if(blocking){doors.set(blocking,false);doors.advance(1)}
 }
 let shared=initial&&readLocation(params)
 for(const event of ['pointerdown','wheel','keydown','resize']){
   window.addEventListener(event,()=>{shared=null;$('sharedPoint').hidden=true},{passive:true})
 }
 if(initial){
   inspect(initial)
   if(shared){
     ;[yaw,pitch,range,focus,elevation,targetX]=shared.pose
     autoDock=false
     dry(params.has('dry'))
   }
   else if(params.has('dry')){autoDock=false;dry(true)}
 }
 $('stand').onclick=()=>{pose(!standing);$('hint').hidden=true}
 $('overview').onclick=()=>jump(overview?0:9)
 destinations(views,shortcuts,()=>overview)
 dashboard(__INVENTORY__,(x,s,level,a)=>{
   jump(0)
   Object.assign(pos,{x,y:-s,level})
   yaw=a;pitch=-.16;pose(true);eye=p.standing
   dry(['ER','EP','Bunker'].includes(level))
   $('hint').hidden=true
 })
 $('help').onclick=()=>$('guide').showModal()
 $('resume').onclick=()=>$('guide').close()
 document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.parentElement.close())
 document.querySelectorAll('dialog').forEach(d=>d.onclose=()=>document.activeElement?.blur())
 function look(dx,dy){yaw+=dx;pitch=clamp(pitch-dy,-1.44,1.44)}
 function orbitDistance(){
   return study==='Orbit'?range*Math.max(1,1.55/camera.aspect):range
 }
 function profileHalfWidth(){
   return range*.89*Math.max(1,camera.aspect/3.6)
 }
 const offset=new T.Vector3()
 function pan(dx,dy){
   // Move the orbit centre with the camera. One CSS pixel at the focus
   // plane follows the pointer regardless of zoom, viewport or camera roll.
   const cam=activeCamera()
   // Wheel events can arrive before the next projection update.
   const halfHeight=profile?profileHalfWidth()/camera.aspect:orbitDistance()/cam.projectionMatrix.elements[5]
   const scale=2*halfHeight/canvas.clientHeight
   offset.set(-dx,dy,0).applyQuaternion(cam.quaternion).multiplyScalar(scale)
   targetX+=offset.x
   elevation+=offset.y
   focus+=offset.z
 }
 function canShareWalk(){return !overview&&!climb&&!lifts.active}
 function walkingURL(){return walkLink(pos,yaw,pitch,standing,!sea.visible)}
 canvas.oncontextmenu=e=>{if(overview||canShareWalk())e.preventDefault()}
 canvas.onpointerdown=e=>{
   if(!locked&&e.pointerType!=='touch'){
     const secondary=e.button===2||(e.button===0&&e.ctrlKey)
     drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,secondary}
     canvas.setPointerCapture(e.pointerId)
   }
   $('hint').hidden=true;document.activeElement?.blur()
 }
 canvas.onpointermove=e=>{
   if(e.pointerType==='touch')return
   if(locked){
     if(overview&&(e.buttons&2))pan(e.movementX,e.movementY)
     else look(e.movementX*.0022,e.movementY*.0022)
   }else if(drag?.id===e.pointerId){
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y
     // Ignore tiny movements during a secondary click. Keep the original
     // position until a pan starts so no drag distance is lost.
     if(drag.secondary&&!drag.moved&&Math.hypot(dx,dy)<4)return
     if(dx||dy)drag.moved=true
     if(overview&&drag.secondary)pan(dx,dy)
     else look(dx*.004,dy*.004)
     drag.x=e.clientX;drag.y=e.clientY
   }
 }
 canvas.onpointerup=e=>{
   if(e.pointerType==='touch')return
   const secondary=drag?.id===e.pointerId&&drag.secondary&&!drag.moved
   if(overview&&secondary){
     keys.clear()
     showLocation(drag.x,drag.y)
   }else if(canShareWalk()&&(secondary||(locked&&e.button===2))){
     keys.clear()
     touch.reset()
     const x=locked?innerWidth/2:drag.x,y=locked?innerHeight/2:drag.y
     if(locked)document.exitPointerLock()
     const label=$('zone').textContent+'\nStation s = '+(-pos.y).toFixed(3)+' m\nX (starboard) = '+pos.x.toFixed(3)+' m'
     showLocation(x,y,{href:walkingURL(),label})
   }
   if(locked&&target&&e.button===0)action.click()
   if(drag&&!drag.secondary&&!drag.moved&&e.button===0&&e.pointerType==='mouse')canvas.requestPointerLock?.()?.catch(()=>{})
   drag=null
 }
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(drag?.id===e.pointerId)drag=null
 }
 document.onpointerlockchange=()=>{
   locked=document.pointerLockElement===canvas
   $('dot').hidden=!locked;keys.clear()
 }
 window.onblur=()=>{keys.clear();drag=null}
 function useLadder(){
   if(tour||overview||climb)return
   const section=escapeAt(pos)
   if(section){
     touch.reset()
     keys.clear()
     climb=cutaway(section,floor)
     return
   }
   const to=ladder(pos)
   if(to){touch.reset();pose(true);climb=ladderTrip(pos,to)}
 }
 $('climb').onclick=useLadder
 const speeds=[1,3,6]
 let pace=speeds.indexOf(6)
 $('speed').onclick=()=>{
   pace=(pace+1)%speeds.length
   $('speed').textContent='Speed '+speeds[pace]+'×'
   $('speed').blur()
 }
 // Choose the smallest containing register envelope. Overlaps are estimates.
 const decks={T:'Boat',P:'B',U:'D',V:'D',d:'D',j:'D',L:'C',I:'C',M:'C',e:'E',k:'E',N:'E',z:'E',w:'E',
   CourtE:'E',Gallery:'F',Bath:'F',Racquet:'G',f:'F',l:'F',m:'F',h:'F',g:'G',i:'G',n:'G',Bunker:'G',ER:'Hold',EP:'Hold',Pipe:'Tunnel',ForeLower:'Lower',Cargo:'Hold',AftStore:'Orlop',Tween:'Orlop',Motor:'Orlop',Specie:'Orlop',Mail:'Orlop',Peak:'Orlop',Baggage:'Orlop',
   o:'D',p:'E',q:'F',r:'G',R:'Roof',S:'Roof',Q:'Platform',D:'Roof',F:'Roof',H:'B',J:'A',K:'A',1:'E',2:'D',3:'C',4:'B',5:'A',6:'C',7:'B',8:'F'}
 const copyWalk=$('copyWalk')
 copyWalk.onclick=async()=>{
   const url=walkingURL()
   try{
     await navigator.clipboard.writeText(url)
     copyWalk.textContent='Link copied'
   }catch{
     const field=$('walkFallback')
     field.value=url;field.hidden=false;field.select()
   }
 }
 $('views').addEventListener('click',()=>{
   copyWalk.hidden=!canShareWalk()
   copyWalk.textContent='Copy location'
   $('walkFallback').hidden=true
   const local=walkStart(pos,'bow').here
   $('walks').querySelector('[data-trip=crew]').hidden=local&&pos.level!=='A'
   $('departure').textContent=local?'Guided walks from here':'Guided walks · start on A Deck, starboard'
   const {level,x,y}=pos
   const deck=level==='EP'?platformDeck(x,-y):level==='Pipe'&&-y>q.crew37.end?'Hold':level==='W'?(y>0?'B':'C'):decks[level]||level
   // Keep the inspection pose in the URL fragment, local to the atlas tab.
   const pose=new URLSearchParams({deck,level,x:x.toFixed(3),s:(-y).toFixed(3),yaw:yaw.toFixed(4)})
   const onFloor=!overview&&!climb&&typeof level==='string'
   const trialLink=$('trialLink')
   const cabin=onFloor&&level==='C'?zone(x,y,level).split(' · ')[1]:null
   const trial=document.documentElement.hasAttribute('data-static')&&comparison350(cabin)
   trialLink.hidden=!trial
   if(trial){
     trialLink.href=trial
     trialLink.textContent='Compare '+cabin+' in the C Deck trial ↗'
   }else trialLink.removeAttribute('href')
   $('planLink').href='Plan.html'+(onFloor?'#?'+pose:'')
   $('planLink').textContent=onFloor?'My position & walking routes ↗':'Explore deck plans & walking routes ↗'
 })
 const activeCamera=()=>overview&&profile?parallel:camera
 const showLocation=locationMenu(canvas,manager,sea,activeCamera,point=>{
   targetX=point.x
   elevation=point.y
   focus=point.z
 },()=>jump(9),point=>locationLink(study,[yaw,pitch,range,focus,elevation,targetX],point,!sea.visible))
 const coal593=doors.leaves.find(d=>d.gate593)
 const streamReport=()=>{
   const report=streamReport228(manager,renderer,compact,speeds[pace],pos)
   if(!overview&&!climb&&!lifts.active&&(pos.level==='f'||pos.level==='AftStore'))report.point.eye=camera.position.y-floor(pos.x,pos.y,pos.level)
   if(!overview&&!climb&&!lifts.active&&coal593&&pos.level==='ER'&&Math.abs(pos.x-coal593.x)<1&&Math.abs(pos.y+coal593.s)<2.5){
     report.point.eye=camera.position.y-floor(pos.x,pos.y,pos.level)
     report.point.slide593=coal593.raise||0
   }
   return report
 }
 bindReport228(streamReport)
 if(__LOCAL_NOTES__)comments(()=>{
   keys.clear();touch.reset();drag=null
   const cam=activeCamera(),ray=new T.Raycaster()
   ray.setFromCamera({x:0,y:0},cam)
   const meshes=[]
   scene.traverseVisible(o=>{if(o.isMesh&&o!==sky&&o!==sea)meshes.push(o)})
   const hit=ray.intersectObjects(meshes,false)[0]
   const {x,y,level}=pos
   const deck=overview||typeof level==='number'?null:level==='EP'?platformDeck(x,-y):level==='Pipe'&&-y>q.crew37.end?'Hold':level==='W'?(y>0?'B':'C'):decks[level]||level
   const area=([,,,a,b,l,r])=>(b-a)*(r-l)
   const room=__ROOMS__.filter(([,d,,a,b,l,r])=>deck===d&&a<=-y&&-y<=b&&l<=x&&x<=r).sort((a,b)=>area(a)-area(b))[0]
   const aRoom=!overview&&level==='A'&&houseRoom(x,-y)
   const cabin=!overview&&level==='B'&&forwardRoom(x,-y)
   const fitted=overview?-1:nav.lowerRooms.findIndex(([k,a,b,l,r])=>k===level&&a<=-y&&-y<=b&&l<=x&&x<=r)
   return {streaming:streamReport(),build:__BUILD__,deck,room:aRoom?aRoom[0]:cabin?forwardCode(cabin[0])+' '+cabin[0]:fitted>=0?'R36-'+String(fitted+1).padStart(3,'0'):room?room[0]+' '+room[2]:null,heading:overview?null:$('direction').textContent,
     direction:cam.getWorldDirection(new T.Vector3()).toArray(),hit:hit?{point:hit.point.toArray(),object:hit.object.name||hit.object.parent?.name,face:hit.faceIndex}:null,
     covered:params.get('boats')!=='open',lowerWire:params.get('wires')!=='1',zone:$('zone').textContent,mode:overview?'orbit':'walk',
     study:overview?study:null,orbit:overview?[range,focus,elevation,targetX]:null,walk:overview?null:{x,y,level,standing},
     sea:sea.visible,figures:people.visible,yaw,pitch,position:cam.position.toArray(),rotation:cam.quaternion.toArray(),
     projection:cam.projectionMatrix.toArray(),viewport:[canvas.width,canvas.height]}
 },n=>{
   const bounded=v=>Number.isFinite(v)&&Math.abs(v)<10000
   if(![n.pitch,n.yaw].every(bounded))return false
   if(n.mode==='orbit'){
     if(!Object.hasOwn(angles,n.study)||!Array.isArray(n.orbit)||n.orbit.length!==4||!n.orbit.every(bounded)||n.orbit[0]<=0)return false
     jump(9);inspect(n.study)
     ;[range,focus,elevation,targetX]=n.orbit
   }else{
     const {x,y,level,standing}=n.walk||{}
     if(![x,y].every(bounded)||!(typeof level==='string'&&Object.hasOwn(q.levels,level)||Number.isInteger(level)&&nav.stairs[level])||
       !clear(x,y,level)||!Number.isFinite(floor(x,y,level)))return false
     jump(0);Object.assign(pos,{x,y,level});pose(!!standing);eye=standing?p.standing:p.seated
     $('hint').hidden=true
   }
   dry(!n.sea);people.visible=!!n.figures;figures()
   yaw=n.yaw;pitch=n.pitch
   return true
 })
 window.onkeyup=e=>keys.delete(e.code)
 window.onkeydown=e=>{
   if(!dialog()&&(e.metaKey||e.ctrlKey)&&e.code==='KeyK'){e.preventDefault();$('views').click();return}
   if(dialog()||e.ctrlKey||e.metaKey||e.altKey)return
   if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
   if(e.code==='Escape')stopWalk()
   if(e.repeat)return
   if(e.code==='KeyR'&&e.shiftKey&&record){e.preventDefault();basis.click();return}
   if(e.code==='KeyG'&&!$('followEscape').hidden){$('followEscape').click();return}
   if(__LOCAL_NOTES__&&((e.code==='KeyK'&&!e.shiftKey)||(e.code==='Enter'&&document.activeElement?.tagName!=='BUTTON'))){e.preventDefault();$('comment').click();return}
   if(e.code==='KeyK'&&!e.shiftKey)return
   keys.add(e.code)
   if(e.code==='Space'&&!overview)pose(!standing)
   if(e.code==='KeyP')$('monitor').click()
   if(e.shiftKey&&serviceKeys.includes(e.code)){
     jump(shortcuts.indexOf('S'+(1+serviceKeys.indexOf(e.code))))
     return
   }
   if(e.shiftKey&&linkKeys.includes(e.code)){
     jump(shortcuts.indexOf('E'+(1+linkKeys.indexOf(e.code))))
     return
   }
   if(e.shiftKey&&e.code==='Digit0')jump(shortcuts.indexOf('G8'))
   else if(e.shiftKey&&/^Digit[3-9]$/.test(e.code))jump(shortcuts.indexOf('G'+(Number(e.code.slice(5))-2)))
   else if(e.shiftKey&&/^Digit[12]$/.test(e.code))jump(shortcuts.indexOf('B'+e.code.slice(5)))
   else if(/^Digit[0-9]$/.test(e.code))jump((Number(e.code.slice(5))+9)%10)
   if(e.code==='KeyR')jump(0)
   if(['KeyM','KeyB','KeyN','KeyL','KeyV','KeyG','KeyU','KeyC','KeyY','KeyJ','KeyK','KeyI','KeyX','KeyZ','KeyT','KeyO','KeyQ'].includes(e.code))jump(shortcuts.indexOf(e.code.slice(3)))
   if(['BracketLeft','BracketRight','Comma','Period'].includes(e.code)){
     jump(shortcuts.indexOf({BracketLeft:'[',BracketRight:']',Comma:',',Period:'.'}[e.code]))
   }
   const lowerKey={Semicolon:';',Quote:"'",Backquote:'~'}[e.code]
   if(lowerKey)jump(shortcuts.indexOf(lowerKey))
   if(e.code==='Slash')jump(shortcuts.indexOf('/'))
   if(e.code==='Equal')jump(shortcuts.indexOf('='))
   if(e.code==='Minus')jump(shortcuts.indexOf('-'))
   if(e.code==='KeyE'){
     if(lifts.active)return
     if(overview||target)action.click()
     else useLadder()
   }
   if(e.code==='KeyF'){if(e.shiftKey)lights.flip();else $('figures').click()}
   if(e.code==='KeyH')document.querySelector('.hud').toggleAttribute('hidden')
   $('hint').hidden=true
 }
 const held=code=>Number(keys.has(code))
 let last=performance.now()
 function frame(now){
   const elapsed=(now-last)/1000,dt=Math.min(.1,elapsed);last=now
   if(dialog()){keys.clear();touch.reset()}
   look((held('ArrowRight')-held('ArrowLeft'))*dt*1.6,(held('ArrowDown')-held('ArrowUp'))*dt*1.1)
   const f=held('KeyW')-held('KeyS')+touch.axis.forward,s=held('KeyD')-held('KeyA')+touch.axis.right
   const detail=overview&&!departure&&(focus!==96||!!photos[study])
   const paceNow=held('ShiftLeft')||held('ShiftRight')?6:speeds[pace]
   if(tour&&(f||s))stopWalk()
   const guiding=tour&&!tour.paused&&!dialog()&&!climb
   const velocity=guiding?-Math.cos(yaw)*travelSpeed(paceNow):overview||climb?0:travelSpeed(paceNow)*(s*Math.sin(yaw)-f*Math.cos(yaw))/Math.max(1,Math.hypot(f,s))
   // The engine floor starts 8 m before the rest of the after section.
   const plant=plantRegion(nav,pos.level,-pos.y)
   // A jump changes the walking position before this frame updates the camera.
   lifts.step(Math.min(.33,elapsed),overview||climb||tour,dialog()||document.hidden)
   const height=lifts.loadingHeight(eye)??(overview?null:climb?camera.position.y:floor(pos.x,pos.y,pos.level)+eye)
   const lateral=overview||climb||lifts.active?0:travelSpeed(paceNow)*(s*Math.cos(yaw)+f*Math.sin(yaw))/Math.max(1,Math.hypot(f,s))
   const ready=manager.update(detail?focus:-pos.y,overview&&!detail,compact,camera.position,velocity,plant,height,{x:pos.x,lateral,level:pos.level,target})
   lifts.ready(ready)
   $('notice').hidden=ready
   if(!$('stats').hidden)$('stats').dataset.stream=JSON.stringify(streamReport())
   if(!ready)$('notice').textContent=manager.retry.size?'Section unavailable · retrying…':'Loading nearby decks…'
   if(guiding&&ready)guide(dt,paceNow)
   if(!lifts.active&&!climb&&!overview&&ready&&(f||s)){
     if(!standing)pose(true)
     const transition=walk(pos,f,s,yaw,dt,paceNow)
     if(transition?.at)climb=transition
     else if(transition)useLadder()
   }
   eye=T.MathUtils.damp(eye,standing?p.standing:p.seated,8,dt)
   if(overview){
     // The counter inscriptions face down. Keep the two inspection
     // cameras above water while allowing a view from below the overhang.
     const aftLimit=study==='SternLights'?-.39:study==='SternProfile'?-.08:0
     const wetLimit=Math.max(aftLimit,Math.asin(clamp((q.water+.25-elevation)/range,-1,0)))
     pitch=clamp(pitch,sea.visible?(photos[study]?-.18:portBow?-.10979:departure?-.056159:wetLimit):-1.43,1.45)
     // Preserve the user's orbit zoom while fitting the hull after rotation.
     const distance=orbitDistance()
     camera.position.set(targetX+distance*Math.cos(yaw)*Math.cos(pitch),elevation+distance*Math.sin(pitch),focus-distance*Math.sin(yaw)*Math.cos(pitch))
     camera.lookAt(targetX,elevation,focus)
     if(browne)camera.rotateZ(bank)
     if(departure)camera.rotateZ(study==='Cobh'?.002507:portBow?-.038219:.016922)

   }else{
   if(climb){
     const {from,to,up,vertical,length}=climb
     if(!tour||(!tour.paused&&!dialog()&&ready))climb.t=Math.min(1,climb.t+dt*travelSpeed(paceNow)/length)
     const t=climb.t,mix=(a,b,t)=>a+(b-a)*t
     if(climb.section){
       if(t===1)camera.position.set(to.x,floor(to.x,to.y,to.level)+eye,-to.y)
     }else if(climb.at){
       const [x,h,s]=climb.at(t)
       camera.position.set(x,h+eye,s)
     }else{
       const u=clamp((up?t-vertical:t)/(1-vertical),0,1)
       const v=clamp((up?t:t-(1-vertical))/vertical,0,1)
       camera.position.set(mix(from.x,to.x,u),eye+mix(floor(from.x,from.y,from.level),floor(to.x,to.y,to.level),v),-mix(from.y,to.y,u))
     }
     if(t===1){if(climb.crew||climb.section){keys.clear();touch.reset()}Object.assign(pos,to);climb=null}
   }else{
     const height=eye488(pos,eye+stepLift225(pos))
     camera.position.set(pos.x,floor(pos.x,pos.y,pos.level)+height,-pos.y)
     if(standing&&height<eye){
       const text='Ducking · '+height.toFixed(2)+' m'
       if($('pose').textContent!==text)$('pose').textContent=text
     }else if($('pose').textContent.startsWith('Ducking'))pose(standing)
   }
   camera.rotation.set(pitch,-yaw,0,'YXZ')
   lifts.camera(camera,eye)
   }
   const fov=overview&&photos[study]?photos[study][6]:overview&&study==='Cobh'?2*Math.atan(Math.max(335,450/camera.aspect)/1146.416131)*180/Math.PI:overview&&gallery?2*Math.atan(Math.max(191,245/camera.aspect)/538)*180/Math.PI:overview&&browne?2*Math.atan(Math.max(364.5,490/camera.aspect)/lens)*180/Math.PI:overview&&departure?2*Math.atan(Math.max(portBow?300:367.5,500/camera.aspect)/(portBow?1328.797832:2373.795128))*180/Math.PI:61
   if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
   if(doors.advance(dt,overview?null:camera.position))renderer.shadowMap.needsUpdate=true
   manager.closeDetail(camera.position)
   target=ready&&!overview&&!climb&&!lifts.active?doors.target(camera.position,camera.getWorldDirection(direction),pos.level):null
   action.classList.toggle('all',overview)
   action.hidden=!overview&&!target
   if(!action.hidden){
     const name=target?.label?.replace(/([a-z])([A-Z])/g,'$1 $2').replaceAll('.',' ')
     const caption=overview?(doors.leaves.some(d=>!d.open)?'Open all doors':'Close all doors'):
       now<stepClearUntil?'Step clear of the doorway':(target.open?'Close':'Open')+' · '+name+(target.kind==='front'?' · inspection only':'')
     if(action.textContent!==caption)action.textContent=caption
   }
   const at=overview?96:-pos.y
   if(Math.abs(at-shadowAt)>12){
     shadowAt=at
     const span=overview?160:36
     sun.target.position.set(0,0,at);sun.position.set(-30,31,at+42)
     Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:overview?240:120})
     sun.shadow.camera.updateProjectionMatrix()
     renderer.shadowMap.needsUpdate=true
   }
   const section=!tour&&!overview&&!climb&&escapeAt(pos)
   const place=climb?.section?'Inferred cutaway · '+climb.section.label+' · '+Math.round(climb.t*100)+'%':climb?.engineering?'Engineering ladder · inferred':climb?.crew?'Firemen’s spiral · '+(pos.x<0?'port':'starboard'):climb?.at?'Restaurant spiral · B–D':overview?(study==='Orbit'?'Whole ship':'Whole ship · '+study):zone(pos.x,pos.y,pos.level)
   const destination=!overview&&!climb&&ladder(pos)
   const canClimb=!!destination
   $('followEscape').hidden=!(section&&!section.up&&pos.level==='E')
   const button=$('climb')
   button.hidden=!!tour||!(section||canClimb)
   button.classList.toggle('section',!!section)
   const title=section?cutawayTitle(section):'Climb'
   if(button.textContent!==title)button.textContent=title
   const mobile=document.body.classList.contains('touch')
   let tip=lifts.hint||(overview||climb?'':guidance(pos))
   if(!$('followEscape').hidden)tip=mobile?'Follow Scotland Road to the stair or return by cutaway':'G · Walk to escape stair    E · Return by cutaway'
   else if(section)tip=(mobile||target?'Tap the cutaway':'Press E')+' · inferred route · '+section.row.label
   else if(mobile&&canClimb)tip=floor(destination.x,destination.y,destination.level)>floor(pos.x,pos.y,pos.level)?'Tap Climb to go up':'Walk toward the ladder to descend or tap Climb'
   else if(mobile)tip=tip.replace('press E','tap Climb')
   if($('tip').textContent!==tip)$('tip').textContent=tip
   $('tip').hidden=!!tour||!tip||!$('hint').hidden
   const context=overview||climb?'':place
   if(context!==previousPlace||target!==previousDoor){
     previousPlace=context
     previousDoor=target
     record=context?evidence(context,target):null
     basis.hidden=!record
     if(record)basis.textContent=record.summary+'  ›'
   }
   const caption=record?.title||place
   if($('zone').textContent!==caption)$('zone').textContent=caption
   const dir=['FWD','STBD','AFT','PORT'][(Math.round(yaw/(Math.PI/2))%4+4)%4]
   if($('direction').textContent!==dir)$('direction').textContent=dir
   $('needle').style.transform='rotate('+(-yaw)+'rad)'
   mirrors.update(camera,!overview&&!climb&&!lifts.active&&ready,compact)
   if(overview&&profile){
     const w=profileHalfWidth()
     Object.assign(parallel,{left:-w,right:w,top:w/camera.aspect,bottom:-w/camera.aspect})
     parallel.position.copy(camera.position).sub(new T.Vector3(targetX,elevation,focus)).setLength(260)
     parallel.position.add(new T.Vector3(targetX,elevation,focus))
     parallel.quaternion.copy(camera.quaternion)
     parallel.updateProjectionMatrix()
     lights.render(parallel,compact)
   }else if(climb?.section)renderSection(renderer,camera.aspect,climb)
   else lights.render(camera,compact)
   if(__LOCAL_NOTES__)$('comment').disabled=!!climb
   if(shared&&overview&&ready){
     const screen=shared.point.clone().project(activeCamera())
     if(!shared.adjusted&&(Math.abs(screen.x)>.98||Math.abs(screen.y)>.98)){
       // A narrower screen may crop the shared point. Keep it in view.
       ;[targetX,elevation,focus]=shared.point.toArray()
       shared.adjusted=true
     }else{
       const mark=$('sharedPoint')
       mark.style.left=(1+screen.x)*50+'%'
       mark.style.top=(1-screen.y)*50+'%'
       mark.hidden=false
       shared=null
     }
   }
   metrics(now)
   requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
init().catch(e=>{console.error(e);$('notice').textContent='Unable to load the deck. Open this file in a WebGL 2 browser with graphics acceleration enabled.'})
