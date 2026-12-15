import {chromium} from 'playwright'
import fs from 'node:fs'
const dir='output/review17/'
const browser=await chromium.launch()
try{
 for(const key of process.argv.slice(2)){
   const rows=JSON.parse(fs.readFileSync(dir+key+'.json'))
   for(const pose of ['standing','seated']){
     const page=await browser.newPage({viewport:{width:1200,height:820}})
     const blocks=rows.map(([x,s,l],i)=>'<article><img src="data:image/jpeg;base64,'+
       fs.readFileSync(dir+key+i+pose+'.jpg','base64')+'">'+key+i+' · '+l+' · '+(x<0?'Port':'Stbd')+' · '+s.toFixed(1)+' m</article>')
     await page.setContent('<style>body{margin:0;background:#102633;color:white;font:13px system-ui;display:grid;grid-template-columns:repeat(5,1fr)}article{padding:3px 3px 6px}img{display:block;width:100%;margin-bottom:3px}</style>'+blocks.join(''))
     await page.screenshot({path:dir+key+'-'+pose+'.jpg',quality:90,fullPage:true})
     await page.close()
   }
 }
}finally{await browser.close()}
