import {Raycaster} from 'three'

// Only test the visible ship batches, excluding sky, water and scale figures.
export function locationMenu(canvas,manager,sea,activeCamera,center,reset){
 const menu=document.getElementById('shipLocation')
 const copy=menu.querySelector('#copyLocation')
 const coordinates=menu.querySelector('output')
 let point
 menu.oncontextmenu=e=>e.preventDefault()
 menu.onclick=e=>{
   if(e.target===menu)menu.close()
 }
 window.addEventListener('resize',()=>menu.close())
 menu.querySelector('#centerLocation').onclick=()=>{menu.close();center(point)}
 menu.querySelector('#resetLocation').onclick=()=>{menu.close();reset()}
 copy.onclick=async()=>{
   const selected=point
   try{
     await navigator.clipboard.writeText(coordinates.textContent)
     if(selected===point)copy.textContent='Location copied'
   }catch{
     if(selected!==point||!menu.open)return
     // Local HTTP or a denied clipboard permission can block automatic copy.
     window.getSelection().selectAllChildren(coordinates)
     copy.textContent='Use ⌘C or Ctrl+C to copy'
   }
 }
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
   copy.textContent='Copy location'
   menu.showModal()
   menu.style.left=Math.max(4,Math.min(x,innerWidth-menu.offsetWidth-4))+'px'
   menu.style.top=Math.max(4,Math.min(y,innerHeight-menu.offsetHeight-4))+'px'
 }
}
