import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
try{
  for(const k of [-1,1]){
    const [front,back,inner]=k<0?['C-114','C-116','C-118']:['C-107','C-109','C-111']
    assert.equal(nav.accommodation.find(([id])=>id===inner)[1],88.08)
    assert(!clear(k*1.5,-88.08,'C'))
    assert(!clear(k*7.03,-86.44,'C'))
    assert(!clear(k*7.03,-90.59,'C'))
    for(const [name,s,x,axis] of [[front,87.74,k*7.03,'x'],[back,91.21,k*5.45,'s'],[inner,91.21,k*1.62,'s']]){
      assert.deepEqual(nav.roomDoors.find(d=>d[4]===name),['C',s,x,.86,name,axis])
      const leaf=sys.leaves.find(d=>d.label===name)
      const fit=nav.fit28.filter(d=>d[0]===name)
      assert.equal(fit.length,5)
      if(name===back)assert(k*leaf.hx>5.45)
      if(name===front)assert(leaf.hs<s)
      assert(!clear(x,-s,'C'))
      assert(sys.set(leaf,true))
      for(let frame=0;frame<=24;frame++){
        if(frame)sys.advance(1/60)
        for(let i=0;i<=40;i++){
          const X=leaf.hx+leaf.dx*leaf.w*i/40,S=leaf.hs+leaf.ds*leaf.w*i/40
          for(const [,type,u,v,w,h] of fit)
            assert(Math.abs(X-u)>w/2+.04||Math.abs(S-v)>h/2+.04,name+' '+type)
        }
      }
      assert(clear(x,-s,'C'))
      sys.set(leaf,false)
      sys.advance(1)
    }
  }
}finally{useDoorCollision(null)}
console.log('Both bath returns, four retired alley openings and six cabin entrance sweeps passed')
