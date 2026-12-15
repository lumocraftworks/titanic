import {contactShading} from './contact-shading.js'
import * as T from 'three'

const $=id=>document.getElementById(id)
const storageKey='titanic.inspection.v1'

export function lighting(scene,renderer,skyLight,sun){
 const shading=contactShading(renderer)
 const coarse=matchMedia('(pointer: coarse)')
 let status=''
 const original={sky:skyLight.color.clone(),ground:skyLight.groundColor.clone(),
   fill:skyLight.intensity,sun:sun.intensity}
 const key=new T.DirectionalLight(0xfffbf4,0)
 scene.add(key,key.target)
 let saved
 try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
 const state={
   enabled:saved?.enabled!==false,
   brightness:Number.isFinite(saved?.brightness)?T.MathUtils.clamp(saved.brightness,60,155):100,
   quality:['auto','light','full'].includes(saved?.quality)?saved.quality:'auto'
 }
 const panel=$('lightPanel'),toggle=$('inspectionLight'),slider=$('brightness'),quality=$('lightQuality')
 function apply(){
   const power=state.enabled?state.brightness/100:0
   skyLight.color.copy(original.sky)
   skyLight.groundColor.copy(original.ground)
   if(state.enabled){
     skyLight.color.set(0xf7faff)
     skyLight.groundColor.set(0xe1ded9)
   }
   skyLight.intensity=state.enabled?1.96*power:original.fill
   sun.intensity=state.enabled ? .55*power : original.sun
   key.intensity=2.12*power
   toggle.checked=state.enabled
   slider.value=state.brightness
   quality.value=state.quality
   slider.disabled=quality.disabled=!state.enabled
   $('brightnessValue').textContent=state.brightness+'%'
   $('lights').classList.toggle('lit',state.enabled)
   $('lights').title='Inspection lighting '+(state.enabled?'on':'off')+' · Shift+F'
 }
 function save(){
   apply()
   try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}
 }
 function flip(){state.enabled=!state.enabled;save()}
 toggle.onchange=flip
 slider.oninput=()=>{state.brightness=Number(slider.value);apply()}
 slider.onchange=save
 quality.onchange=()=>{state.quality=quality.value;save()}
 $('lights').onclick=()=>panel.showModal()
 panel.onclick=e=>{
   const r=panel.getBoundingClientRect()
   if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close()
 }
 $('lightDone').onclick=()=>panel.close()
 apply()
 function render(camera,compact){
   // A broad camera-relative key keeps mouldings legible deep inside the ship.
   key.position.set(-.85,.92,1).applyQuaternion(camera.quaternion)
   const auto=!coarse.matches&&!compact&&renderer.domElement.width*renderer.domElement.height<=3200000
   const detailed=state.enabled&&(state.quality==='full'||(state.quality==='auto'&&auto))
   const message=!state.enabled?'Original lighting.':detailed?
     'Detailed · soft contact shading is on.':'Lightweight · directional light without contact shading.'
   if(status!==message)$('lightStatus').textContent=status=message
   if(detailed)shading.draw(scene,camera)
   else{
     shading.release()
     renderer.render(scene,camera)
   }
 }
 return {flip,render}
}
