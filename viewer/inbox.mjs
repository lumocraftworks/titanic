import {mkdir,writeFile} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'

export async function receive(req,res,dir){
 const fail=code=>res.writeHead(code).end()
 if(req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']!=='application/json')return fail(403)
 let body='',note
 try{
   req.setEncoding('utf8')
   for await(const chunk of req){
     body+=chunk
     if(body.length>400000)return fail(413)
   }
   note=JSON.parse(body)
 }catch{return fail(400)}
 const numbers=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(Number.isFinite)
 if(typeof note?.text!=='string'||!note.text.trim()||note.text.length>2000||
    !numbers(note.position,3)||!numbers(note.rotation,4)||!numbers(note.projection,16)||
    typeof note.image!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(note.image))return fail(400)
 const saved=new Date().toISOString(),id=randomUUID().slice(0,8)
 const stem=dir+'/'+saved.replaceAll(':','-')+'-'+id
 const {image,...metadata}=note
 try{
   await mkdir(dir,{recursive:true,mode:0o700})
   await writeFile(stem+'.jpg',Buffer.from(image.split(',')[1],'base64'),{flag:'wx',mode:0o600})
   await writeFile(stem+'.json',JSON.stringify({...metadata,saved,id},null,2)+'\n',{flag:'wx',mode:0o600})
   res.writeHead(201,{'Content-Type':'application/json'}).end(JSON.stringify({id}))
 }catch{fail(500)}
}
