import {Raycaster,Vector3} from 'three'

function shareURL(params,dry,base=location.href){
 const url=new URL(base)
 for(const key of ['boats','wires']){
   if(url.searchParams.has(key))params.set(key,url.searchParams.get(key))
 }
 if(dry)params.set('dry','1')
 url.search=params
 url.hash=''
 return url.href
}

export function locationLink(study,pose,point,dry){
 const params=new URLSearchParams({view:study})
 params.set('camera',pose.map(v=>+v.toFixed(8)).join(','))
 params.set('point',point.toArray().map(v=>+v.toFixed(4)).join(','))
 return shareURL(params,dry)
}

export function walkLink({x,y,level},yaw,pitch,standing,dry,base){
 // Keep full precision at edges and distinguish named decks like "1"
 // from numeric stair indices.
 const walk=JSON.stringify([x,y,level,yaw,pitch,standing])
 return shareURL(new URLSearchParams({walk}),dry,base)
}

export function readWalk(params,levels,stairs){
 const raw=params.get('walk')
 if(!raw||raw.length>256)return null
 let pose
 try{pose=JSON.parse(raw)}catch{return null}
 if(!Array.isArray(pose)||pose.length!==6)return null
 const [x,y,level,yaw,pitch,standing]=pose
 if(![x,y,yaw,pitch].every(Number.isFinite)||Math.abs(x)>20||y< -240||y>40||
    Math.abs(pitch)>Math.PI/2||Math.abs(yaw)>10000||typeof standing!=='boolean')return null
 if(typeof level==='string'? !Object.hasOwn(levels,level)
    : !Number.isInteger(level)||!stairs[level])return null
 return {x,y,level,yaw,pitch,standing}
}

export function readLocation(params){
 const values=key=>(params.get(key)||'').split(',').map(v=>v.trim()?Number(v):NaN)
 const pose=values('camera'),point=values('point')
 if(pose.length!==6||point.length!==3||
    ![...pose,...point].every(n=>Number.isFinite(n)&&Math.abs(n)<10000)||
    Math.abs(pose[1])>Math.PI/2||pose[2]<=0||pose[2]>1000)return null
 return {pose,point:new Vector3(...point)}
}

// Only test the visible ship batches, excluding sky, water and scale figures.
export function locationMenu(canvas,manager,sea,activeCamera,center,reset,link){
 const menu=document.getElementById('shipLocation')
 const copy=menu.querySelector('#copyLocation')
 const numbers=menu.querySelector('#copyCoordinates')
 const coordinates=menu.querySelector('output')
 const fallback=menu.querySelector('textarea')
 let point,href
 menu.oncontextmenu=e=>e.preventDefault()
 menu.onclick=e=>{
   if(e.target===menu)menu.close()
 }
 window.addEventListener('resize',()=>menu.close())
 menu.querySelector('#centerLocation').onclick=()=>{menu.close();center(point)}
 menu.querySelector('#resetLocation').onclick=()=>{menu.close();reset()}
 async function write(button,text,success){
   const selected=point
   fallback.hidden=true
   try{
     await navigator.clipboard.writeText(text)
     if(selected===point)button.textContent=success
   }catch{
     if(selected!==point||!menu.open)return
     fallback.value=text
     fallback.hidden=false
     fallback.select()
     button.textContent='Use ⌘C or Ctrl+C to copy'
   }
 }
 copy.onclick=()=>write(copy,href,'Link copied')
 numbers.onclick=()=>write(numbers,coordinates.textContent,'Coordinates copied')
 function open(x,y,walking){
   menu.querySelector('#centerLocation').hidden=walking
   menu.querySelector('#resetLocation').hidden=walking
   fallback.hidden=true
   copy.textContent='Copy location'
   numbers.textContent='Copy coordinates'
   menu.showModal()
   menu.style.left=Math.max(4,Math.min(x,innerWidth-menu.offsetWidth-4))+'px'
   menu.style.top=Math.max(4,Math.min(y,innerHeight-menu.offsetHeight-4))+'px'
 }
 return (x,y,walk)=>{
   if(walk){
     point=walk
     href=walk.href
     coordinates.textContent=walk.label
     open(x,y,true)
     return
   }
   const rect=canvas.getBoundingClientRect()
   const ray=new Raycaster()
   ray.setFromCamera({x:2*(x-rect.left)/rect.width-1,y:1-2*(y-rect.top)/rect.height},activeCamera())
   const meshes=[]
   for(const group of [manager.shell,...manager.live.values()]){
     group.traverseVisible(o=>{if(o.isMesh)meshes.push(o)})
   }
   const hit=ray.intersectObjects(meshes,false)[0]
   if(!hit||sea.visible&&hit.point.y<sea.position.y)return
   point=hit.point
   // Viewer axes are starboard, up, aft. Use the project's ship coordinates.
   coordinates.textContent='Station s = '+point.z.toFixed(3)+' m\nX (starboard) = '+point.x.toFixed(3)+' m\nZ (height) = '+point.y.toFixed(3)+' m'
   href=link(point)
   open(x,y,false)
 }
}
