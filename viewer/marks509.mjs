// The four new room-side mouths join six from 245 and one from 250.
// Eye offsets in the profile plane are mm aft and up.
import added from '../exterior/ports509.json' with {type:'json'}
export const crew509=added
const rises={253:35,256:40,282:50,293:60,317:70,330:70,343:30,352:35,362:40,397:50,423:65}
export const marks509=[
 [253,-1,16.20,300,11.413,'E022',85,0],
 [256,-1,18.05,390,11.413,'E022',85,0],
 [282,-1,19.85,390,11.413,'E022',86,0],
 [343,-1,26.25,390,12.263,'E023',88,.028],
 [352,-1,28.10,390,12.263,'E023',88,0],
 [362,-1,29.00,390,12.263,'E023',88,0],
 [397,-1,32.65,390,12.263,'E023',89,0],
 ...added
].sort((a,b)=>a[0]-b[0]).map(row=>{
 const s=row[0]===343?26.46:row[2]
 return [...row,[7.46,s,0,0],[7.46,s,0,rises[row[0]]]]
})
