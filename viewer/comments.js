// Local notes never include images. Only the explicit image actions capture pixels.
const key='titanic.notes.v1'
function validate(notes){
 if(!Array.isArray(notes)||!notes.every(n=>typeof n?.text==='string'&&n.text.trim()&&n.text.length<=2000&&
   typeof n.zone==='string'&&typeof n.created==='string'&&['walk','orbit'].includes(n.mode)&&
   [n.yaw,n.pitch].every(Number.isFinite)&&!('image' in n)))throw Error('Invalid notebook')
 return notes
}
export function comments(snapshot,revisit,image){
 const get=id=>document.getElementById(id)
 const modal=get('observation'),field=get('observationText'),status=get('receipt'),list=get('notes')
 const send=get('sendNote'),save=get('saveComment'),manual=get('manualCopy')
 const endpoint=new URL(typeof __COMMENT_URL__==='string'?__COMMENT_URL__:'/comments',location.href)
 send.hidden=document.documentElement.hasAttribute('data-static')||location.protocol==='file:'
 send.textContent='Send with image to '+endpoint.host
 let notes=[],view,warning='',busy=false
 try{notes=validate(JSON.parse(localStorage.getItem(key)||'[]'))}catch{warning='Could not read this browser’s notebook. '}
 function persist(next){
   try{
     localStorage.setItem(key,JSON.stringify(next))
     notes=next
     warning=''
     return true
   }catch{status.textContent='Storage unavailable or full. Export your notes before continuing.';return false}
 }
 function toast(message){
   const el=get('saved')
   el.textContent=message
   el.hidden=false
   clearTimeout(el.timer)
   el.timer=setTimeout(()=>el.hidden=true,4200)
 }
 function download(data,name){
   const a=document.createElement('a')
   a.download=name+'.json'
   a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 async function copy(data,close=false){
   const text=JSON.stringify(data)
   try{
     await navigator.clipboard.writeText(text)
     if(close){modal.close();toast('Saved and copied · Paste into chat')}
     else status.textContent='Copied. Paste into chat.'
   }catch{
     manual.hidden=false
     manual.value=text
     manual.focus()
     manual.select()
     status.textContent=(close?'Saved locally. ':'')+'Copy the selected text manually.'
   }
 }
 function render(){
   const open=notes.filter(n=>!n.resolved)
   get('count').textContent='Notebook · '+open.length+' open / '+notes.length+' total'
   get('copyAll').disabled=!open.length
   get('exportNotes').disabled=!notes.length
   list.replaceChildren()
   for(const n of [...notes].reverse()){
     const row=document.createElement('article'),label=document.createElement('small'),text=document.createElement('p')
     label.textContent=(n.resolved?'Resolved · ':'')+n.zone+' · '+n.created.slice(0,10)
     text.textContent=n.text
     row.append(label,text)
     function action(title,fn){
       const b=document.createElement('button')
       b.textContent=title;b.onclick=fn;row.append(b)
     }
     action('Revisit',()=>{
       if(!revisit(n))status.textContent='View unavailable. Check the build or open the door first.'
     })
     action('Copy',()=>copy(n))
     action(n.resolved?'Reopen':'Resolve',()=>{
       if(persist(notes.map(m=>m===n?{...n,resolved:!n.resolved}:m)))render()
     })
     list.append(row)
   }
 }
 get('comment').onclick=()=>{
   if(document.pointerLockElement)document.exitPointerLock()
   view=snapshot()
   get('locationLabel').textContent=[view.zone,view.room,view.heading].filter(Boolean).join(' · ')
   status.textContent=warning
   manual.hidden=true
   get('book').open=false
   modal.showModal()
   modal.scrollTop=0
   field.focus()
 }
 get('copyAll').onclick=()=>copy(notes.filter(n=>!n.resolved))
 get('exportNotes').onclick=()=>download(notes,'titanic-notes')
 get('importNotes').onchange=async e=>{
   const file=e.target.files[0]
   if(!file)return
   e.target.value=''
   try{
     if(file.size>5000000)throw Error()
     const incoming=JSON.parse(await file.text())
     const next=new Map(notes.map(n=>[n.created,n]))
     for(const n of validate(Array.isArray(incoming)?incoming:[incoming]))if(!next.has(n.created))next.set(n.created,n)
     if(persist([...next.values()])){render();status.textContent='Notebook merged.'}
   }catch{status.textContent='Choose a valid Titanic notebook under 5 MB.'}
 }
 field.onkeydown=e=>{
   if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!e.repeat)save.click()}
 }
 modal.oncancel=e=>{if(busy)e.preventDefault()}
 modal.querySelector('form').onsubmit=async e=>{
   e.preventDefault()
   if(busy||!field.value.trim())return
   const note={...view,created:new Date().toISOString(),text:field.value.trim()}
   if(e.submitter===get('downloadComment'))return download({...note,image:image()},'titanic-note')
   if(e.submitter!==send){
     const saved=persist([...notes,note])
     if(saved){render();field.value=''}
     await copy(note,saved)
     if(!saved)status.textContent='Storage unavailable. Paste or copy this note before closing.'
     return
   }
   busy=true
   modal.querySelector('.close').disabled=save.disabled=send.disabled=field.readOnly=true
   status.textContent='Sending note and ship image…'
   try{
     const response=await fetch(endpoint,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...note,image:image()}),signal:AbortSignal.timeout(10000)})
     if(!response.ok)throw Error()
     const {id}=await response.json()
     if(!id)throw Error()
     field.value=''
     modal.close()
     toast('Feedback received · '+id)
   }catch{status.textContent='Send unconfirmed. Retry or download the note with image.'}
   finally{busy=false;modal.querySelector('.close').disabled=save.disabled=send.disabled=field.readOnly=false}
 }
 render()
}
