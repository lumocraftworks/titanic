export function routes324(nav){
 const marks=nav.sanitary324
 const mouths=[-3.61,-2.47,-.44,1.625]
 const pass=p=>p.map(([x,s])=>[x,s,'d'])
 return [
   ...marks.filter(([kind])=>kind==='Tub').map(([,x,s],i)=>pass([[mouths[i],26.38],[mouths[i],s]])),
   ...marks.filter(([kind])=>['Basin','WC'].includes(kind)).map(([kind,x])=>
     pass([[-1.09,26.38],[-1.09,28.20],[x,28.20],[x,kind==='WC'?29.10:27.86]]))
 ]
}
