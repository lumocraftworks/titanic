// Evidence is explicitly selected. Never capture the canvas or send a report.
const maxFile=2000000
const types=['application/pdf','image/jpeg','image/png','image/webp','image/gif']
function validAttachment(a){
 if(!a||typeof a.name!=='string'||!a.name||!types.includes(a.type)||
    !Number.isInteger(a.size)||a.size<1||a.size>maxFile||typeof a.dataURL!=='string')return false
 const prefix='data:'+a.type+';base64,'
 if(!a.dataURL.startsWith(prefix))return false
 const body=a.dataURL.slice(prefix.length)
 if(body.length!==4*Math.ceil(a.size/3)||!/^[a-zA-Z0-9+/]+={0,2}$/.test(body))return false
 try{return atob(body).length===a.size}catch{return false}
}
const key='titanic.notes.v1'
function validate(notes){
 if(!Array.isArray(notes)||!notes.every(n=>typeof n?.text==='string'&&n.text.trim()&&n.text.length<=2000&&
   typeof n.zone==='string'&&typeof n.created==='string'&&['walk','orbit'].includes(n.mode)&&
   [n.yaw,n.pitch].every(Number.isFinite)&&!('image' in n)&&(!('attachment' in n)||validAttachment(n.attachment))))throw Error('Invalid notebook')
 return notes
}
export function comments(snapshot,revisit){
 const get=id=>document.getElementById(id)
 const modal=get('observation'),field=get('observationText'),status=get('receipt'),list=get('notes')
 const save=get('saveComment'),manual=get('manualCopy'),file=get('evidence')
 const remove=get('removeEvidence'),clear=get('clearNotes')
 get('attach').onclick=()=>file.click()
 let attachment,revision=0
 function resetFile(){
   revision++
   attachment=undefined
   file.value=''
   save.disabled=false
   remove.hidden=true
   get('fileInfo').textContent=''
 }
 remove.onclick=()=>{resetFile();status.textContent=''}
 file.onchange=()=>{
   const f=file.files[0]
   if(!f)return
   resetFile()
   const id=revision
   status.textContent=''
   if(!types.includes(f.type)||!f.size||f.size>maxFile){
     status.textContent='Choose a PDF, PNG, JPEG, GIF or WebP up to 2 MB.'
     return
   }
   save.disabled=true
   remove.hidden=false
   get('fileInfo').textContent='Reading '+f.name
   const reader=new FileReader()
   reader.onloadend=()=>{
     if(id!==revision)return
     const result={name:f.name,type:f.type,size:f.size,dataURL:reader.result}
     if(!validAttachment(result)){resetFile();status.textContent='Could not read attachment.';return}
     attachment=result
     get('fileInfo').textContent=f.name+' · '+Math.ceil(f.size/1000)+' KB'
     save.disabled=false
   }
   reader.readAsDataURL(f)
 }
 let notes=[],view,warning='',busy=false
 try{notes=validate(JSON.parse(localStorage.getItem(key)||'[]'))}catch{warning='Could not read this browser’s notebook. '}
 function persist(next){
   try{
     const data=JSON.stringify(next)
     if(new Blob([data]).size>4800000)throw Error('Notebook full')
     localStorage.setItem(key,data)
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
   a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
   a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 async function copy(data,close=false){
   manual.hidden=true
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
   get('copyAll').disabled=clear.disabled=!notes.length
   get('exportNotes').disabled=!notes.length
   list.replaceChildren()
   for(const n of [...notes].reverse()){
     const row=document.createElement('article'),label=document.createElement('small'),text=document.createElement('p')
     label.textContent=(n.resolved?'Resolved · ':'')+n.zone+' · '+n.created.slice(0,10)
     text.textContent=n.text
     if(n.attachment)label.textContent+=' · '+n.attachment.name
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
   const stream=view.streaming
   status.textContent=warning+(stream?'Loading report included · '+stream.loaded.length+' loaded · '+stream.pending.length+' pending · '+stream.failures.length+' recent failures':'')
   manual.hidden=true
   get('book').open=false
   modal.showModal()
   modal.scrollTop=0
   field.focus()
 }
 get('copyAll').onclick=()=>copy(notes)
 clear.onclick=()=>{
   if(!confirm('Delete all '+notes.length+' saved notes and their attachments from this browser? This cannot be undone.'))return
   if(persist([])){
     manual.value=''
     manual.hidden=true
     render()
     status.textContent='Notebook cleared.'
   }
 }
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
   if(busy||save.disabled||!field.value.trim())return
   const note={...view,created:new Date().toISOString(),text:field.value.trim(),attachment}
   busy=true
   try{
     const saved=persist([...notes,note])
     if(saved){render();field.value='';resetFile()}
     await copy(note,saved)
     if(!saved)status.textContent='Not saved. Storage full or unavailable. '+(manual.hidden?'Note copied.':'Copy the selected text manually.')
   }finally{busy=false}
 }
 render()
}
