// The 5 ft 6 in clear opening at bulkhead C needs a lower eye only
// during passage. Keep the selected pose, motion speed and deck height.
export function eye488({x,y,level},height){
 if(level!=='f'||height<=1.41)return height
 const t=Math.max((Math.abs(y+6.6316)-.18)/.52,(Math.abs(x+3.7846)-.46)/.27,0)
 if(t>=1)return height
 return Math.min(height,1.41+.24*t*t*(3-2*t))
}
