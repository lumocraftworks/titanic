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
 const titles={Atlas:'Spaces',Room:'Fitted rooms',Door:'Doors',Window:'Windows'}
 let group
 for(const [key,title] of Object.entries(titles)){
   const button=document.createElement('button')
   button.textContent=title+' · '+rows.filter(r=>r[3]===key).length
   button.onclick=()=>{
     group=key
     for(const b of groups.children)b.setAttribute('aria-pressed',String(button===b))
     options(flag,[...new Set(rows.filter(r=>r[3]===group).flatMap(r=>r[5]))].sort())
     render()
   }
   groups.append(button)
 }
 function show([id,d,name,type,source,flags,x,s,point,fixtures]){
   const item=document.createElement('details'),summary=document.createElement('summary')
   const where=document.createElement('span')
   where.textContent=d+' · '+id
   summary.append(where,document.createTextNode(name))
   const note=document.createElement('em')
   note.textContent=flags.join(' · ')||'Sampled'
   summary.append(note)
   item.append(summary)
   const add=(title,text)=>{
     const p=document.createElement('p'),label=document.createElement('b')
     label.textContent=title+' · '
     p.append(label,document.createTextNode(text))
     item.append(p)
   }
   if(type==='Room'||type==='Atlas'){
     const bank=d==='F'&&name==='Second-class room'
     add('Use',bank?'Room group documented · individual assignment estimated':'Register designation · individual use unverified')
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
   if(point){
     const [u,v,k]=point
     const button=document.createElement('button')
     button.textContent='Inspect from sample · '+Math.hypot(u-x,v-s).toFixed(1)+' m away →'
     button.onclick=()=>{modal.close();visit(u,v,k,Math.atan2(x-u,v-s))}
     item.append(button)
   }else add('Access','No verified route sample on this deck')
   results.append(item)
 }
 function render(){
   const tokens=field.value.toLowerCase().trim().split(/\s+/)
   const matches=rows.filter(([id,d,name,type,source,flags])=>type===group&&(!deck.value||deck.value===d)&&
     (!flag.value||flags.includes(flag.value))&&tokens.every(t=>(id+' '+d+' Deck '+name+' '+source).toLowerCase().includes(t)))
   get('reviewCount').textContent=matches.length+' records · '+(matches.length?'select a row for evidence and location':'try another filter')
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
}
