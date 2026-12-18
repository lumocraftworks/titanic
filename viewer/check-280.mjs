// B Deck between the fitted bank of 276 and the after Grand.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,forwardRoom,clear} from './walk.js'
const marks=JSON.parse(readFileSync('exterior/openings.json'))
const rows=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').map(s=>s.split(','))
const bays=rows('bays194'),units=rows('windows233')
const mm=x=>Math.round(1000*x),near=(a,b)=>assert(Math.abs(a-b)<.00001,[a,b])
const frame=n=>q.frameZero+(n-.5)*.9144
const ticks=[6096.5,5948.5,5797.5,5762.5]
const test=[
 ['port',-1,[6096.5,5945.5,5800,5758],2889,3319.90],
 ['starboard',1,[6093.5,5944,5802,5755],3060.5,2629.45]
]
for(const [side,hand,cols,datum,x] of test){
 assert(cols.every((c,i)=>Math.abs(c-ticks[i])<8))
 const walls=nav.obstacles.filter(([k,a,b,l,r])=>k==='B'&&a>109&&b<124&&
   Math.min(l*hand,r*hand)<13.20&&Math.max(l*hand,r*hand)>13.30).sort((a,b)=>a[1]-b[1])
 const centres=walls.map(([,a,b])=>{near(b-a,.1);return (a+b)/2})
 assert.equal(centres.length,5)
 const [first,second,fore,aft,end]=centres
 near(first,frame(20));near(second,frame(24));near(aft,frame(29));near(aft-fore,1.05);near(end,123.695)
 // Compare the unclipped strip at 28A with the fitted envelope of the port swing.
 assert(frame(29)-frame(28)-.1<.82149&&aft-fore-.1>.82150)
 const label='Narrow compartment · '+side
 const room=nav.midRooms.find(([k])=>k===label)
 near(room[1],fore);near(room[2],aft)
 assert(clear(hand*11.30,-(fore+aft)/2,'B'))
 const lights=marks[side].bays.filter(([s])=>s>110&&s<123)
 const owners=[81,81,83,83,87,87,87]
 assert.equal(lights.length,owners.length)
 const report=[]
 for(const [i,[s,w]] of lights.entries()){
   const name='B-'+(owners[i]+(hand<0?1:0))
   assert.equal(forwardRoom(hand*13.12,s)?.[0],name)
   near(w,.5)
   const roomRow=bays.find(([k,u])=>k===side&&+u===s)
   const margin=u=>Math.min(...centres.map(t=>Math.abs(t-u)))-.05-w/2
   const lip=s===113.9?.024:.060
   assert.deepEqual(roomRow.slice(4),[String(mm(margin(s))),lip<.06?'through - short stool':'through'])
   assert.equal(roomRow[2],name)
   assert(margin(s)>lip&&!clear(hand*13.36,-s,'B'))
   if(i<2)continue
   const profile=q.frameZero+(hand*(datum-x)+[0,36,90,126,162][i-2])/19.685
   assert(Math.abs(profile-s)<.051&&margin(profile)>lip,[s,profile])
   report.push([s,mm(margin(s)-lip),mm(margin(profile)-lip),mm(margin(s)-lip-.05)])
 }
 assert.equal(report[0][1],hand<0?28:92)
 assert.equal(report[2][1],20)
 assert(clear(hand*11.3,-120.27,'B'))
 console.log(side,'station, scheduled, profile and adverse 50 mm stool clearance (mm)',report)
}
for(const id of [1300,1301,1302,1303]){
 const row=units.find(([n])=>+n===id)
 const gone=id===1301||id===1302
 assert.deepEqual(row.slice(1,7),['B',id<1302?'port':'starboard','118.500',gone?'former.InnerLight':'shell.B.Window.pane',
    gone?'Retired frame':'Through opening tested',String(id)])
}
