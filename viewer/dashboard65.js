// Project records can overlap. Never add their totals into a room count.
export function dashboard(rows,visit){
 const get=id=>document.getElementById(id)
 const modal=get('review'),results=get('reviewList'),field=get('reviewSearch')
 const deck=get('reviewDeck'),flag=get('reviewFlag'),groups=get('reviewGroups')
 const options=(select,labels)=>{
   select.length=1
   for(const name of labels){
     const n=select===flag?rows.filter(r=>r[3]===group&&r[5].includes(name)).length:0
     select.add(new Option(n?name+' · '+n:name,name))
   }
 }
 options(deck,[...new Set(rows.map(r=>r[1]))])
 const titles={Atlas:'Spaces',Room:'Fitted rooms',Door:'Doors',Window:'Windows',Marker:'Access checks'}
 const stages=['Located','Enclosed','Accessible','Furnished','Detailed','Verified']
 let group
 for(const [key,title] of Object.entries(titles)){
   const button=document.createElement('button')
   button.textContent=title+' · '+rows.filter(r=>r[3]===key).length
   button.onclick=()=>{
     group=key
     for(const b of groups.children)b.setAttribute('aria-pressed',String(button===b))
     options(flag,[...new Set(rows.filter(r=>r[3]===group).flatMap(r=>r[5]))].sort())
     if(key==='Atlas'||key==='Room'){
       const opt=new Option('All applicable stages passed · 0','All applicable stages passed')
       if(![...flag.options].some(o=>o.value===opt.value))flag.add(opt)
     }
     render()
   }
   groups.append(button)
 }
 function show([id,d,name,type,source,flags,x,s,point,fixtures,review,entries,branches,local]){
   const item=document.createElement('details'),summary=document.createElement('summary')
   const where=document.createElement('span')
   where.textContent=d+' · '+id
   summary.append(where,document.createTextNode(name))
   const note=document.createElement('em')
   note.textContent=review?[review[1],review[0][5]==='Pass'?'Verified':review[7]].join(' · '):flags.join(' · ')||'Sampled'
   summary.append(note)
   item.append(summary)
   const add=(title,text)=>{
     const p=document.createElement('p'),label=document.createElement('b')
     label.textContent=title+' · '
     p.append(label,document.createTextNode(text))
     item.append(p)
   }
   if(review){
     const [state,route,links,evidence,scope,observed,gap,next,citation]=review
     const grid=document.createElement('div')
     grid.className='stages'
     stages.forEach((name,i)=>{
       const cell=document.createElement('div'),status=document.createElement('strong')
       cell.textContent=name
       status.textContent=state[i]
       status.dataset.state=state[i]
       cell.append(status)
       grid.append(cell)
     })
     item.append(grid)
     add('Evidence',evidence+' · '+scope)
     if(citation)add('Source',citation)
     if(observed)add('Recorded',observed)
     if(links)add('Check access',links)
     if(state[5]!=='Pass')add('Remaining',gap)
   }
   if(type==='Room'||type==='Atlas'){
     const bank=d==='F'&&name==='Second-class room'
     add('Use',review[0][0]==='Pass'?'Number and position matched to the exhibit':bank?'Room group documented · individual assignment estimated':'Register designation · individual use unverified')
     add('Location',source)
     if(flags.includes('Separate route network'))add('Reachability','Separate from the watch landing in the saved graph. A ladder or other link may still exist in the viewer.')
     if(flags.includes('Wall review')||flags.includes('Floor review'))add('Probe','No nearby hit on one or more sampled shell panels. Check for a legitimate opening or a streamed finish.')
     if(flags.includes('Footprint review'))add('Probe','Check overlapping plan footprints or a room edge. Vertically stacked pieces may be valid.')
     add('Dimensions','Modelled limits · exact dimensions unverified')
     add('Door position',fixtures?'Modelled threshold · location estimated':'Check the related door register')
     if(fixtures){
       add('Furnishings',fixtures.length?fixtures.map(([n,c])=>c+' × '+n).join(' · '):'No match in the selected schedules')
       if(fixtures.length)add('Placement','Fitted layout · historical positions unverified')
     }
   }else add('Register',source)
   add('Target','Station '+s.toFixed(2)+' m · '+(x<0?'port ':'starboard ')+Math.abs(x).toFixed(2)+' m')
   if(entries){
     add('Study 89','The original marker is unresolved. These model doors passed two-way walks. Their historical positions remain uncertain.')
     for(const [room,k,X,S,u,offset,use] of entries){
       const button=document.createElement('button')
       button.textContent=room+' · '+use+' · '+Math.abs(offset).toFixed(2)+' m '+(offset<0?'forward':'aft')+' →'
       button.onclick=()=>{modal.close();visit(u,S,k,Math.sign(X-u)*Math.PI/2)}
       item.append(button)
     }
   }
   if(point){
     const [u,v,k]=point
     const button=document.createElement('button')
     button.textContent='Inspect from sample · '+Math.hypot(u-x,v-s).toFixed(1)+' m away →'
     button.onclick=()=>{modal.close();visit(u,v,k,Math.atan2(x-u,v-s))}
     item.append(button)
   }else add('Access','No verified route sample on this deck')
   if(branches){
     const [,X,S]=branches[0],side=X<0?'port':'starboard'
     add('Study 93','From the '+side+' side of the '+(S<170?'forward':'aft')+' second-class stair. Distances follow the model to each room. Door locations are provisional.')
     const start=document.createElement('button')
     start.textContent='Start at stair landing →'
     start.onclick=()=>{modal.close();visit(X,S,'l',S<170?Math.PI:0)}
     item.append(start)
     for(const [room,,,branch,x,s,length] of branches){
       const jump=document.createElement('button')
       jump.textContent=room+' · '+length.toFixed(1)+' m walk · Face door →'
       jump.onclick=()=>{modal.close();visit(x,branch,'l',s<branch?0:Math.PI)}
       item.append(jump)
     }
   }
   if(local){
     const [,level,X,S,A,B,u,v,length,,heading,steps]=local
     add('Study 97','Local walk from the approach shown below. The positions are fitted. Historical access remains under review.')
     add('Directions',steps)
     const start=document.createElement('button')
     start.textContent='Start walk · '+Number(length).toFixed(1)+' m →'
     start.onclick=()=>{modal.close();visit(+X,+S,level,+heading)}
     const jump=document.createElement('button')
     jump.textContent='Face room door →'
     jump.onclick=()=>{modal.close();visit(+A,+B,level,Math.atan2(u-A,B-v))}
     item.append(start,jump)
   }
   results.append(item)
 }
 function render(){
   const tokens=field.value.toLowerCase().trim().split(/\s+/)
   const matches=rows.filter(([id,d,name,type,source,flags,,,,,review,entries,branches])=>type===group&&(!deck.value||deck.value===d)&&
     (!flag.value||flags.includes(flag.value))&&tokens.every(t=>(id+' '+d+' Deck '+name+' '+source+' '+(branches?.map(r=>r[0]).join(' ')||'')+' '+(entries?.map(e=>e[0]+' '+e[6]).join(' ')||'')+' '+(review?.slice(1).join(' ')||'')+' '+flags.join(' ')).toLowerCase().includes(t)))
   const count=matches.filter(r=>r[10]?.[0][5]==='Pass').length
   get('reviewCount').textContent=matches.length+' records · '+(!matches.length?'no records match this filter':['Room','Atlas'].includes(group)?
     count+' verified · '+(matches.length-count)+' remaining':matches.length?'select a row for evidence and location':'try another filter')
   results.replaceChildren()
   results.scrollTop=0
   let start=0
   function more(){
     matches.slice(start,start+30).forEach(show)
     start+=30
     if(start<matches.length){
       const b=document.createElement('button')
       b.textContent='Show more'
       b.onclick=()=>{b.remove();more();results.children[start-30]?.querySelector('summary')?.focus()}
       results.append(b)
     }
   }
   more()
 }
 groups.firstChild.click()
 get('reviewReset').onclick=()=>{field.value=deck.value=flag.value='';render()}
 field.oninput=deck.onchange=flag.onchange=render
 get('reviewOpen').onclick=()=>{get('picker').close();modal.showModal()}
 const query=new URLSearchParams(location.search).get('review')
 if(query!==null){
   const row=rows.find(r=>r[0]===query)
   if(row){
     groups.children[Object.keys(titles).indexOf(row[3])].click()
     field.value=query
     render()
     const match=[...results.querySelectorAll('details')].find(el=>el.querySelector('span').textContent===row[1]+' · '+query)
     if(match)match.open=true
   }
   modal.showModal()
 }
}
