// Run after the GLB export. Study 413 checks light bores, headroom and entry routes.
import archived from './branch420-baseline.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,shortcuts,views} from './walk.js'
import {doorSystem} from './doors.js'
import {beyond,hinge,measure} from './fixture-audit.mjs'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const rooms=[...nav.lowerRooms.slice(319,323),...nav.lowerRooms.slice(127,131)]
const doors=rooms.map(r=>sys.leaves.find(d=>d.label===r[5]))
const frames=nav.fit416
assert.deepEqual(frames.map(([id,n,,,,,,up])=>id+'/'+n+(up?'+2':'')),
 ['E-1/1+2','E-2/1','E-2/3','E-3/1+2','E-3/3','E-4/1+2','E-4/3','E-5/1+2','E-5/3',
  'E-6/1+2','E-6/3','E-7/1+2','E-7/3','E-8/1+2','E-8/3'])
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const beds=[],jambs=[]
for(const key of ['bridge','fine-bridge','shell']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!(/\.LowerLeaf\.|\.Berth416\./).test(name))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,geo,o.material))return
   const v=(geo.index?geo.toNonIndexed():geo).attributes.position.array
   if(name.includes('.Berth416.'))beds.push(...v)
   if(!name.includes('.FixedJamb.'))return
   for(let i=0;i<v.length;i+=9){
     const x=(v[i]+v[i+3]+v[i+6])/3,s=(v[i+2]+v[i+5]+v[i+8])/3
     // The heads of two F Deck frames also enter the old global elevation band.
     if(doors.some(d=>Math.abs(v[i+1]-d.z-1)<1.25&&Math.abs(x-d.x)<.46&&Math.abs(s-d.s)<.22))
       jambs.push(...v.subarray(i,i+9))
   }
 })
}
function mesh(v){
 assert(v.length>=9*10)
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(v,3))
 geo.boundsTree=new MeshBVH(geo)
 geo.computeBoundingBox()
 return geo
}
const fixed=mesh(beds),margin=measure(fixed,mesh(jambs))
assert(margin>.005,margin)
assert.equal(jambs.length,48*8*9)
for(const [id,no,x,s,w,h,,upper] of frames){
 const v=[]
 for(let i=0;i<beds.length;i+=3)if(Math.abs(beds[i]-x)<w/2+.001&&Math.abs(beds[i+2]-s)<h/2+.001)
    v.push(...beds.slice(i,i+3))
 const {min,max}=mesh(v).boundingBox
 const pillow=[]
 for(let j=0;j<v.length;j+=3)if(Math.abs(v[j+1]-floor(x,-s,'E')-.655)<.003)pillow.push(v[j+2])
 assert(pillow.length>=8)
 near((Math.min(...pillow)+Math.max(...pillow))/2,s+(['E-3/1','E-4/3','E-5/3','E-6/1','E-7/1','E-8/3'].includes(id+'/'+no)?1:-1)*(h/2-.237))
 near(max.x-min.x,.741);near(max.z-min.z,1.974)
 near(max.y-floor(x,-s,'E'),upper?2.129:1.031,.005)
 assert(!clear(x,-s,'E'))
}
const bodyMargins=[]
for(const [i,d] of doors.entries()){
 const [,x,y,,,level]=views[shortcuts.indexOf((i<4?'EBED416':'EBED428')+'ABCDEFGH'[i])]
 assert(level==='E'&&clear(x,y,level))
 const v=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
 const leaf=mesh(v)
 const swung=leaf.clone().applyMatrix4(hinge(d,180))
 swung.computeBoundingBox()
 const b=swung.boundingBox
 const openMargin=Math.max(b.min.x-d.x,d.x-b.max.x)-.21
 assert(openMargin>.004,[d.label,openMargin])
 bodyMargins.push(Math.round(openMargin*1000))
 for(let t=0;t<=180;t++)assert(beyond(fixed,leaf,hinge(d,t),.005),[d.label,t/2])
}
const aisle=(a,b)=>frames[b][2]-frames[a][2]-.741
for(const j of [3,7,11])near(aisle(j,j+1),.494)
near(aisle(5,6),.831);near(aisle(9,10),1.102);near(aisle(13,14),1.102)
console.log({bodyMargins,bedTriangles:beds.length/9,jambTriangles:jambs.length/9,jambClearance:margin,sweeps:doors.length*181})
// Reproduce the published study 420 drawing with its contemporary inputs.
// The geometry and route checks above always exercise the current export.
{
const nav=archived
const rooms=Object.values(nav.lowerRooms).slice(-4)
const doors=doorSystem(nav.leaves,[],nav.obstacles).leaves.filter(d=>d.label.startsWith('E Deck · E-'))
const frames=nav.fit416
const ink='#16394d',paper='#fbf9f2',teal='#026760',green='#c9e8de',brown='#9d4f20',grey='#e7e5dc'
const X=x=>51+(x-7.52)*95,Y=t=>145+(t-15.7656)*95
const f=n=>n.toFixed(2)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="810" viewBox="0 0 1050 810" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Seven lower berths and three upper positions on E Deck</title>\n'+
 '<desc id="desc">The forward pair face the after cabins across a branch passage. E-3 and E-4 have staggered beds.</desc>\n'+
 '<rect width="1050" height="810" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
function line(points,col=ink,size=2,dash='none'){
 svg+='<polyline stroke="'+col+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'" fill="none" points="'+points.map(([x,t])=>f(X(x))+','+f(Y(t))).join(' ')+'"/>\n'
}
function rect(l,r,u,v,color,edge='none'){
 svg+='<rect x="'+f(X(Math.min(l,r)))+'" y="'+f(Y(u))+'" width="'+f(Math.abs(l-r)*95)+'" height="'+f((v-u)*95)+'" fill="'+color+'" stroke="'+edge+'"/>\n'
}
function txt(u,v,t,size=16,color=ink,anchor='middle',bold=false){
 svg+='<text x="'+f(u)+'" y="'+f(v)+'" text-anchor="'+anchor+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+t+'</text>\n'
}
function caption(x,t,label,color=ink,size=16){txt(X(x),Y(t)+5,label,size,color,'middle',true)}
const [s,c,d,jog]=nav.eBranch413
const divider=rooms[2][4]
const [,fore,,L,F]=rooms[0],R=rooms[1][4],aft=rooms[2][2]
txt(44,54,'E Deck   /   Seven bedsteads in four cabins',31,ink,'start',true)
txt(44,93,'Bow above    ·    Starboard to the right    ·    White Star berth numbers shown inside each frame',17,teal,'start')
rect(L,R,fore,aft,grey)
rect(L,R,c,d,green)
for(const [name,n,x,t,w,h,k,upper] of frames){
 const a=t-h/2,b=t+h/2,u=x-w/2,v=x+w/2
 rect(u,v,a,b,'#fff',teal)
 const pillow=a<19?a+.07:b-.40
 rect(u+.13,v-.13,pillow,pillow+.33,green)
 if(upper)rect(u,u+.10,a,b,brown)
 caption(x+(upper?.04:0),t,upper?'1 + 2':String(n),teal,16)
}
line([[L,c],[L,fore],[R,fore],[R,aft],[L,aft],[L,d]],ink,5)
line([[F,fore],[F,c]],ink,5)
line([[divider,d],...jog.map(([t,x])=>[x,t]),[jog[1][1],aft]],ink,5)
for(const t of [c,d])line([[L,t],[R,t]],ink,5)
for(const {x,s:t,hx,w,turn} of doors){
 const sign=Math.sign(x-hx)
 line([[hx,t],[hx+w*sign,t]],green,6)
 line([[hx,t],[hx,t-turn*sign*w]],brown,3)
 line(Array.from({length:19},(_,i)=>[hx+sign*w*Math.cos(i*Math.PI/36),t-turn*sign*w*Math.sin(i*Math.PI/36)]),brown,1.4,'4 3')
}
for(const t of [16.25,18.05,19.9])line([[R,t-.14],[R,t+.14]],'#389ec6',6)
caption(8.8,16.55,'E-1');caption(10.5,16.55,'E-2')
caption(8.56,21.06,'E-3');caption(10.35,21.06,'E-4')
caption(9.6,s,'From alley   →    '+Math.round((d-c-.074)*1000)+' mm clear',teal)
function note(y,label,lines){
 txt(510,y,label,20,teal,'start',true)
 lines.forEach((t,i)=>txt(510,y+32+i*25,t,16,ink,'start'))
}
note(160,'Reading the White Star plan',[
 'E-1 has two positions in one footprint. E-2 has',
 'two lower beds, numbered 1 and 3. E-3 and E-4',
 'each add an upper berth above position 1.',
 'Brown edges show folded uppers. The mechanism',
 'in E-1 is an inference. Blue marks show side lights.'])
note(370,'Testing the fit',[
 'Each lower frame measures 1,974 × 741 mm.',
 'Study 420 moves the after partition forward.',
 'The after beds are staggered by 860 mm, leaving',
 '494 mm between frames in E-3 and 497 mm in E-4.',
 'E-4 opens on its outboard hinge.'])
note(575,'What remains uncertain',[
 'Door hands, widths, pillow ends, exact partitions',
 'and frame sizes are fit trials. Additional furniture',
 'and a possible link to E-5 remain under review.'])
line([[L,22.05],[L+1,22.05]],ink,4)
txt(X(L+1)+10,Y(22.05)+5,'1 m',16,ink,'start')
txt(510,748,'416    /    Love collection L2021.003.002    /    Sheet 004',15,teal,'start',true)
svg+='</g></svg>\n'
const file='docs/plan-416.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)

}
// The generic lower-room label can include an inference suffix. Keep the
// identity and the estimated fit separately sourced in the evidence panel.
import {evidence} from './evidence.js'
for(const d of doors){
 const entry=evidence(d.label+' · inferred')
 assert.equal(entry.summary,'Use documented · layout estimated')
 assert(entry.items.some(([label])=>label==='Berths'))
 assert(entry.links.some(([url])=>url.endsWith('love_art_004.jpg')))
}
