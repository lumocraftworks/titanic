// The evidence check runs before npm ci. Accept only public explorer poses,
// never arbitrary hrefs or the other query parameters from a browsing session.
const explorer='https://rmstitanic.app/explore/'
const code=/^[a-z0-9_-]+$/i
function numbers(value,count){
 const parts=value?.split(',')??[]
 return parts.length===count&&parts.every(n=>n.trim()&&Number.isFinite(+n)&&Math.abs(+n)<10000)
}
function validPose(p){
 const keys=[...p.keys()]
 if(new Set(keys).size!==keys.length||keys.some(k=>!['start','view','walk','camera','point','dry','boats','wires'].includes(k)))return false
 if(['start','view','walk'].filter(key=>p.has(key)).length!==1)return false
 if(p.has('boats')&&p.get('boats')!=='open'||p.has('wires')&&p.get('wires')!=='1'||p.has('dry')&&p.get('dry')!=='1')return false
 if(p.has('camera')||p.has('point')){
   if(!p.has('view')||!numbers(p.get('camera'),6)||!numbers(p.get('point'),3))return false
   const [,pitch,range]=p.get('camera').split(',').map(Number)
   if(Math.abs(pitch)>Math.PI/2||range<=0||range>1000)return false
 }
 if(p.has('walk')){
   let walk
   try{walk=JSON.parse(p.get('walk'))}catch{return false}
   if(!Array.isArray(walk)||walk.length!==6)return false
   const [x,y,level,yaw,pitch,standing]=walk
   return [x,y,yaw,pitch].every(Number.isFinite)&&Math.abs(x)<=20&&y>=-240&&y<=40&&
     (typeof level==='string'?code.test(level):Number.isInteger(level)&&level>=0)&&
     Math.abs(yaw)<=10000&&Math.abs(pitch)<=Math.PI/2&&typeof standing==='boolean'
 }
 return code.test(p.get('start')??p.get('view'))
}

export function changeViews(body){
 const views=[]
 for(const line of body.split(/\r?\n/)){
   if(!/^View:/i.test(line))continue
   const match=line.match(/^View:\s*([^|]{1,70})\|\s*(\S+)\s*$/i)
   if(!match||!match[1].trim()||!match[2].startsWith(explorer+'?')||match[2].includes('#'))
     throw Error('Use View: Short label | https://rmstitanic.app/explore/?…')
   const params=new URL(match[2]).searchParams
   if(!validPose(params))throw Error('Invalid explorer camera in View line')
   views.push({label:match[1].trim(),query:params.toString()})
 }
 return views
}
