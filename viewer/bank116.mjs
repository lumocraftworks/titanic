import stern513 from '../exterior/ports513.json' with {type:'json'}
import {crew509} from './marks509.mjs'
import {linen505} from './marks505.mjs'
import {marks497} from './marks497.mjs'
import {marks485} from './marks485.mjs'
import {marks477} from './marks477.mjs'
import {marks473} from './marks473.mjs'
import {marks469} from './marks469.mjs'
import {marks465} from './marks465.mjs'
import {marks461} from './marks461.mjs'
import original244 from '../exterior/ports244.json' with {type:'json'}
import e259 from '../exterior/ports259.json' with {type:'json'}
import fg260 from '../exterior/ports260.json' with {type:'json'}
import e263 from '../exterior/ports263.json' with {type:'json'}
import fg264 from '../exterior/ports264.json' with {type:'json'}
import fg255 from '../exterior/ports255.json' with {type:'json'}
import de250 from '../exterior/ports250.json' with {type:'json'}
import fg251 from '../exterior/ports251.json' with {type:'json'}
import de245 from '../exterior/ports245.json' with {type:'json'}
import fg246 from '../exterior/ports246.json' with {type:'json'}
import {portEnvelope} from './envelope244.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,nav} from './walk.js'

const registered=[
 ...marks461.map(([,k,s,,,,room])=>['E',k,s,300,room]),
 ...marks465.map(([,k,s,d,,,room])=>['F',k,s,d,room]),
 ...marks469.map(([,k,s,d,,,room,rise])=>['G',k,s,d,room,rise]),
 ...stern513.map(([,k,s,d,,,room])=>['E',k,s,d,room]),
 ...crew509.map(([,k,s,d,,,room])=>['E',k,s,d,room]),
 ...linen505.map(([,k,s,d,,,room])=>['F',k,s,d,room]),
 ...marks497.map(([,k,s,d,,atlas,room,shift])=>[atlas[0],k,s,d,room,0,shift]),
 ...marks485.map(([,k,s,d,,atlas,room,shift])=>[atlas[0],k,s,d,room,0,shift]),
 ...marks477.map(([,k,s,d,,atlas,room,shift])=>[atlas[0],k,s,d,room,0,shift]),
 ...marks473.map(([,k,s,d,,,room,shift])=>['G',k,s,d,room,0,shift])
].map(([deck,k,s,diameter,room,rise=0,shift=0])=>{
 const mark=original244.find(([hand,t,,D,band])=>hand===k&&t===s&&D===diameter/1000&&band===deck)
 assert(mark)
 return {mark:shift?[...mark,0,.383*mark[3],shift]:mark,room,rise}
})
const liningPorts=[...de245,...fg246,...de250,...fg251,...fg255,...e259,...fg260,...e263,...fg264]
export async function inspectBank(level,ids,regions,margin=.2){
 const parts=new Map()
 for(const region of ['shell',...regions]){
  const bytes=readFileSync('dist/form/'+region+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    const name=o.parent?.userData.name==='Hull | station loft'?'loft'+o.id:o.userData.name
    if(!o.isMesh||!/^loft\d+$|^shell\.(chalk|deck|Lights\.glass|LowerLeaf\.deck)$|^(well|bridge|amidships|after|stern)\.FixedJamb\.LowerLeaf\.(chalk|iron)$/.test(name))return
    o.material.side=DoubleSide
    o.geometry.boundsTree=new MeshBVH(o.geometry)
    o.raycast=acceleratedRaycast
    parts.set(name,o)
  })
 }
 const loft=[...parts.keys()].filter(n=>n.startsWith('loft'))
 let rays=0
 function probe(names,x,s,h,dx,ds,dy,limit=.3){
  rays++
  const ray=new Raycaster(new Vector3(x,floor(x,-s,level)+h,s),new Vector3(dx,dy,ds),0,limit)
  ray.firstHitOnly=true
  const hit=ray.intersectObjects(names.map(n=>parts.get(n)),false)[0]
  if(!hit&&names===loft){
    assert(x===0&&Math.abs(dx)===1)
    return portEnvelope(ray,parts.get('shell.Lights.glass'))
  }
  return hit?.distance
 }
 const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
 const banks=rows.slice(1).map(r=>r.split(',')).filter(r=>r[2]===level)
 let min=Infinity,missing=0
 for(const i of ids){
  const id='R36-'+String(i).padStart(3,'0')
  const [,,k,,...values]=rows.find(row=>row.startsWith(id+',')).split(',')
  const [a,b,l,r,primary,x,w]=values.map(Number),hand=Math.sign(x)
  assert.equal(k,level)
  const cold=(i>=218&&i<=222)||(i>=233&&i<=235)
  const engineer=(i>=227&&i<=231)||(i>=240&&i<=244)
  const head=level==='N'?2.42:(i>=253&&i<=257||i>=312&&i<=315)?2.29:(i>=223&&i<=226||i>=236&&i<=239)?2.18:i>=209&&i<=214?2.38:[232,245].includes(i)?2.20:engineer?2.15:level==='E'||level==='m'&&i>=166&&i<=171?2.39:level==='f'&&i<=188?2.21:['i','f'].includes(level)?2.19:['h','l'].includes(level)?2.32:2.21
  const side=primary>a&&primary<b,dir=side?0:primary===a?1:-1
  const stations=[primary,...nav.leaves.filter(d=>d.secondary&&d.level===k&&d.s>a&&d.s<b&&Math.abs(d.x-x)<.001).map(d=>d.s)]
  for(const h of [-.085,.01,.5,1,1.5,head-.01,head+.04])for(let j=0;j<=20;j++){
    const z=a-.037+(b-a+.074)*j/20
    // Where the room crosses the centreline, check each side independently.
    for(const direction of cold&&l<0&&r>0?[-1,1]:[hand]){
      const edge=(direction<0?-l:r)+.051
      const d=probe(loft,0,z,h+floor(direction*edge,-z,k)-floor(0,-z,k),direction,0,0,15)
      if(!d)missing++
      else min=Math.min(min,d-edge)
    }
  }
  function check(value,target,label){
    assert(Math.abs(value-target)<(label==='partition' ? .001 : .012),[id,label,value,target])
  }
  const wall=['shell.chalk']
  // Keep samples inside the 74 mm walls of the short N lockers.
  // Stay below the centreline seam covers which start 112 mm up.
  const trim=level==='N'||i===311?.065:0
  const probeHeight=level==='N'?.08:.12
  // After bank interiors are already sampled in check-108.
  if(level!=='n')for(let i=0;i<14;i++)for(let j=0;j<12;j++){
    const X=l+trim+(r-l-2*trim)*(i+.5)/14,S=a+trim+(b-a-2*trim)*(j+.5)/12
    const bottom=probe(['shell.deck'],X,S,probeHeight,0,0,-1)
    if(id==='R36-232'&&X> -6.69&&X< -4.63&&S>9.16&&S<10.12)assert.equal(bottom,undefined,'port baggage stair aperture')
    else check(bottom,probeHeight,'floor')
    // The brine door lintel in R36-224 starts at 2.013 m. Test its
    // underside here and sample the overhead on both sides of it.
    if(id==='R36-270'&&Math.abs(S-primary)<.045&&Math.abs(X-x)<.355){
      // The one-pitch D return samples the transverse door lintel.
      check(probe(wall,X,S,2,0,0,1),.013,'D lintel')
      for(const ds of [-.10,.10])check(probe(wall,X,S+ds,2,0,0,1),head-2,'ceiling')
    }else if(id==='R36-224'&&Math.abs(X-nav.brine196.gate[0])<.045&&Math.abs(S-nav.brine196.gate[1])<.43){
      check(probe(wall,X,S,2,0,0,1),.013,'lintel')
      for(const dx of [-.10,.10])check(probe(wall,X+dx,S,2,0,0,1),head-2,'ceiling')
    }else check(probe(wall,X,S,2,0,0,1,level==='N'?.45:.4),head-2,'ceiling')
  }
  // Between two banks 80 mm apart start in the 6 mm nominal gap.
  for(const across of [false,true])for(const sign of [-1,1]){
    const line=across?(sign<0?l:r):(sign<0?a:b)
    const pair=((level==='E'&&(hand<0||i>=209&&i<=214))||level==='i'||level==='m'||level==='N')&&!across&&banks.some(row=>
      Math.abs(+row[sign<0?5:4]-line-sign*.08)<.0001&&+row[6]<r&&+row[7]>l)
    // R36-283 adjoins the end of Scotland Road. The 33 mm gap there
    // lets the same 40 mm origin measure the near face of its wall.
    // The stepped aft return of 209 ends at 5.27 m. Its main box
    // alone no longer identifies the paired bulkhead ahead of 210.
    const double=!across&&(((i===283||i===210)&&sign<0)||engineer||pair||(level==='E'&&[122.39,159.59].includes(line))||[188.06,55.82,56,78.92,79,140.08,122.38,139.36,119,118.92,6.52,6.6,6.56,6.64,22.08,189.21,189.3,22.1764,187.98,16.81,16.89,198.32,198.40,183.47,183.55,188.82,188.90].includes(line))
    // The starboard wall of the G stores alley is still port of centre.
    // The N centreline pair opens on its outboard faces.
    const entry=across===side&&sign===(side?(cold||level==='N'||i>=305&&i<=311?(x===l?-1:1):-hand):-dir)
    // On E, measure transverse partitions beyond the 87 mm alley post.
    const inset=level==='N'?.075:level==='E'&&!across?.095:.055
    for(let j=0;j<=32;j++){
      const along=across?a+.055+(b-a-.11)*j/32:l+inset+(r-l-2*inset)*j/32
      // 508. At J the inboard corner of each service bay steps around
      // the new lateral doorway. Trace both legs of that return.
      const jog=(i===166||i===169)
      const X=across?(jog&&entry&&along<110.453?hand*7.507:line):along
      const S=across?along:(jog&&sign<0&&Math.abs(along)<7.507?110.453:line)
      const dx=across?sign:0,ds=across?0:sign
      const inner=level==='N'?.075:.05
      const u=X-inner*dx,v=S-inner*ds
      // E has a separate 26 mm lining 120 mm below deck. Start in the air gap.
      const depth=level==='E'&&i>=136&&i<=140 ? .102 : .15
      check(probe(['shell.deck'],u,v,-depth,0,0,1),depth-.085,'soffit')
      // Sample below the 18 mm start of the projecting skirting.
      const foot=level==='E'&&i>=132&&i<=140 ? .012 : .1
      check(probe(['shell.deck'],u,v,foot,0,0,-1),foot,'floor')
      check(probe(wall,u,v,2.1,0,0,1,level==='N'?.35:.3),head-2.1,'overhead')
      check(probe(wall,u,v,head+(engineer?.05:.09),0,0,-1),engineer?.01:.05,'cap')
      // Study 174. The registered-letter threshold shared with room 180
      // is probed as the primary entrance of 316.
      if(i===180&&!across&&sign<0&&Math.abs(X-8.95)<=.43)continue
      // The shared K–L transverse door is checked from both sides as
      // the primary door of 223 or 236. The working bay has its own leaf.
      if([224,237].includes(i)&&!across&&sign<0&&nav.leaves.some(d=>
        d.via192&&Math.abs(d.s-line)<.001&&Math.abs(d.x-X)<=.43))continue
      // 603. Follow the clipped brine wall. Between its forward
      // end and the oil group the two inspection paths now meet.
      if(i===224&&entry&&S>135&&S<nav.brine196.corner[1]){
        const {box:[a,,,r],corner:[tip,c]}=nav.brine196
        for(const h of [.004,1.48,head-.004])for(const dir of [-1,1]){
          if(S<a)assert.equal(probe(wall,X-.08*dir,S,h,dir,0,0),undefined)
          else check(probe(wall,tip+(r-tip)*(S-a)/(c-a)-.08*dir,S,h,dir,0,0),.043,'partition')
        }
        continue
      }
      if(entry&&stations.some(s=>Math.abs(along-(across?s:x))<=(i>=305&&i<=311||(level==='g'||level==='f'&&i>=258&&i<=281)&&w<.70?w/2+.018:.43)))continue
      for(const h of [.004,1.48,head-.004]){
        for(const offset of [-.08,double ? .04 : .08]){
          const d=-Math.sign(offset)
          // Starboard forward partition shares an existing 80 mm wall.
          // The outer ice room face coincides with the 60 mm provisions stair cheek.
          // The mail stair foot closes 50 mm forward of its station on the sorting side.
          const crewEnd=!across&&((i===212&&sign<0&&X<7.34)||([211,214].includes(i)&&sign>0&&Math.abs(X)<7.85))
          // The N rooms share the landing's 80 mm forward wall.
          // At O the fixed cheek between the X179 jamb and the port lining
          // projects to x = −4.0986 m. Cabin-side probes still see the lining.
          const cheek=i===126&&entry&&across&&offset>0&&Math.abs(S-194.0836)<.037
          const half=cheek?.0614:level==='N'&&!across&&line===209.32 ? .040 : crewEnd ? .040 : i===181&&!across&&sign>0&&X<6.59&&offset<0 ? .050 : k==='m'&&!across&&S===109.74 ? .048 : i===218&&across&&sign<0&&offset>0 ? .060 : level==='E'&&entry&&(i<209||i>=305&&i<=311) ? .041 : level==='f'&&!across&&line===38.6356&&X>0 ? .045 :
                     !across&&X>-7.85&&((i===185&&sign>0)||(i===186&&sign<0)) ? .040 :
                     !across&&sign<0&&(i===172&&X<7.34) ? .040 : .037
          const checkFace=height=>probe(wall,X+dx*offset,S+ds*offset,height,d*dx,d*ds,0)
          const distance=checkFace(h)
          if(distance==null&&across&&(Math.abs(X)>6||registered.some(entry=>entry.room===i))){
            // Only a registered opening may interrupt a lining. Require its
            // pane and check the original face both above and below the bore.
            const z=floor(X+dx*offset,-S,level)+h
            const atGap=([hand,s,y,D,,,,r=.383*D,shift=0],rise=0)=>hand===Math.sign(X)&&Math.hypot(s+shift-S,y+rise-z)<=r+.001
            const extra=registered.find(({mark,room,rise})=>i===room&&atGap(mark,rise))
            const port=extra?.mark??liningPorts.find(mark=>atGap(mark))
            assert(port,[id,'unexpected gap',X,S,z])
            const [hand,,y,D,,,,,shift=0]=port
            const ray=new Raycaster(new Vector3(X,z-(extra?.rise??0),S-shift),new Vector3(hand,0,0),0,extra?3.10:1.6)
            assert(ray.intersectObject(parts.get('shell.Lights.glass'),false).length,[id,'missing glass',S])
            for(const v of [-.46,.46])check(checkFace(h+y+(extra?.rise??0)-z+v*D),Math.abs(offset)-half,'partition')
          }else check(distance,Math.abs(offset)-half,'partition')
        }
      }
    }
  }
  for(const s of stations){
  const jamb=(s<15.24?'well':s<65?'bridge':s<128?'amidships':s<184?'after':'stern')+'.FixedJamb.LowerLeaf.'
  // Study 478 jambs begin at 425.5 mm. Probe inside each post, clear
  // of the running gap, and use the lower header for the 1.97 m ray.
  const compact=i===248||i===249
  const edge=compact?.429:(level==='g'||level==='f'&&i>=258&&i<=281)&&w<.7?w/2+.011:.422
  for(const sign of [-1,1])for(const offset of [-edge,-.30,0,.30,edge]){
    const dx=side?sign:0,ds=side?0:sign
    for(const h of [.008,.18,1.35,1.97,1.99,2.005]){
      const target=h<.015?jamb+'iron':h>(compact?1.96:1.975)||Math.abs(offset)>w/2?jamb+'chalk':'shell.LowerLeaf.deck'
      const X=x+offset*Math.abs(ds)-.19*dx,S=s+offset*Math.abs(dx)-.19*ds
      const d=probe([target],X,S,h+floor(x,-s,k)-floor(X,-S,k),dx,ds,0,.38)
      assert(d!==undefined,[id,target,h,sign,offset])
    }
  }
  }
 }
 assert.equal(missing,0)
 assert(min>margin)
 console.log(ids.length,level,'rooms',rays,'probes, minimum hull margin',min.toFixed(3))

}
