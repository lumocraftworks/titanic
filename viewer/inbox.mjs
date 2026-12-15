import {mkdir,writeFile,unlink} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'

// The inbox is write-only over HTTP. Rate limits are per server process.
const buckets=new Map()
function admit(key){
 const now=Date.now()
 for(const [k,b] of buckets)if(b.until<=now)buckets.delete(k)
 if(!buckets.has(key)){
   if(buckets.size>=2048)return false
   buckets.set(key,{until:now+60000,count:0})
 }
 return ++buckets.get(key).count<=10
}
export async function receive(req,res,dir,viewerOrigin){
 const fail=code=>res.writeHead(code).end()
 const allowed=viewerOrigin||'http://'+req.headers.host
 if(req.headers.origin!==allowed)return fail(403)
 res.setHeader('Access-Control-Allow-Origin',allowed)
 res.setHeader('Vary','Origin')
 res.setHeader('Cache-Control','no-store')
 if(req.method==='OPTIONS'){
   res.setHeader('Access-Control-Allow-Headers','Content-Type')
   res.setHeader('Access-Control-Allow-Methods','POST')
   return res.writeHead(204).end()
 }
 if(req.method!=='POST')return fail(405)
 if(req.headers['content-type']!=='application/json')return fail(415)
 if(!admit(req.socket.remoteAddress)){
   res.setHeader('Retry-After','60')
   return fail(429)
 }
 if(Number(req.headers['content-length'])>400000)return fail(413)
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
 const jpeg=Buffer.from(note.image.split(',')[1],'base64')
 if(jpeg.length<4||jpeg.readUInt16BE(0)!==0xffd8||jpeg.readUInt16BE(jpeg.length-2)!==0xffd9)return fail(400)
 const metadata={}
 for(const key of ['text','position','rotation','projection','mode','study','walk','yaw','pitch','zone','viewport','covered','lowerWire','figures','sea']){
   metadata[key]=note[key]
 }
 let wroteImage=false
 try{
   await mkdir(dir,{recursive:true,mode:0o700})
   await writeFile(stem+'.jpg',jpeg,{flag:'wx',mode:0o600})
   wroteImage=true
   await writeFile(stem+'.json',JSON.stringify({...metadata,saved,id},null,2)+'\n',{flag:'wx',mode:0o600})
   res.writeHead(201,{'Content-Type':'application/json'}).end(JSON.stringify({id}))
 }catch{
   if(wroteImage)await unlink(stem+'.jpg').catch(()=>{})
   fail(500)
 }
}
