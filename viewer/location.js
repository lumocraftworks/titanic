import {Raycaster,Vector3} from 'three'

export function locationLink(study,pose,point,dry){
 const url=new URL(location.href)
 const params=new URLSearchParams({view:study})
 for(const key of ['boats','wires']){
   if(url.searchParams.has(key))params.set(key,url.searchParams.get(key))
 }
 if(dry)params.set('dry','1')
 params.set('camera',pose.map(v=>+v.toFixed(8)).join(','))
 params.set('point',point.toArray().map(v=>+v.toFixed(4)).join(','))
 url.search=params
 url.hash=''
 return url.href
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
 let point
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
 copy.onclick=()=>write(copy,link(point),'Link copied')
 numbers.onclick=()=>write(numbers,coordinates.textContent,'Coordinates copied')
 return (x,y)=>{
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
   fallback.hidden=true
   copy.textContent='Copy location'
   numbers.textContent='Copy coordinates'
   menu.showModal()
   menu.style.left=Math.max(4,Math.min(x,innerWidth-menu.offsetWidth-4))+'px'
   menu.style.top=Math.max(4,Math.min(y,innerHeight-menu.offsetHeight-4))+'px'
 }
}
