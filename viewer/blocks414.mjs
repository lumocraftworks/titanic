import assert from 'node:assert/strict'
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
// Split only at face boundaries for which vertex ranges are disjoint.
// This is a conservative geometric unit, never a count of historical objects.
export function* blocks({idx,pos,norm,stride,mat}){
 const suffix=new Uint32Array(idx.length/3+1)
 suffix[suffix.length-1]=pos.length/3
 for(let j=idx.length-3;j>=0;j-=3)
  suffix[j/3]=Math.min(suffix[j/3+1],idx[j],idx[j+1],idx[j+2])
 let high=-1,base=0,first=0
 for(let i=0;i<idx.length;i+=3){
  high=Math.max(high,idx[i],idx[i+1],idx[i+2])
  if(high>=suffix[i/3+1])continue
  const v=high+1
  yield {x:pos.subarray(base*3,v*3),n:norm.subarray(base*stride,v*stride),f:idx.subarray(first,i+3),mat,base}
  first=i+3
  base=v
 }
 assert.equal(first,idx.length)
 assert.equal(base*3,pos.length)
}

// Bucket by approximate translated positions, then compare every index,
// normal and coordinate. Preserve floating point roundoff as XOR patches.
export function key({x,n,f,mat}){
 let h=0
 for(let j=3;j<x.length;j++)h=Math.imul(h^Math.round((x[j]-x[j%3])*10000),16777619)
 return [mat,x.length,n.byteLength,f.length,f.BYTES_PER_ELEMENT,h].join('/')
}
const tmp=new Float32Array(1),tmpBits=new Uint32Array(tmp.buffer)
export function patches(a,b){
 if(!bytes(a.n).equals(bytes(b.n)))return
 for(let i=0;i<a.f.length;i++)if(a.f[i]-a.base!==b.f[i]-b.base)return
 const delta=[0,1,2].map(j=>a.x[j]-b.x[j])
 const predicted=new Float32Array(a.x.length)
 for(let i=0;i<a.x.length;i++){
  predicted[i]=b.x[i]+delta[i%3]
  if(Math.abs(predicted[i]-a.x[i])>.00003)return
 }
 const out=new Uint32Array(predicted.buffer),src=new Uint32Array(a.x.buffer,a.x.byteOffset,a.x.length)
 for(let j=0;j<out.length;j++){
  out[j]^=src[j]
  // Restore from the saved anchor and template. Reject any bit change.
  const value=Math.fround(b.x[j]+(a.x[j%3]-b.x[j%3]))
  tmp[0]=value
  assert.equal((tmpBits[0]^out[j])>>>0,src[j])
 }
 return bytes(out)
}
