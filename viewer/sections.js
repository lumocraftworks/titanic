// Closed intervals in metres aft of the forecastle break.
export const sections={bow:[-38.1,0],well:[0,15.24],bridge:[15.24,65],amidships:[65,128],after:[128,184],stern:[184,231]}
import bounds from '../dist/form/fine.json' with {type:'json'}
export const fine=bounds
export const assets=['shell',...Object.keys(sections),...Object.keys(fine)]

// Cover standing eye height and use the same boundaries in the build budget.
export const deckMargin=2
// Extra entries on spatial packs bound the actual fittings along the hull.
// Callers with no station (whole-section inspections) retain all bays.
export const fittingReach=9
export function deckPieces(decks,region,height,margin=()=>deckMargin,station,reach=fittingReach){
 if(!decks[region])return [region]
 return Object.keys(decks[region]).filter(name=>{
   if(height==null||name.endsWith('-main'))return true
   const [bottom,top,start,end]=decks[region][name]
   if(start!=null&&Number.isFinite(station)){
     const radius=typeof reach==='function'?reach(name):reach
     if(station<start-radius||station>end+radius)return false
   }
   const distance=margin(name)
   return height>=bottom-distance&&height<=top+distance
 })
}
