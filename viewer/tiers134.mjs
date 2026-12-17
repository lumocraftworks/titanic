import {nav,floor,walk,clear,useDoorCollision,travelSpeed} from './walk.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

import {doorSystem} from './doors.js'
export async function inspectTiers(ids,level,sections){
 const permanent=level==='f',side=level==='E'
 const meshes=new Map()
 for(const section of sections){
  const data=readFileSync('dist/form/'+section+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh)return
    o.material.side=DoubleSide
    meshes.set(o.userData.name,o)
  })
 }
 let stacks=0
 const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
 for(const i of ids){
  const id='R36-'+String(i).padStart(3,'0')
  const [a,b,l,r,s,x]=rows.find(row=>row.startsWith(id+',')).split(',').slice(4).map(Number)
  const short=b-a<2.05,into=s===a?1:-1,hand=Math.sign(x)
  if(permanent)assert(!short,id)
  const fittings=nav.fittings63.filter(([k,u,v])=>k===level&&u>l&&u<r&&v>a&&v<b)
  assert.equal(fittings.filter(t=>t[5]==='wash').length,1,id)
  assert.equal(fittings.filter(t=>t[5]==='bunk').length,short?1:2,id)
  if(side)assert.equal(fittings.filter(t=>t[5]==='settee').length,1,id)
  for(const [,X,S,W,D,kind] of fittings){
    const H=floor(X,-S,level)
    function top(name,u,v,h,from){
      const ray=new Raycaster(new Vector3(u,H+from,v),new Vector3(0,-1,0),0,.36)
      const target=meshes.get((permanent?'bridge.':S<128?'amidships.':S<184?'after.':'stern.')+name)
      const y=ray.intersectObject(target,false)[0]?.point.y-H
      assert(Math.abs(y-h)<.003,[id,name,y,h])
    }
    if(kind==='settee'){
      const dir=S<s?1:-1
      top('CabinSettee63.chalk',X,S+dir*.056,.453,.6)
      top('CabinSettee63.deck',X,S-dir*.217,.894,1.04)
      for(const j of [-1,1])top('CabinSettee63.deck',X+j*.65,S,.645,.8)
      continue
    }
    if(kind==='locker'){
      top('CabinLocker63.deck',X,S,1.785,1.95)
      top('CabinLocker63.buff',X+.23,S-.16,.98,1.12)
      continue
    }
    if(kind==='wash'){
      // Cabinet cap at the back of the tank, separate from pillow orientation.
      const dx=side?-1:short?hand:0,ds=side||short?0:-into
      if(permanent){
        top('WashMount134.deck',X,S-.205*ds,1.922,2)
        top('WashMount134.buff',X,S+.055*ds,1.094,1.21)
        const half=into>0&&X>0&&b===38.6356?.045:.037
        const ray=new Raycaster(new Vector3(X,H+1.2,S-ds*.30),new Vector3(0,0,ds),0,.20)
        const back=ray.intersectObject(meshes.get('bridge.WashMount134.deck'),false)[0]
        assert(back&&Math.abs(back.distance-(half-.011))<.001,id)
      }
      else top('Case130.deck',X-.14*dx,S-.14*ds,1.953,2)
      const region=permanent?'bridge.':S<128?'amidships.':S<184?'after.':'stern.'
      const glass=meshes.get(region+'BasinMirrorWash63.glass')
      for(const h of [1.62,1.74,1.83,1.87])for(const j of [-.1,0,.1]){
        const ray=new Raycaster(new Vector3(X+j*ds,H+h,S-j*dx),new Vector3(-dx,0,-ds),0,.2)
        const first=ray.intersectObjects([glass,meshes.get(region+'BasinMirrorWash63.deck'),meshes.get(region+(permanent?'WashMount134.deck':'Case130.deck'))],false)[0]
        assert(first?.object===glass&&Math.abs(first.distance-.1225)<.001,id)
      }
      top('BasinMirrorWash63.chalk',X+.068*dx+.203*ds,S+.068*ds-.203*dx,.77,.9)
      continue
    }
    stacks++
    const dx=side?Math.sign(S-s):short?into:0,ds=side||short?0:Math.sign(x-X)
    assert.equal(Math.max(W,D),1.95)
    const head=side?dx:short?hand*into:ds*into
    for(const z of [.33,1.23]){
      top('CabinBunk63.buff',X+dx*head*.25+ds*.31,S+ds*head*.25-dx*.31,z+.28,z+.37)
      top(permanent?'Edge134.deck':'Trim130.deck',X+.295*ds,S-.295*dx,z+.238,z+.33)
      top('CabinBunk63.chalk',X+dx*head*.715,S+ds*head*.715,z+.275,z+.32)
      top('CabinBunk63.chalk',X-dx*head*.715,S-ds*head*.715,z+.178,z+.32)
    }
    if(!permanent)for(const j of [-1,1])top('Trim130.deck',X+dx*j*.46+ds*.302,S+ds*j*.46-dx*.302,.307,.38)
  }
 }
 assert.equal(stacks,side?ids.length*2:permanent?48:112)
 const doors=doorSystem(nav.leaves,[],nav.obstacles)
 useDoorCollision(doors.blocks)
 try{
  for(const i of ids){
    const id='R36-'+String(i).padStart(3,'0')
    const [a,b,l,r,s,x]=rows.find(row=>row.startsWith(id+',')).split(',').slice(4).map(Number)
    const short=b-a<2.05,into=s===a?1:-1
    const door=doors.leaves.find(d=>d.level===level&&Math.hypot(d.x-x,d.s-s)<.001)
    for(const speed of [1,3,6]){
      const lane=x-.67
      const p=side?{x:lane,y:-s,level}:{x,y:-s+into*.56,level}
      function swing(open){
        const eye={x:p.x,y:floor(p.x,p.y,level)+1.54,z:-p.y}
        if(open){
          assert(!clear(x,-s,level))
          assert(doors.target(eye,side?{x:Math.sign(x-p.x),z:0}:{x:0,z:Math.sign(s+p.y)},level)===door,id)
        }
        assert(doors.set(door,open,eye),id)
        doors.advance(1,eye)
      }
      function go(X,S){
        const dx=X-p.x,dy=-S-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(30*t)
        for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),t/n,speed)
        assert(p.level===level&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,level),[id,X,S,p.x,-p.y])
      }
      swing(true)
      if(side){
        go(x+1.13,s)
        swing(false)
        go(x+1.13,i===152?a+.4:b-.4)
        go(x+1.13,s)
        go(x+1.62,s)
        go(x+1.62,i===152?b-1:a+1)
        go(x+1.62,s)
        go(x+1.13,s)
        go(r-1.1,s)
        for(const t of [a+1.02,b-1.02,s])go(r-1.1,t)
        go(r-.94,s)
        go(x+1.13,s)
        swing(true)
        go(lane,s)
        swing(false)
        continue
      }
      const landing=s+into*(short?.71:1.04)
      go(x,landing)
      swing(false)
      if(short)go(Math.sign(x)*(Math.min(Math.abs(l),Math.abs(r))+.91),landing)
      else go(x,s+into*(b-a-.92))
      go(x,landing)
      swing(true)
      go(x,s-into*.56)
      swing(false)
    }
  }
 }finally{useDoorCollision(null)}
 console.log(stacks*2,'tier fronts and pillow ends,',ids.length,'stands and',ids.length*3,'interior returns with door selection from both sides passed')
}
