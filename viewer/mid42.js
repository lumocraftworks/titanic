// Descend the forward Grand to B, traverse one passenger alley, descend
// the after Grand to C. Reverse the same path for the upward walk.
export function betweenDecks(q,lane){
 const [a,,width,landing]=q.grand.forward,[aft,run,,turn]=q.grand.after
 const mid=a+landing/2,after=aft+turn/2,x=lane[1][0]
 const hand=Math.sign(x)
 return [[hand*(width+.86),mid,'A'],[hand*.79,mid,'4'],[hand*.79,lane[0][1],'B'],lane[1],
   [x,after,'B'],[0,after,'6'],[0,aft+turn+run+1.14,'C']]
}
