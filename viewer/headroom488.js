// The 5 ft 6 in clear opening at bulkhead C needs a lower eye only
// during passage. Keep the selected pose, motion speed and deck height.
export function eye488({x,y,level},height){
 // Fitted five-foot bunker slide. Keep the crown below the head
 // until the body has cleared the guide on either approach.
 if(level==='ER'&&height>1.24){
   const t=Math.max((Math.abs(y+70.7328)-.35)/.58,(Math.abs(x-10.82)-.44)/.28,0)
   return t>=1?height:Math.min(height,1.24+.41*t*t*(3-2*t))
 }
 // Study 520. Remain lowered through both insulation skins and the
 // drive recess, including the covered sill. Leave the seated eye alone.
 if(level==='AftStore'&&height>1.33){
   const t=Math.max((177.44+y)/.60,(-y-178.26)/.60,(Math.abs(x+1.2192)-.46)/.27,0)
   return t>=1?height:Math.min(height,1.33+.32*t*t*(3-2*t))
 }
 if(level!=='f'||height<=1.41)return height
 const t=Math.max((Math.abs(y+6.6316)-.18)/.52,(Math.abs(x+3.7846)-.46)/.27,0)
 if(t>=1)return height
 return Math.min(height,1.41+.24*t*t*(3-2*t))
}
