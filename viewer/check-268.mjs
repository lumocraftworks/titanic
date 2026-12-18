import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,zone} from './walk.js'

const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trimEnd().split('\n').slice(1).map(row=>row.split(','))
const lookup=name=>new Map(rows(name).map(row=>[row[0],row]))
const rooms=lookup('spaces')
const openings=lookup('openings53')
const markers=lookup('markers35')
assert.equal(rooms.get('A034')[3],'V')
assert.equal(rooms.get('A034')[10],'')
assert.equal(+rooms.get('A006')[7],-3.30)
assert.equal(+rooms.get('A007')[6],6.80)
for(const [id,x,s,links,leaf] of [
 ['X245',-7.62,59.75,'A006 A033','71'],
 ['X258',6.80,62.5,'A007 A035','67']
]){
 const row=openings.get(id)
 assert.deepEqual([row[1],row[2],+row[4],+row[3],row[6],row[8],row[9]],['Moving assembly','A',x,s,links,leaf,'A.Door'])
 assert.equal(row[10],'')
 assert.equal(markers.get(id)[5],'yes')
}
assert.match(zone(-7.62,-58.75,'A'),/vestibule/)
const lights=rows('windows28'),groups=lookup('windows233')
for(const [id,s] of [[658,60.7],[702,64.36],[731,66.20],[761,68.94]]){
 const row=lights[id-1]
 assert.deepEqual([row[0],row[1],+row[2],row[9]],['A','port',s,'retired'])
 assert.equal(groups.get(String(id))[5],'Retired frame')
 for(const x of [-6.8,-5.5,-4.2])assert(clear(x,-s,'A'),[x,s])
 assert(!clear(-3,-s,'A'))
}
const door=lights[679]
assert.deepEqual([door[0],door[1],+door[2],+door[3],door[8]],['A','port',59.785,-7.62,'shell.A.Door.pane'])
console.log('Two independent entrance markers, four retired frames and open promenade to the casing passed')
