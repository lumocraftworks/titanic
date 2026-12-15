"""Mechanical assemblies. Coordinates are rigid local metres, independent of deck slope."""
from math import sin, cos, pi, tau, sqrt, radians
from mathutils import Vector as V

class Parts:
    def __init__(self,batches,name,section,origin,direction=(1,0)):
        self.batches,self.name,self.section=batches,name,section
        self.origin=V(origin)
        self.axis=V((*direction,0)).normalized()
        self.left=V((self.axis.y,-self.axis.x,0))
        self.vertices={}
    def add(self,m,points,faces,near=False):
        key=(self.section if near else 'shell',m,self.name)
        v,f=self.batches.setdefault(key,([],[]))
        base=len(v)
        for x,y,z in points:
            a,b,c=self.origin+self.axis*x+self.left*y+V((0,0,z))
            v.append((a,-b,c))
        f.extend(tuple(base+i for i in poly) for poly in faces)
    def sweep(self,m,rows,near=False):
        n=len(rows[0])
        faces=[tuple(reversed(range(n)))]
        for k in range(len(rows)-1):
            for j in range(n):
                a=k*n+j;b=k*n+(j+1)%n
                faces.append((a,b,b+n,a+n))
        faces.append(tuple(range((len(rows)-1)*n,len(rows)*n)))
        self.add(m,[v for row in rows for v in row],faces,near)
    def pipe(self,m,points,r,near=False,n=8):
        pts=list(map(V,points))
        rows=[];u=None
        for i,p in enumerate(pts):
            t=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
            if u is None:u=t.orthogonal()
            u=(u-t*u.dot(t)).normalized()
            v=t.cross(u)
            rows.append([p+r*(cos(j*tau/n)*u+sin(j*tau/n)*v) for j in range(n)])
        self.sweep(m,rows,near)
    def rod(self,m,a,b,r,near=False,n=8):
        self.pipe(m,[a,b],r,near,n)
    def girder(self,m,a,b,w,h,near=False):
        t=(V(b)-V(a)).normalized()
        u=V((0,1,0)) if abs(t.y)<.95 else V((1,0,0))
        v=t.cross(u).normalized();u=v.cross(t)
        self.sweep(m,[[V(p)+i*w*.5*u+j*h*.5*v for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]] for p in (a,b)],near)
    def box(self,m,x,y,z,l,w,h,near=False):
        self.girder(m,(x-l/2,y,z+h/2),(x+l/2,y,z+h/2),w,h,near)

def crane(d,reach,height,r,small):
    # The local X axis is the slew heading, positive Y the driver's left.
    rod,box,beam=d.rod,d.box,d.girder
    f=.78 if small else 1
    foot=height*.23
    pivot=foot+.32*f
    head=height*.55
    rod('chalk',(0,0,-.10),(0,0,foot),r,n=32)
    for z in [.03,foot-.09]:
        rod('iron',(0,0,z),(0,0,z+.085),r+.045,n=32)
    rod('iron',(0,0,foot),(0,0,pivot-.06),.67*f,n=20)
    # Mast plates, sloping stays, jib web and flanges.
    for side in (-1,1):
        y=side*.29*f
        beam('iron',(-.25*f,y,pivot),(.02,y,head),.10*f,.44*f)
        beam('iron',(.46*f,y,pivot),(.12,y,head),.085*f,.14*f)
        rod('iron',(.1,y,head),(reach-.22,y*.5,height-.19),.029*f)
        for i in range(4):
            a=i/4;b=(i+1)/4
            beam('port',(-.18+.64*(i%2)-.26*a,y,pivot+a*(head-pivot)),
                 (-.18+.64*((i+1)%2)-.26*b,y,pivot+b*(head-pivot)),.054,.06,True)
    box('iron',-.03,0,pivot-.14,.89*f,.72*f,1.06*f)
    start=V((.38*f,0,pivot));end=V((reach,0,height))
    normal=(end-start).normalized().cross(V((0,1,0)))
    beam('port',start,end,.12*f,.31*f)
    for side in (-1,1):
        offset=normal*side*.154*f
        beam('iron',start+offset,end+offset,.30*f,.045*f)
        for j in range(1,23):
            a=start.lerp(end,j/23)+normal*.095*f
            rod('iron',a+V((0,side*.055*f,0)),a+V((0,side*.082*f,0)),.023*f,True,6)
    # Sheaves and hoist. Both rim centres are controlled by the crane spec.
    for x,z,rad in [(start.x,pivot,.20*f),(.1,head,.215*f),(reach,height,.27*f)]:
        rod('iron',(x,-.155*f,z),(x,.155*f,z),rad,n=20)
        rod('port',(x,-.19*f,z),(x,.19*f,z),rad*.75,True,18)
        rod('iron',(x,-.225*f,z),(x,.225*f,z),rad*.29,True,12)
    line=reach+.27*f
    d.pipe('iron',[(.1,0,pivot),(-.115*f,0,head),(.02,0,head+.215*f),
                   (reach,0,height+.27*f),(line,0,height),(line,0,height-1.18*f)],.021*f)
    bottom=height-1.18*f
    rod('iron',(line,0,bottom),(line,0,bottom+.48*f),.09*f,n=12)
    d.pipe('iron',[(line,0,bottom+.04)]+[(line+f*.14*cos(t*pi/8),0,bottom-.21*f+f*.14*sin(t*pi/8)) for t in range(4,17)],.035*f)
    # Machinery access, hinges and dogs facing away from the jib.
    box('port',-r-.02,0,.14,.08,.86*f,foot-.33,True)
    box('chalk',-r-.07,0,.19,.06,.75*f,foot-.44,True)
    for z in [.32,foot*.51,foot-.38]:
        for y in [-.35*f,.35*f]:rod('iron',(-r-.115,y-.09,z),(-r-.115,y+.09,z),.032,True)
    for i in range(20):
        x,y=(r-.08)*cos(i*pi/10),(r-.08)*sin(i*pi/10)
        rod('port',(x,y,foot),(x,y,foot+.06),.042,True,6)
    # One-sided footplate with railing and controller box.
    top=pivot-.02
    box('iron',-.10*f,.77*f,top-.115,1.35*f,1.08*f,.115)
    box('port',-.41*f,.55*f,top,.48*f,.44*f,.75*f,True)
    posts=[(-.73,.35),(-.73,1.26),(.08,1.26),(.54,1.26),(.54,.38)]
    for x,y in posts:
        rod('iron',(x*f,y*f,top),(x*f,y*f,top+.98*f),.027,True)
    for h in [.51,.98]:d.pipe('iron',[(x*f,y*f,top+h*f) for x,y in posts],.024,True)
    for j in range(3):
        x=.03+j*.15*f
        rod('iron',(x,.55*f,top),(x-.10,.62*f,top+.93*f),.022,True)
        rod('port',(x-.10,.62*f,top+.93*f),(x-.10,.62*f,top+1.03*f),.038,True)

def install_cranes(q,nav,batches,deck):
    for hold,level,s,x,r,reach,high,angle,section in q.cranes:
        for sign in [-1,1]:
            X=sign*x
            # Bearings measured from aft towards outboard, mirrored across CL.
            direction=(sign*sin(radians(angle)),cos(radians(angle)))
            name='Cargo.%s.%s'%(hold,'P' if sign<0 else 'S')
            parts=Parts(batches,name,section,(X,s,deck(X,s,level)),direction)
            crane(parts,reach*.3048,high*.3048,r,hold==4)
            nav['obstacles'].append([level,s-r,s+r,X-r,X+r])
