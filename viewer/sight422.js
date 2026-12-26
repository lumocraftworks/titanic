// Compare the on-screen portion of each mirror, not its enclosing sphere.
// Clip in homogeneous space before dividing by w, including at the near plane.
// Two scratch polygons are shared by successive candidates in the same frame.
import {Vector4} from 'three'
const scratch=()=>Array.from({length:16},()=>new Vector4())
const first=scratch(),second=scratch()
const sides=['x','y','z']
export function projected422(plate,matrix){
 let total=0
 const {right,center}=plate
 for(const pane of plate.panes??[null]){
   const w=pane?.w??plate.width/2,h=pane?.h??plate.height/2
   let src=first,dst=second,n=4
   for(let j=0;j<4;j++){
     const x=(pane?.x??0)+(j===1||j===2?w:-w)
     const y=(pane?.y??0)+(j>=2?h:-h)
     src[j].set(center.x+x*right.x,center.y+y,center.z+x*right.z,1).applyMatrix4(matrix)
   }
   for(const axis of sides)for(let sign=-1;sign<=1;sign+=2){
     if(!n)break
     let a=src[n-1],da=a.w+sign*a[axis],count=0
     for(let i=0;i<n;i++){
       const b=src[i],db=b.w+sign*b[axis]
       if((da<0)!==(db<0))dst[count++].lerpVectors(a,b,da/(da-db))
       if(db>=0)dst[count++].copy(b)
       a=b
       da=db
     }
     n=count
     const tmp=src
     src=dst
     dst=tmp
   }
   let area=0
   for(let i=0;i<n;i++){
     const a=src[i],b=src[(i+1)%n]
     area+=(a.x*b.y-b.x*a.y)/(a.w*b.w)
   }
   total+=Math.abs(area)/8
 }
 return total
}

// Only reject if a single continuous partition cuts the rays to both
// horizontal ends. A glimpse through a doorway still qualifies.
export function hidden422(eye,p){
 for(const [a,b,l,r] of p.walls){
   const cross=b-a<r-l
   const u=cross?eye.z:eye.x,v=cross?eye.x:eye.z
   const at=(cross?a+b:l+r)/2
   const du=(cross?p.center.z:p.center.x)-u,dv=(cross?p.center.x:p.center.z)-v
   const wu=(cross?p.right.z:p.right.x)*p.width/2,wv=(cross?p.right.x:p.right.z)*p.width/2
   const t=(at-u)/(du+wu),q=(at-u)/(du-wu)
   if(!(t>0&&t<1&&q>0&&q<1))continue
   const x=v+t*(dv+wv),y=v+q*(dv-wv)
   if(Math.min(x,y)>(cross?l:a)&&Math.max(x,y)<(cross?r:b))return true
 }
 return false
}

// Segment intersection in plan. Test both ends against the same swinging
// panel, leaving partial slivers available as the door opens.
function crosses(ex,ez,x,z,d){
 const u=x-ex,v=z-ez,a=d.hx-ex,b=d.hs-ez
 const den=u*d.ds-v*d.dx
 if(Math.abs(den)<1e-9)return false
 const t=(a*d.ds-b*d.dx)/den,k=(a*v-b*u)/den
 return t>0&&t<1&&k>0&&k<d.w
}
export function masked422(eye,p){
 const {x,z}=p.center,w=p.width/2,dx=w*p.right.x,dz=w*p.right.z
 for(const d of p.panels){
   if(crosses(eye.x,eye.z,x+dx,z+dz,d)&&crosses(eye.x,eye.z,x-dx,z-dz,d))return true
 }
 return false
}
