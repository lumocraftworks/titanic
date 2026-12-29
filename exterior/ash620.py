"""Low grated mouths on firing plates. Shipbuilder fig. 44 and study 620."""
from math import sin,cos,tau,sqrt
from fittings import Parts
from bunker574 import ASH,depth

SIZE=.42
MOUTH=.346
LIP=.085
# Datum of the upper plate, independent of the local rise at the sides.
def centres(gates):
    for n,pair in ASH.items():
        station=gates[1 if n==4 else 6-n][1]
        for i,(x,inset) in enumerate(pair):
            s=station-inset if n==4 else station-9*.3048-depth(n)+inset
            yield x if i else -x,s

def floor(panel,a,b,half,positions):
    # Only the ten equipment seats interrupt the firing plate. Keep
    # existing one-metre widths in the narrowing forward hull.
    spans=[(a,b,-half,half)]
    for x,s in positions:
        u=max(a,s-SIZE)
        v=min(b,s+SIZE)
        if v<=u:continue
        l,r=x-SIZE,x+SIZE
        keep=[]
        for j,k,p,q in spans:
            if q<=l or p>=r or k<=u or j>=v:
                keep.append((j,k,p,q))
                continue
            assert p<=l and r<=q
            keep.extend([(j,k,p,l),(j,k,r,q)])
            if j<u:keep.append((j,u,l,r))
            if k>v:keep.append((v,k,l,r))
        spans=keep
    for j,k,p,q in spans:panel(j,k,p,q,-.12,.12,'port')

def hopper(d,hand,pipe,nav):
    # A closed tapered receiver remains with the floor when the smaller
    # fittings stream out. Its low point represents the jet connection.
    base=Parts(d.batches,'MachineryRoom',d.section,d.origin)
    def rings(part,mat,n,profile,near,cap=False):
        verts=[]
        faces=[]
        for i,(r,h) in enumerate(profile):
            for j in range(n):
                u,v=cos(j*tau/n),sin(j*tau/n)
                R=r or SIZE/max(abs(u),abs(v))
                verts.append((u*R,v*R,h))
                if i:
                    a=(i-1)*n+j
                    b=(i-1)*n+(j+1)%n
                    faces.append((a,b,b+n,a+n))
        if cap:faces.append(tuple(range(i*n,(i+1)*n)))
        part.add(mat,verts,faces,near)
    rings(base,'port',8,[(None,0),(.114,-.46)],False,True)
    rings(d,'iron',16,[(None,0),(None,.039),(.412,LIP),(MOUTH,LIP),
                        (MOUTH,-.025),(.125,-.40)],True)
    # Stacked flats on the inside lip. Leave actual gaps through both
    # banks and avoid the drum that formerly blanked the hopper.
    for j in range(-4,5):
        u=(j+.5)*.076
        if abs(u)>.31:continue
        span=2*sqrt((MOUTH+.012)**2-u*u)
        d.box('port',u,0,.050,.016,span,.029,True)
        d.box('port',0,u,.020,span,.016,.030,True)
    # Broken representation. At the plate the nozzle is out of view.
    # Clip the 1:2 riser to the surveyed outboard screen. No hole in
    # that screen, in the bunker above it or in the ship's side.
    x,s,_=d.origin
    nav['obstacles'].append(['ER',s-pipe-.16,s-pipe+.16,
                             *sorted((x+hand*.42,x+hand*1.29))])
    def centre(z):return (hand*(.59+z*.5),pipe,z)
    d.rod('iron',(hand*.59,pipe,0),(hand*.59,pipe,.064),.16,True,16)
    def section(upper):
        pts=[]
        for i in range(16):
            a=tau*i/16
            u,v=.089*cos(a),hand*.089*sin(a)
            # Intersections of the circular pipe with a horizontal plate
            # and a vertical screen, measured in its transverse section.
            x,z=(1.289,1.398-sqrt(5)*u) if upper else (.59+sqrt(5)*u/2,0)
            pts.append((hand*x,pipe+v,z))
        return pts
    d.sweep('iron',[section(False),section(True)],True)
    for z in (.68,.73):
        d.rod('buff',centre(z),centre(z+.041),.127,True,16)
    for i in range(6):
        a=i*tau/6
        u,v=.108*cos(a)/sqrt(5),.108*sin(a)
        def corner(z):
            x,y,h=centre(z)
            return x+hand*2*u,y+v,h-u
        d.rod('iron',corner(.669),corner(.782),.009,True,6)
