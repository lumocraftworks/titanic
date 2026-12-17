// Include live resource counts, not a screenshot, browsing history or device IDs.
export function streamReport228(manager,renderer,compact,speed,pos){
 const {memory,render}=renderer.info
 const {x,y,level}=pos
 return {
   ...manager.diagnostics(),compact,speed,
   point:{x,station:-y,level},
   geometryCount:memory.geometries,textureCount:memory.textures,
   draws:render.calls,triangles:render.triangles,
   contextLost:renderer.getContext().isContextLost()
 }
}

// Freeze the moment the picker opens. A stalled transfer may finish while
// someone searches for the copy control. Reopening the picker refreshes it.
export function bindReport228(report){
 const button=document.getElementById('copyStream')
 let record
 document.getElementById('views').addEventListener('click',()=>{
   button.textContent='Copy loading report'
   record=JSON.stringify({
     build:document.querySelector('meta[name="build"]')?.content,
     created:new Date().toISOString(),
     zone:document.getElementById('zone').textContent,
     streaming:report()
   })
 })
 button.onclick=async()=>{
   try{
     await navigator.clipboard.writeText(record)
     button.textContent='Report copied'
   }catch{
     const a=document.createElement('a')
     a.download='titanic-loading.json'
     a.href=URL.createObjectURL(new Blob([record],{type:'application/json'}))
     a.click()
     setTimeout(()=>URL.revokeObjectURL(a.href),30000)
     button.textContent='Download requested'
   }
 }
}
