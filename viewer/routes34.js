export function routes34(q){
 const paths=[]
 const [,,recess,gate]=q.thirdPublic
 for(const hand of [-1,1]){
   const c=(x,s)=>[hand*x,s,'C']
   const hall=c(gate,202.8)
   paths.push([c(6,197.9),c(6,recess),c(gate,recess),hall,c(gate,208.1),c(6.7,208.1),c(6.7,206)])
   paths.push([c(3.54,198),c(3.54,202.8),hall,c(gate,208.1),c(gate,213.44)])
   paths.push([c(gate,208.1),hall,c(1.9113,202.8),[hand*1.9113,207.53,'V']])
 }
 paths.push([[-6,197.9,"C"],[-6,202.13,"C"],[-8.63,202.13,"C"]],[[-9.2,198,"C"],[-9.2,200.38,"C"],[-6,200.38,"C"]])
 return paths
}
