// Shared destination picker for orbital studies and walking starts.
const normalize=value=>value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const aliases={Hawse:'bow hull stem casting bower anchors hawsepipe','Swimming bath':'swimming pool showers cubicles','Turkish baths · cooling room':'shampoo massage changing room','Racquets stair entrance':'squash court stairs',SternProfile:'stern counter shape hull side',SternLights:'stern counter portholes registry Liverpool',Screws:'propellers',Boats:'lifeboats',Helm:'steering wheel',Gym:'gymnasium',PortBow:'port bow',ShelterC:'C Deck shelter',Davits:'lifeboat launch'}
const decks={Bunker:'G Deck',Pipe:'Tank top',ForeLower:'Lower',Cargo:'Hold',AftStore:'Orlop',Tween:'Orlop',Motor:'Orlop',Specie:'Orlop',Baggage:'Orlop',Mail:'Orlop',Peak:'Orlop',f:'F',g:'G',i:'G',h:'F',m:'F',"5":"A",Bath:"F",Gallery:"F",CourtE:"E",Racquet:"G",ER:'Engine room',EP:'Engine gallery',T:'Boat',W:'Forecastle',P:'Poop',j:'D',k:'E',l:'F',n:'G',d:'D',w:'E',e:'E',U:'D',V:'D',N:'E',F:'Roof',D:'Docking bridge'}
export function destinations(views,codes,overview){
 const get=id=>document.getElementById(id)
 const picker=get('picker'),field=get('destination'),results=get('results')
 const groups=[get('list'),get('inspection')]
 const rows=[]
 for(const [g,group] of groups.entries()){
   for(const [i,b] of [...group.children].entries()){
     const name=g?b.textContent:views[i][0]
     const level=g?null:views[i][5]
     const deck=!g&&['PUMP573','EVAP573'].includes(codes[i])?'Orlop':decks[level]||level
     const label=g?'Exterior':!level?'Overview':deck+(deck.length===1||deck==='Boat'?' Deck':'')
     const key=g?'':codes[i]
     const terms=normalize([name,name.replace(/([a-z])([A-Z0-9])/g,'$1 $2'),label,key,aliases[name]||''].join(' '))
     b.dataset.context=label
     if(g)b.setAttribute('aria-label',name)
     rows.push({b,g,terms,key})
   }
 }
 let mode=0
 const tabs=[...get('categories').children]
 function show(){
   const terms=normalize(field.value).split(' ').filter(Boolean)
   let count=0
   for(const {b,g,terms:index} of rows){
     b.hidden=(mode!==2&&mode!==g)||!terms.every(t=>index.includes(t))
     if(!b.hidden)count++
   }
   for(const [i,button] of tabs.entries())button.setAttribute('aria-pressed',String(i===mode))
   get('matches').textContent=count?count+' destination'+(count===1?'':'s'):'No matches. Try a deck, room or viewpoint code.'
   results.scrollTop=0
 }
 tabs.forEach((button,i)=>button.onclick=()=>{mode=i;show()})
 field.oninput=()=>{mode=field.value?2:+overview();show()}
 picker.onkeydown=e=>{
   const options=rows.filter(r=>!r.b.hidden).map(r=>r.b)
   const i=options.indexOf(document.activeElement)
   if(e.key==='Enter'&&e.target===field){
     e.preventDefault()
     const exact=rows.find(r=>!r.b.hidden&&r.key&&r.key.toLowerCase()===field.value.trim().toLowerCase().replace(/^c[ -]+(?=\d)/,'c'))
     const target=exact?.b??options[0]
     target?.click()
   }
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault()
     if(i<=0&&e.key==='ArrowUp')field.focus()
     else options[Math.min(options.length-1,i+(e.key==='ArrowDown'?1:-1))]?.focus()
   }
 }
 get('views').onclick=()=>{
   if(document.pointerLockElement)document.exitPointerLock()
   field.value=''
   mode=+overview()
   show()
   picker.showModal()
   picker.scrollTop=0
   if(!document.body.classList.contains('touch'))field.focus()
 }
}
