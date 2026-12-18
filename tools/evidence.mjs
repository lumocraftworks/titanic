import {changeViews} from './change-views.mjs'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

export const baseline='24535b267eb23f5a7479c8345ea962c5ceea0e3c'
export function sources(body){
 return body.split(/\r?\n/).filter(line=>/^Source: /i.test(line)).map(line=>{
   const value=line.slice(8).trim()
   if(!/^https?:\/\/[^\s<>"`]+$/i.test(value))throw Error('Use one absolute HTTP(S) URL per Source line')
   const url=new URL(value)
   if(url.username||url.password||!url.hostname.includes('.'))throw Error('Use a public source URL without credentials')
   return url.href
 })
}
export function check(message){
 const body=message.split(/\r?\n/).slice(1).join('\n')
 changeViews(body)
 if(!/^Evidence:[ \t]+\S.+/im.test(body)||!sources(body).length)
   throw Error('Include Evidence: <what supports this change> and Source: <public URL> in the commit body. See CONTRIBUTING.md.')
}
export function verify(head='HEAD'){
 const git=(...args)=>execFileSync('git',args,{encoding:'utf8'})
 const commits=git('rev-list',head,'^'+baseline).trim().split('\n').filter(Boolean)
 for(const id of commits){
   try{check(git('show','-s','--format=%B',id))}
   catch(e){throw Error(id+' '+e.message)}
 }
 console.log('Commit evidence checked for',commits.length,'changes since',baseline.slice(0,7))
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [mode,arg]=process.argv.slice(2)
 if(mode==='--message')check(readFileSync(arg,'utf8'))
 else verify(mode)
}
