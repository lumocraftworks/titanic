import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {room,verifyCabins} from './central472.mjs'
import {nav} from './walk.js'

const numbers=['G088','G089','G090','G091','G092','G093']
const lights=readFileSync('docs/spaces/ports237.csv','utf8').trim().split('\n')
for(const [number,key] of [[107,'G093'],[112,'G088'],[120,'G088'],[121,'G078']]){
 assert.equal(lights.find(l=>l.startsWith(number+',G,')).split(',')[5],key)
}
assert.deepEqual(room('G078').returnBox,[-6.46,-6.08,5.92,7])
assert.deepEqual(nav.stairs.find(([name,level])=>name==='Third class'&&level==='g'),
                 ['Third class','g','f',5.1829,-4.67,-2.18,1.2192])
verifyCabins({
 title:'G Deck · Third-class cabin abaft B',
 numbers,roomStart:347,linkStart:1832,
 access:(j,a,b)=>({via:-5.53,station:b,stop:-7.85,aisle:j===5?'G078':'G079'}),
 extra:[[[3.91,-5.53],[5.1829,-5.53],[5.1829,-5.46],[6.34,-5.46],[6.34,-5.99]]],
 lanes(sight,off){
   sight(-5.325,-5.53+off,6.34,-5.53+off)
   sight(6.34+off,-5.53,6.34+off,-5.99)
 }
})
