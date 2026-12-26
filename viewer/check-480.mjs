// B and C face each other across a transverse passage. A and D enter
// independently from the head crossing and the end of the side alley.
import assert from 'node:assert/strict'
import {room,verifyCabins} from './central472.mjs'
import {nav} from './walk.js'

const numbers=['G006','G094','G095','G096','G004','G097','G098','G099']
const roomStart=[177,178,179,353,215,216,217,354]
assert.deepEqual(room('G005').box,[.115,6.56,-3.17,3.17])
assert.deepEqual(room('G004').returnBox,[-4.98,-.78,-6.48,-4.95])
assert.deepEqual(room('G075').returnBox,[-4.98,-.78,-4.95,-4.17])
assert.equal(nav.fit482.length,19)
assert.equal(nav.fit474.length+nav.fit478.length+nav.fit482.length,43)
verifyCabins({
 title:'G Deck · Forward third-class cabin',
 numbers,roomStart,linkStart:[1816,1817,1818,1838,1819,1820,1821,1839],
 access(i,a,b,x){
   const j=i<4?1:-1,k=i%4
   const gate=[7.10,4.145,7.45,5.56][k]*j
   assert.equal(x,gate)
   const via=k===1?-.33:3.335,stop=[1.31,2.75,4.865,5.19][k]
   const station=k===0?b:a,aisle=j>0?'G076':'G075'
   const path=[[4.23,-1.41],[4.23,-.33]]
   if(k!==1)path.push([5.56*j,-.33],[5.56*j,via])
   path.push([x,via],[x,station],[x,stop])
   return {station,aisle,path}
 },
 lanes(sight,off){
   sight(4.23+off,-1.41,4.23+off,-.33)
   sight(-5.56,-.33+off,5.56,-.33+off)
   for(const hand of [-1,1]){
     sight(5.56*hand+off,-.33,5.56*hand+off,3.335)
     sight(5.56*hand,3.335+off,7.45*hand,3.335+off)
   }
 }
})
