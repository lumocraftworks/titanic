// Capture only the WebGL view. Never include the desktop, address bar or typed text.
export function comments(snapshot){
 const get=id=>document.getElementById(id)
 const modal=get('observation'),field=get('observationText'),status=get('receipt')
 const save=get('saveComment'),download=get('downloadComment')
 const staticSite=document.documentElement.hasAttribute('data-static')
 if(staticSite)save.textContent='Prepare note'
 let view,blob
 function open(){
   if(document.pointerLockElement)document.exitPointerLock()
   view=snapshot()
   get('locationLabel').textContent=view.zone
   get('preview').src=view.image
   status.textContent=''
   download.hidden=true
   modal.showModal()
   field.focus()
 }
 get('comment').onclick=open
 const buttons=[save,modal.querySelector('.close')]
 modal.oncancel=e=>{if(save.disabled)e.preventDefault()}
 modal.querySelector('form').onsubmit=async e=>{
   e.preventDefault()
   if(!field.value.trim()){field.focus();return}
   const data=JSON.stringify({...view,text:field.value.trim()})
   if(blob)URL.revokeObjectURL(blob)
   blob=URL.createObjectURL(new Blob([data],{type:'application/json'}))
   download.href=blob
   download.hidden=true
   if(staticSite||location.protocol==='file:'){
     download.hidden=false
     status.textContent=staticSite?'Download the note to share it.':'Offline viewer. Download the note and attach it in chat.'
     return
   }
   buttons.forEach(b=>b.disabled=true)
   field.readOnly=true
   status.textContent='Saving…'
   try{
     const response=await fetch('/comments',{method:'POST',headers:{'Content-Type':'application/json'},body:data,signal:AbortSignal.timeout(10000)})
     if(!response.ok)throw Error()
     const {id}=await response.json()
     if(!id)throw Error()
     field.value=''
     modal.close()
     const toast=get('saved')
     toast.textContent='Saved on Mac mini · '+id
     toast.hidden=false
     clearTimeout(toast.timer)
     toast.timer=setTimeout(()=>toast.hidden=true,4500)
   }catch{
     status.textContent='Save unconfirmed. Retry or download and attach the note in chat.'
     download.hidden=false
   }finally{
     buttons.forEach(b=>b.disabled=false)
     field.readOnly=false
   }
 }
 field.oninput=()=>{download.hidden=true;status.textContent=''}
 return open
}
