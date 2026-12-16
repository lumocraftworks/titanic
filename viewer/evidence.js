// Claims are intentionally narrower than the room name. A model test
// establishes fit only. Expand the case list after reviewing each source.
const inquiry=['British inquiry · Accommodation','https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php']
const compartments=['British inquiry · Compartments','https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php']
const exhibit=['Court exhibit 14b · B Deck strip','https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg']
const boat=['Boat Deck plan · first-class entrance','https://www.encyclopedia-titanica.org/titanic-deckplans/boat-deck.html']
const paper=['The Shipbuilder · passenger accommodation','https://www.encyclopedia-titanica.org/passenger-accommodation.html']
const plans=d=>['Comparative '+d+' Deck plan','https://titanicverein.ch/wp-content/uploads/2012/12/plan'+d.toLowerCase()+'deck.pdf']
const layout='Estimated boundaries and fittings. The model dimensions are adjustable.'
const unreviewed='No individual source linked yet. Treat this assignment as provisional.'
export function evidence(place,d){
 const title=place.replace(/ · inferred store$/,' stores').replace(/ · inferred$| \(inferred\)$/,'').replace('inferred bunker','bunker')
 const items=[],links=new Map()
 function add(key,text,source){
   items.push([key,text])
   if(source)links.set(source[1],source[0])
 }
 if(/second-class room/i.test(title)&&title.startsWith('F Deck')){
   add('Use','The inquiry records 64 second-class rooms in three compartments on F Deck. This individual assignment is estimated.',inquiry)
   add('Layout',layout,plans('F'))
 }else if(/^B Deck · B-\d+$/.test(title)){
   add('Use','The cabin number and accommodation bank follow the B Deck passenger plan.',exhibit)
   add('Layout','Partitions are fitted to the plan. Furniture positions and door swings are estimates.',paper)
 }else if(/peak stores/i.test(title)){
   add('Use','The compartment schedule supports storage at this end of the ship.',compartments)
   add('Access','The store limits, ladder positions and landings are estimated.')
 }else if(/Grand · |Grand Staircase/.test(title)){
   add('Use','First-class circulation is documented. The illustrations are comparative evidence for the joinery.',paper)
   add('Layout','Hall dimensions, individual door finishes and fittings are reconstructed.')
 }else if(/bunker landing|pool inspection flat|descent|engine ladder/i.test(title)){
   add('Access','The route and landing shown here are estimates. The inquiry describes the surrounding machinery spaces.',compartments)
 }else if(place.includes('inferred')){
   add('Use',/Port service recess|Forward service return|Pool tank inspection/.test(title)?'Proposed use. The precise function of this space is unknown.':unreviewed)
   add('Layout',layout)
   if(/^[A-G] Deck/.test(title))add('Comparison','Check the surrounding compartment on the plan. It may group several rooms.',plans(title[0]))
 }
 if(d){
   const where=(d.x<0?'Port':d.x>0?'Starboard':'Centreline')+' · station '+d.s.toFixed(2)+' m'
   add('Door',d.label+' · '+where)
   if(d.family==='GrandSide'){
     add('Opening','The A Deck strip shows single doors swinging toward the promenade. Width, exact position and panel design are estimates.',['Court exhibit 14b · A Deck strip',exhibit[1]])
   }else if(d.family==='GrandLobby'){
     add('Opening','Two pairs per side follow the boarding lobby plan. Leaf widths, plain panels and hardware are reconstructed.',exhibit)
   }else if(d.family==='GrandService'){
     add('Opening','The comparative plan suggests a port door and open starboard passage. Swing and fittings are estimated.',plans('E'))
   }else if(d.family==='GrandEntry'){
     add('Opening','The plan locates side entrances. The paired arrangement, round lights and inward swing are estimates.',boat)
   }else if(/baize door/i.test(d.label)){
     add('Opening','B Deck passage doors follow the plan. The plain panels, hardware and hinge sides are estimates.',exhibit)
   }else if(d.family==='LobbyLeaf'){
     add('Opening','The plan guides the entrance position. Panel division, round lights and hinges are estimated.',exhibit)
   }else if(d.family==='OfficersDoor'){
     add('Opening','Side elevations guide the door positions. The exits are staggered. Glazing and hardware are estimates.',['Read · Sheet 6','https://titanic-cad-plans.website/titanic-plans/'])
   }else if(d.family==='A.Door'){
     add('Opening','Trial opening. The starboard side reaches the gallery. The port recess has no confirmed continuation.',plans('A'))
   }else add('Opening','The exact style and swing have not been verified for this opening.')
   if(d.roundLight)add('Glazing','One round pane passes through the panel. Its diameter and placement are estimated.')
 }
 if(!items.length)return null
 return {title,items,links:[...links],summary:d?'Door evidence':items[0][1]===unreviewed?'Use unverified · layout estimated':
   items[0][1].startsWith('Proposed')?'Use and layout proposed':items[0][0]==='Access'?'Access estimated':
   title==='F Deck · Second-class room'?'Room group documented · layout estimated':'Use documented · layout estimated'}
}
export function showEvidence(record){
 const body=document.getElementById('sources')
 body.replaceChildren()
 function line(tag,text){
   const el=document.createElement(tag)
   el.textContent=text
   body.append(el)
   return el
 }
 line('h2',record.title)
 for(const [key,text] of record.items){
   line('strong',key)
   line('p',text)
 }
 for(const [href,name] of record.links){
   const a=line('a',name+' ↗')
   a.href=href
   a.target='_blank'
   a.rel='noopener'
 }
 document.exitPointerLock?.()
 document.getElementById('evidencePanel').showModal()
}
