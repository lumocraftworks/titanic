// Local review only. Keep this file and its sibling image files out of public assets.
import {readdir,readFile,writeFile,rename} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {randomUUID} from 'node:crypto'
const root=resolve(process.env.TITANIC_INBOX||'observations')
const files=new Set((await readdir(root,{withFileTypes:true})).filter(f=>f.isFile()).map(f=>f.name))
const notes=[]
for(const f of [...files].sort().reverse()){
 if(!/^[0-9T.Z-]+-[a-f0-9]{8}\.json$/.test(f))continue
 try{
   const {saved,zone,mode,text,study}=JSON.parse(await readFile(join(root,f),'utf8'))
   if(typeof text!=='string'||typeof zone!=='string')continue
   const base=f.slice(0,-5)
   const view=mode==='orbit'&&typeof study==='string'?study:zone
   notes.push({date:typeof saved==='string'?saved.slice(0,16).replace('T',' ')+' UTC':'',view,text,base,image:files.has(base+'.jpg')})
 }catch{console.warn('Skipped unreadable report',f)}
}
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' file:; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>Titanic · Private review</title>
<style>
*{box-sizing:border-box}body{font:16px system-ui;margin:auto;padding:4vw;max-width:1400px;background:#f8f5ed;color:#142f40}
h1{font:38px Georgia;margin:.4em 0}small{font-weight:600;letter-spacing:1px;color:#78522c}
input,select{padding:12px;border:1px solid #abb8bd;border-radius:9px;font:inherit;background:white;max-width:100%;margin:4px}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:20px}
article{border:1px solid #d9d6cb;border-radius:13px;background:white;overflow:hidden;padding:16px;overflow-wrap:anywhere}
img{width:100%;aspect-ratio:16/10;object-fit:contain;background:#132f40;border-radius:8px}h2{font:24px Georgia;margin:.6em 0}
p{white-space:pre-wrap;line-height:1.45}code{font-size:12px;user-select:all}
</style><small>RMS TITANIC · PRIVATE REVIEW</small><h1>Viewer feedback</h1>
<input type="search" placeholder="Search a note or receipt" aria-label="Search feedback"><select aria-label="Location"><option value="">All locations</option></select>
<p role="status"></p><main></main>
<script>
const reports=${JSON.stringify(notes).replaceAll('<','\\u003c')}
const search=document.querySelector('input'),area=document.querySelector('select'),list=document.querySelector('main')
for(const name of [...new Set(reports.map(r=>r.view))].sort())area.add(new Option(name,name))
function show(){
 list.replaceChildren()
 for(const r of reports){
   if(area.value&&r.view!==area.value)continue
   if(![r.view,r.text,r.base].join(' ').toLowerCase().includes(search.value.toLowerCase()))continue
   const item=document.createElement('article')
   function line(tag,text){const el=document.createElement(tag);el.textContent=text;item.append(el)}
   if(r.image){const img=new Image();img.src=r.base+'.jpg';img.alt='Ship view';img.loading='lazy';item.append(img)}
   line('h2',r.view);line('small',r.date+' · '+r.base.slice(-8));line('p',r.text);line('code',r.base+'.json')
   list.append(item)
 }
 document.querySelector('[role=status]').textContent=list.childElementCount+' of '+reports.length+' reports'
}
search.oninput=area.onchange=show
show()
</script></html>`
const tmp=join(root,'.review-'+randomUUID())
await writeFile(tmp,html,{mode:0o600,flag:'wx'})
await rename(tmp,join(root,'review.html'))
console.log(notes.length,'reports saved in',join(root,'review.html'))
