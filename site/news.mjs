import {changeViews} from '../tools/change-views.mjs'
import {studyViews} from './change-views.mjs'
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import {sources,verify} from '../tools/evidence.mjs'

const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024}).trimEnd()
if(git('rev-parse','--is-shallow-repository')==='true')throw Error('What’s New requires full Git history')
verify()
const {studies}=await import('./research.mjs')
const forCommit=studyViews(studies)
const repo='https://github.com/lumocraftworks/titanic'
const topics={R:'Rooms',A:'Routes',E:'Exterior',V:'Explorer',H:'Research',P:'Project'}
const archive=new Map(readFileSync('site/archive.txt','utf8').trim().split('\n').map(line=>{
 const [id,key,...words]=line.split(' ')
 return [id,{topic:topics[key],title:words.join(' ')}]
}))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const dates=new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'America/Los_Angeles'})
const rows=git('log','-z','--format=%H%x00%ct%x00%s%x00%b').split('\0')
const entries=[]
for(let i=0;i<rows.length-1;i+=4){
 const [id,time,subject,body]=rows.slice(i,i+4)
 const note=archive.get(id)
 const tag=body.match(/^Topic: (.+)$/m)?.[1].trim()
 const topic=note?note.topic:Object.values(topics).find(t=>t===tag)||'Project'
 const title=note?note.title:body.match(/^Update: (.+)$/m)?.[1].trim()||subject
 if(!topic||!title)throw Error('Incomplete summary for '+id)
 const links=note?[]:sources(body).map((url,index)=>'<a href="'+esc(url)+'">Source '+(index+1)+' · '+esc(new URL(url).hostname.replace(/^www\./,''))+'</a>')
 const study=body.match(/\bdocs\/sprint\d+\.md\b/)?.[0]
 if(study&&git('ls-tree','--name-only',id,'--',study))links.push('<a href="'+repo+'/blob/'+id+'/'+study+'">Study notes</a>')
 const explicit=changeViews(body)
 const shots=explicit.length?explicit:forCommit(id)
 const aboard=shots.length?'<div class="aboard">'+shots.map(({label,query})=>
   '<a href="../explore/?'+esc(query)+'"><span aria-hidden="true">↗</span> '+esc(label)+'</a>').join('')+'</div>':''
 const date=dates.format(new Date(Number(time)*1000))
 const html='<li id="change-'+id+'" data-topic="'+topic+'"><span class="topic">'+topic+'</span><div><p>'+esc(title)+'</p>'+aboard+'<div class="refs">'+links.join('')+'</div></div><a class="hash" href="'+repo+'/commit/'+id+'" aria-label="View commit '+id.slice(0,7)+'">'+id.slice(0,7)+' ↗</a></li>'
 entries.push({date,html,time:Number(time)})
 archive.delete(id)
}
if(archive.size||entries.length!==Number(git('rev-list','--count','HEAD')))throw Error('Incomplete commit history')
const days=Map.groupBy(entries.sort((a,b)=>b.time-a.time),entry=>entry.date)
const groups=Array.from(days,([date,list])=>'<section><h2>'+date+'</h2><ul>'+list.map(item=>item.html).join('')+'</ul></section>').join('\n')
const folder='dist/pages/whats-new'
mkdirSync(folder,{recursive:true})
for(const name of ['index.html','style.css','titanic-aerial.webp','titanic-portrait.webp'])copyFileSync('site/'+name,'dist/pages/'+name)
const page=readFileSync('site/news.html','utf8')
 .replace('<!--topics-->',Object.values(topics).map(topic=>'<option>'+topic+'</option>').join(''))
 .replace('<!--count-->',entries.length).replace('<!--days-->',()=>groups)
writeFileSync(folder+'/index.html',page)
console.log('Published locally',entries.length,'changes across',days.size,'days')
