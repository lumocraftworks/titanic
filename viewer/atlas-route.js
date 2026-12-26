// Included in the offline plan. Positions in the graph are integer decimetres.
const walkGraph=/*graph*/[]
const poseParams=new URLSearchParams(location.hash.split('?')[1])
const here={deck:poseParams.get('deck'),k:poseParams.get('level'),x:Number(poseParams.get('x')),s:Number(poseParams.get('s')),yaw:Number(poseParams.get('yaw'))}
const located=Object.hasOwn(levels,here.deck)&&[here.x,here.s,here.yaw].every(Number.isFinite)&&Math.abs(here.x)<30&&Math.abs(here.s)<250
function containsPoint(room,x,s){
 const [a,b,l,r]=room.box
 if(s>a&&s<b&&x>l&&x<r)return true
 for(const box of [room.returnBox,room.aftBox,room.thirdBox]){
   if(!box)continue
   const [start,end,u,v]=box
   if(s>=start&&s<end&&x>u&&x<v)return true
 }
 return false
}
function roomAt(deck,x,s){
 return spaces.find(o=>o.deck===deck&&o.kind!=='V'&&containsPoint(o,x,s))
}
let origin=located?here:null,route=[],finish
function candidates(o){
 if(o===here){
   let best=1.25,id
   walkGraph.forEach(([x,s,k,d],i)=>{
     if(k!==here.k||d!==here.deck)return
     if(roomAt(d,here.x,here.s)!==roomAt(d,x/10,s/10))return
     const delta=Math.hypot(x/10-o.x,s/10-o.s)
     if(delta<best){best=delta;id=i}
   })
   return id===undefined?[]:[id]
 }
 if(o.kind==='V')return []
 const ids=[]
 walkGraph.forEach(([x,s,k,d],i)=>{
   if(d===o.deck&&containsPoint(o,x/10,s/10))ids.push(i)
 })
 return ids
}
function connect(from,to){
 const target=new Set(candidates(to)),queue=candidates(from)
 if(!target.size||!queue.length)return []
 const prev=new Int32Array(walkGraph.length).fill(-2)
 for(const i of queue)prev[i]=-1
 for(let p=0;p<queue.length;p++){
   const i=queue[p],row=walkGraph[i]
   if(target.has(i)){
     const out=[]
     for(let j=i;j!==-1;j=prev[j])out.push(walkGraph[j])
     return out.reverse()
   }
   for(let j=4;j<row.length;j++){
     const k=row[j]
     if(prev[k]===-2){prev[k]=i;queue.push(k)}
   }
 }
 return []
}
function describe(){
 const label=o=>o===here?'Viewer position':o.id+' · '+o.name
 $('findRoute').disabled=!origin
 $('routeStatus').textContent=!origin?'Select a space and set the start.':label(origin)+(finish?' → '+label(finish):' · Select a destination, then find a route.')
 $('stops').replaceChildren()
 if(!finish)return
 if(!route.length){
   $('routeStatus').textContent+=' · No continuous tested walk found. Try a nearby passage.'
   return
 }
 let last
 for(const [x,s,k,d] of route){
   if(!d||d===last)continue
   last=d
   const stop=roomAt(d,x/10,s/10)||spaces.find(o=>o.deck===d)
   if(!stop)continue
   const btn=document.createElement('button')
   btn.textContent=d.length===1?d+' Deck':d
   btn.onclick=()=>{$('search').value='';show(stop.id,'',false)}
   $('stops').append(btn)
 }
}
function startAt(o){
 origin=o;finish=null;route=[];describe();draw()
}
$('startHere').hidden=!located
$('startHere').onclick=()=>startAt(here)
$('setStart').onclick=()=>startAt(current)
$('resetRoute').onclick=()=>startAt(null)
$('findRoute').onclick=()=>{
 finish=current
 route=connect(origin,finish)
 describe();zoom=false;draw()
}
function overlay(deck){
 let out='<g pointer-events="none">'
 const size=zoom?.78:1.9
 let prev
 for(const [i,[x,s,k,d]] of route.entries()){
   const before=route[i-1]?.[3],after=route[i+1]?.[3]
   if(d===deck&&((before!==undefined&&before!==d)||(after!==undefined&&after!==d)))
     out+='<circle cx="'+(-s/10)+'" cy="'+x/10+'" r="'+size*.83+'" fill="white" stroke="#9d1759" stroke-width=".31"/>'
   if(d===deck&&prev&&prev[3]===deck)out+='<path class="walk37" d="M'+(-prev[1]/10)+' '+prev[0]/10+' L'+(-s/10)+' '+x/10+'" stroke="#9d1759" stroke-width="'+size*.48+'" stroke-linecap="round"/>'
   prev=[x,s,k,d]
 }
 for(const [i,row] of [route[0],route.at(-1)].entries()){
   if(row?.[3]===deck)out+='<circle cx="'+(-row[1]/10)+'" cy="'+row[0]/10+'" r="'+size*.82+'" fill="'+(i?'#9d1759':'#08674d')+'" stroke="white" stroke-width=".17"/>'
 }
 if(located&&here.deck===deck)out+='<path id="you" transform="translate('+(-here.s)+' '+here.x+') rotate('+(here.yaw*180/Math.PI)+') scale('+size+')" d="M1.7 0L-1 -1L-.55 0L-1 1Z" fill="#025cec" stroke="white" stroke-width=".2"><title>Viewer position</title></path>'
 return out+'</g>'
}
