import {gzipSync} from 'node:zlib'
import {deckMargin,deckPieces} from './sections.js'

const MiB=1024*1024
// [decoded MiB, approximate gzip MiB, triangles]. Account for both
// network transfer and the geometry the browser must parse and upload.
const assetLimit=[24,5,500000]
const shellLimit=[48,9,900000]
const regionLimit=[52,10,1050000]

function check(label,values,limits){
 const usage=values.map((value,i)=>value/limits[i])
 const summary=label+' uses '+values.map((value,i)=>
   value.toFixed(i===2?0:2)+'/'+limits[i]+' '+['MiB decoded','MiB gzip','triangles'][i]).join(', ')
 if(Math.max(...usage)>1)throw Error(summary+'. Split geometry by location or move optional fittings into nearby detail. See CONTRIBUTING.md.')
 if(Math.max(...usage)>=.9)console.warn('Approaching streaming limit: '+summary)
}

export function measureAsset(name,data,triangles,wire=data){
 const values=[data.length/MiB,gzipSync(wire).length/MiB,triangles]
 check(name,values,name==='shell'?shellLimit:assetLimit)
 return values
}

export function checkRegions(decks,measurements){
 for(const [region,parts] of Object.entries(decks)){
   // The active set can only grow at the lower edge of a vertical interval.
   const peak=[0,0,0]
   for(const [bottom] of Object.values(parts)){
     const names=deckPieces(decks,region,bottom-deckMargin)
     for(let i=0;i<peak.length;i++){
       const total=names.reduce((sum,name)=>sum+measurements.get(name)[i],0)
       peak[i]=Math.max(peak[i],total)
     }
   }
   check(region+' peak across eye heights',peak,regionLimit)
 }
}
