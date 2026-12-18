// Audit the physical stream partition. Study 219 checks sightlines.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {deckPieces,fine} from './sections.js'
const read=name=>readFileSync('dist/form/'+name)
const decks=JSON.parse(read('decks.json'))
const lights=JSON.parse(read('routes.json')).cabinLights
function counts(file){
 const data=read(file+'.glb')
 const g=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)))
 return new Map(g.nodes.filter(n=>n.mesh!=null).map(n=>[n.name,
   g.meshes[n.mesh].primitives.reduce((a,p)=>a+g.accessors[p.indices].count/3,0)]))
}
const shell=counts('shell')
assert(![...shell.keys()].some(k=>k.includes('CabinGear226')||/CabinReveal\.(iron|buff)$/.test(k)))
const samples=o=>o.width===o.height?48:30
assert.equal(lights.filter(o=>samples(o)===30).length,131)
const n=lights.reduce((a,o)=>a+samples(o),0),m=lights.length
for(const [key,expected] of Object.entries({chalk:6*n+36*m,port:8*n,hull:2*n,pane:n-2*m,deck:24*m})){
 assert.equal(shell.get('shell.CabinReveal.'+key),expected,key)
}
const groups=new Map()
for(const light of lights){
 const {s}=light
 const zone=s<65?'bridge':s<128?'amidships':'after'
 const file='room-'+zone+'-'+Math.floor(s/16)
 if(!groups.has(file))groups.set(file,[])
 groups.get(file).push(light)
}
for(const [file,group] of groups){
 assert(file in fine,file)
 const mesh=counts(file)
 for(const [key,total] of [['buff',group.reduce((a,o)=>a+4*samples(o)+112,0)],['iron',56*group.length]])
   assert.equal(mesh.get(file+'.CabinGear226.'+key),total,file+' '+key)
}
const prom='after-deck-prom'
const members=counts(prom)
for(const name of ['A.Wire.Upper.iron','A.Wire.Lower.iron','Grand.Cupola.after.iron','Salon.Plaster.chalk'])
 assert(members.has('after.'+name),name)
for(const y of [-3,0,2,5,8])assert(deckPieces(decks,'after',y).includes(prom))
for(const y of [-20,-15,-12,-8])assert(!deckPieces(decks,'after',y).includes(prom))
console.log(lights.length,'fixed lights,',groups.size,'room packs,',members.size,'after promenade meshes')
