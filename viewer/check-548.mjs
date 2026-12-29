// Study 548. Run against a fresh shell. No model or source files are written.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,floor} from './walk.js'

const ft=.3048,beam=46*ft,step=850*ft/24,low=32.25*ft
const AP=q.frameZero+(6121-1029)*850*ft/(11229-1029) // study 355
const {bulkheads:{N,O}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const station=i=>AP-(i-1)*step
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const round=x=>+x.toFixed(3)
near(q.beam,2*beam)
near(q.water-q.keel,(34+7/12)*ft)
near(O-N,54*ft)
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
const hull=scene.children.find(o=>o.userData.name==='Hull | station loft')
assert(hull)
scene.updateMatrixWorld(true)
hull.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
})
function width(s,h,sign=-1){
 const ray=new Raycaster(new Vector3(sign*16,h+q.keel,s),new Vector3(-sign,0,0),0,16)
 const hit=ray.intersectObject(hull,true)[0]
 assert(hit,['No loft at station, height, side',s,h,sign])
 return sign*hit.point.x
}
function edge(s,k,sign=-1){
 let x=10
 const height=()=>floor(sign*x,-s,k)-q.keel
 for(let j=0;j<6;j++)x=width(s,height(),sign)
 near(width(s,height(),sign),x)
 return [x,height()]
}

// Halpern Appendix B. Use numbered stations, skipping intervening curves.
// Crop origin and calibration are in sprint548.md. Columns are hand readings.
const upper=u=>(1035.5-u)*beam/(1035.5-77.5)
const rowE=[713,439,259.5,165.5]
// The separate 48 ft grid in the underlying picture is 14 px higher than
// the row predicted by the blue reference. Bracket both registrations.
const grid48=[702,429,253,162.5]
near((1513-532)*low/659,48*ft,.004)
for(const [y,cols] of [[342,[521.5,307,194.5,138]],[532,rowE],[705,[801,544,335,206]]]){
 const h=(1513-y)*low/659
 const measured=cols.map(upper),mesh=cols.map((_,i)=>width(station(i+2),h))
 console.log('Aft sections 2–5, height, figure and port shell',round(h),measured.map(round),mesh.map(round))
}
// Hermite interpolation between 3 and 4, with the same harmonic slope
// rule as exterior/loft.py. All four points are equally spaced.
function atO(cols,shift=0){
 const [a,b,c,d]=cols.map(upper),t=(station(3)+shift-O)/step
 assert(0<t&&t<1&&a<b&&b<c&&c<d)
 const mean=(x,y)=>2*x*y/(x+y)
 const chord=b+(c-b)*t
 const cubic=b+(c-b)*t*t*(3-2*t)+t*(1-t)*((1-t)*mean(b-a,c-b)-t*mean(c-b,d-c))
 return {chord,cubic}
}
const readings=[]
for(const base of [rowE,grid48]){
 const set=[]
 for(let mask=0;mask<32;mask++){
   const cols=base.map((u,j)=>u+((mask&(1<<j)) ? 10 : -10))
   set.push(atO(cols,(mask&16) ? .5 : -.5).cubic)
 }
 readings.push(...set)
 console.log('O chord, cubic, min and max', [atO(base).chord,atO(base).cubic,Math.min(...set),Math.max(...set)].map(round))
}
const limits=[Math.min(...readings),Math.max(...readings)]
const [x,h]=edge(O,'E')
near(h,(1513-532)*low/659,.03)
near(x,edge(O,'E',1)[0],.01)
const plate=(1028-145)/2*(O-N)/(1664-1025) // study 542
assert(limits[0]<x&&x<limits[1]&&limits[1]<plate)
console.log('O, E height, port, combined sensitivity bounds, plate', [O,h,x,...limits,plate].map(round))

// Separate transverse calibration on the lower row. Unresolved midbody
// sections are taken at full beam. The perpendiculars are zero endpoints.
const aft=[1030,848,611,402,252,160,107,86,78,75]
const fore=[26,171,335,499,658,801,910,967,983,985]
function numbered(a,f){
 return [...a.map(u=>(1030-u)*beam/955),...Array(25-a.length-f.length).fill(beam),
   ...f.map(u=>(u-26)*beam/959).reverse()]
}
const observed=numbered(aft,fore)
const mesh=observed.map((_,i)=>i===0||i===24?0:width(station(i+1),low))
function simpson(values){
 assert.equal(values.length,25)
 let sum=0,moment=0
 for(const [i,x] of values.entries()){
   const w=x*(i===0||i===24?1:i%2?4:2)
   sum+=w
   moment+=w*i
 }
 return [2*step*sum/(3*ft**2),moment/sum*step/ft]
}
const [area,centre]=simpson(observed)
near(area/59889,1,.01)
near(centre,415,1)
// Negative control. Counting unnumbered curves as full stations at both
// ends displaces the rest of the array and grossly understates area.
const wrong=numbered([aft[0],948,aft[1],728,...aft.slice(2)],
                     [fore[0],93,fore[1],255,...fore.slice(2)])
const [misread]=simpson(wrong)
assert(misread<.90*59889)
console.log('Wrong spacing, sq ft',round(misread))
console.log('25 sections, sq ft and ft forward of AP, diagram and shell',
 [area,centre].map(round),simpson(mesh).map(round))
for(const [i,rows] of [[18,1099.5-57.5],[19,1068-80]]){
 const s=station(i),[g,z]=edge(s,'g')
 const plan=rows/2*54*ft/(1278-641)
 const u=641+(38.6356-s)*(1278-641)/(54*ft)
 near(u,i===18?670:1088,.51)
 console.log('Forward section, station, low diagram and shell, G height, G plan and shell',
   [i,s,observed[i-1],mesh[i-1],z,plan,g].map(round))
}

// Pressure test only. Perturb copies of submerged vertices, never the
// loaded scene. A beam cap and a taper at the centreline keep points inside
// their proper half. This does not produce a fair or installable surface.
function trial(p,bottom){
 if(bottom===null)return
 const u=(AP-p.z)/step,i=Math.floor(u)
 if(i<0||i>=24)return
 const delta=j=>observed[j]-mesh[j]
 const correction=delta(i)+(u-i)*(delta(i+1)-delta(i))
 const gain=Math.max(0,Math.min(1,(p.y-q.keel-bottom)/(low-bottom)))
 const x=Math.abs(p.x)
 p.x=Math.sign(p.x)*Math.min(beam,x+Math.min(1,x)*gain*correction)
}
// Integrate volume from the first moment of each face projected on y,z.
// The horizontal cap has zero projected area. Integrate waterplane strips
// and their longitudinal moments independently at both drafts.
function hydro(bottom){
 const upper={vol:0,a:0,m:0},lower={vol:0,a:0,m:0},y=q.keel+low
 function volume(r,a,b,c){
   const dx=(b.y-a.y)*(c.z-a.z)-(c.y-a.y)*(b.z-a.z)
   const contribution=dx*(a.x+b.x+c.x)/6
   assert(contribution>=-1e-6)
   r.vol+=contribution
 }
 function strip(r,a,b){
   const x=Math.abs(a.x),w=Math.abs(b.x),ds=Math.abs(b.z-a.z)
   r.a+=ds*(x+w)/2
   r.m+=ds*((2*x+w)*a.z+(x+2*w)*b.z)/6
 }
 hull.traverse(o=>{
   if(!o.isMesh)return
   const {index,attributes}=o.geometry
   const pt=i=>new Vector3().fromBufferAttribute(attributes.position,index.getX(i)).applyMatrix4(o.matrixWorld)
   for(let i=0;i<index.count;i+=3){
     const points=[pt(i),pt(i+1),pt(i+2)]
     const [a,b,c]=points
     const min=Math.min(a.y,b.y,c.y),max=Math.max(a.y,b.y,c.y)
     assert(min>=q.water-.001||max<=q.water+.001)
     if(max>q.water+.001)continue
     for(const p of points)trial(p,bottom)
     volume(upper,a,b,c)
     const edge=points.filter(p=>Math.abs(p.y-q.water)<.001)
     if(edge.length===2)strip(upper,...edge)
     if(max<=y){volume(lower,a,b,c);continue}
     if(min>=y)continue
     const clipped=[],cuts=[]
     for(const [u,v] of [[a,b],[b,c],[c,a]]){
       if(u.y<=y)clipped.push(u)
       if((u.y<=y)!==(v.y<=y)){
         const cut=u.clone().lerp(v,(y-u.y)/(v.y-u.y))
         clipped.push(cut)
         cuts.push(cut)
       }
     }
     assert.equal(cuts.length,2)
     strip(lower,...cuts)
     for(let j=2;j<clipped.length;j++)volume(lower,clipped[0],clipped[j-1],clipped[j])
   }
 })
 const tons=upper.vol/(35*ft**3),tpi=upper.a/(35*12*ft**2)
 const lowTons=lower.vol/(35*ft**3),sqft=lower.a/ft**2,lcf=(AP-lower.m/lower.a)/ft
 if(bottom===null){
   // Existing project limits on the unmodified GLB. The coarser Simpson
   // estimate is a cross-check on the segment integration and station order.
   near(tons/52310,1,.02)
   near(tpi/143.8,1,.02)
   near(simpson(mesh)[0]/sqft,1,.003)
   near(simpson(mesh)[1],lcf,.5)
 }
 console.log(bottom===null?'Current':'Trial from '+bottom+' m',
   [tons,tpi,lowTons,sqft,lcf].map(round))
}
console.log('Load tons, tons/in, lower tons, lower sq ft, lower ft forward of AP')
for(const bottom of [null,0,3.66,7.32])hydro(bottom)
