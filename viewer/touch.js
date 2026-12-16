// Keep the walking thumb independent of the fingers controlling the camera.
export function touchControls(canvas,look,zoom,overview){
 const pad=document.getElementById('pad'),stick=pad.firstElementChild
 const axis={forward:0,right:0}
 const fingers=new Map()
 let thumb=null
 function enable(){document.body.classList.add('touch')}
 // Safari can also dispatch proprietary pinch gestures over WebGL.
 for(const surface of [canvas,pad]){
   surface.addEventListener('gesturestart',event=>event.preventDefault(),{passive:false})
 }
 window.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')enable()},true)
 function steer(e){
   if(e.pointerId!==thumb)return
   const r=pad.getBoundingClientRect()
   const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
   const distance=Math.hypot(x,y),limit=r.width*.31
   const radius=Math.min(distance,limit)
   const power=Math.max(0,(radius-6)/(limit-6))
   const dx=x/(distance||1),dy=y/(distance||1)
   axis.right=dx*power
   axis.forward=-dy*power
   stick.style.transform='translate('+dx*radius+'px,'+dy*radius+'px)'
 }
 function stop(){
   thumb=null
   axis.forward=axis.right=0
   stick.style.transform=''
 }
 pad.onpointerdown=e=>{
   if(thumb!==null||overview())return
   thumb=e.pointerId
   pad.setPointerCapture(thumb)
   steer(e)
 }
 pad.onpointermove=steer
 for(const event of ['pointerup','pointercancel','lostpointercapture']){
   pad.addEventListener(event,e=>{if(thumb===e.pointerId)stop()})
   canvas.addEventListener(event,e=>fingers.delete(e.pointerId))
 }
 canvas.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='touch')return
   fingers.set(e.pointerId,[e.clientX,e.clientY])
   canvas.setPointerCapture(e.pointerId)
 })
 canvas.addEventListener('pointermove',e=>{
   const prev=fingers.get(e.pointerId)
   if(!prev)return
   const x=e.clientX,y=e.clientY
   fingers.set(e.pointerId,[x,y])
   if(overview()&&fingers.size===2){
     const [a,b]=[...fingers.values()]
     const other=a===fingers.get(e.pointerId)?b:a
     const span=([u,v])=>Math.max(10,Math.hypot(u-other[0],v-other[1]))
     zoom(span(prev)/span([x,y]))
   }else if(fingers.size===1)look((x-prev[0])*.005,(y-prev[1])*.005)
 })
 function reset(){stop();fingers.clear()}
 // The keyboard can reduce the visible area without resizing the canvas.
 const viewport=window.visualViewport
 function fitDialogs(){
   if(!viewport||viewport.scale!==1)return
   const root=document.documentElement
   root.style.setProperty('--visible-height',viewport.height+'px')
   root.style.setProperty('--visible-top',viewport.offsetTop+'px')
   root.classList.toggle('short-view',viewport.height<490)
   root.classList.toggle('keyboard-view',viewport.height<innerHeight-100)
 }
 fitDialogs()
 viewport?.addEventListener('resize',fitDialogs)
 viewport?.addEventListener('scroll',fitDialogs)
 window.addEventListener('pageshow',fitDialogs)
 window.addEventListener('orientationchange',reset)
 window.addEventListener('blur',reset)
 document.addEventListener('visibilitychange',reset)
 return {axis,reset}
}
