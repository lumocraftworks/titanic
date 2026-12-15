import assert from 'node:assert/strict'
import {Readable} from 'node:stream'
import {mkdtemp,readdir,readFile} from 'node:fs/promises'
import {receive} from './inbox.mjs'

const dir=await mkdtemp('output/test-intake-')
const allowed='https://viewer.example'
const data={image:'data:image/jpeg;base64,/9j/2Q==',text:'Test',position:[0,1,0],rotation:[1,0,0,0],projection:Array(16).fill(0)}
async function send(method,origin,body,client='local'){
 const headers={origin,host:'api.example','content-type':'application/json'}
 const req=Object.assign(Readable.from([JSON.stringify(body??{})]),{headers,method,socket:{remoteAddress:client}})
 const res={headers:{},setHeader(k,v){this.headers[k]=v},writeHead(status){this.status=status;return this},end(text){this.body=text}}
 await receive(req,res,dir,allowed)
 return res
}
const preflight=await send('OPTIONS',allowed)
assert.equal(preflight.status,204)
assert.equal(preflight.headers['Access-Control-Allow-Origin'],allowed)
assert.equal((await send('POST','https://unrelated.example',data)).status,403)
assert.equal((await send('GET',allowed)).status,405)
assert.equal((await send('POST',allowed,{...data,image:'data:image/jpeg;base64,YWJj'})).status,400)
assert.equal((await send('POST',allowed,{...data,text:'x'.repeat(400001)})).status,413)
const ok=await send('POST',allowed,{...data,extra:'drop'})
assert.equal(ok.status,201)
const {id}=JSON.parse(ok.body)
const files=await readdir(dir)
assert.equal(files.length,2)
const file=files.find(f=>f.endsWith(id+'.json'))
const saved=JSON.parse(await readFile(dir+'/'+file))
assert.equal(saved.extra,undefined)
assert.equal(saved.text,data.text)
for(let i=0;i<10;i++)assert.equal((await send('POST',allowed,{},'flood')).status,400)
assert.equal((await send('POST',allowed,{},'flood')).status,429)
console.log('HTTPS preflight, origin, payload bounds, file pair, rate limit passed')
