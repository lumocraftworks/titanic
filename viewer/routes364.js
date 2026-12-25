export function routes364(nav){
 return nav.starts364.map(([,name,x,s])=>{
   const d=nav.leaves.find(o=>o.study===364&&o.label===name)
   const k=Math.sign(d.x)
   const path=[[k*1.85,181.72],[k*1.85,178.85],[k*3.65,178.85]]
   if(d.us)path.push([k*3.65,d.s])
   else {
     const branch=nav.branches308.find(([,entry,t])=>entry*k>0&&Math.abs(t-d.s)<.46)
     path.push([k*3.65,branch[2]],[d.x,branch[2]])
   }
   return [...path,[x,s]].map(([u,t])=>[u,t,'j'])
 })
}
