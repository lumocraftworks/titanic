"""A fitted inspection walk under No. 6 and the lower face of P. Study 340."""
from math import cos,sin,tau
from fittings import Parts
from engineering51 import tunnel_seal
from return338 import PEAK

def approach(nav,batches,z):
    # Follow only the connected side. Do not imply an opening through
    # the centre shaft, or a climb into the proposed escape reservation.
    a,b,r,R,rise=200.32,210.45,1.46,1.02,1.00
    nav['approach340']=[a,b,r,R,rise]
    nav['areas'].append(['ER',a,b-.26,.73,r])
    nav['obstacles'].append(['ER',200.25,b,-.52,.52])
    nav['obstacles'].append(['ER',200.25,a,-1.61,-.52])
    nav['plantWalks'].append([[1.18,199.6,'ER'],[1.18,a,'ER'],[.77,b-.29,'ER']])
    walk=Parts(batches,'Approach340','stern',(0,0,z))
    def strip(l,r,L,R,thickness,material,near):
        def row(x,y,s,h):
            lo,hi=sorted((h,h-thickness))
            return [(x,-s,lo),(y,-s,lo),(y,-s,hi),(x,-s,hi)]
        walk.sweep(material,[row(l,r,a,0),row(L,R,b,rise)],near)
    strip(.50,r,.50,R,.038,'port',False)
    # A low edge on the outboard side. Clear both shaft couplings with
    # an inboard guard. The two end rails mark model inspection limits.
    strip(r-.014,r,R-.014,R,-.075,'iron',True)
    for i in range(9):
        t=i/8
        s=a+.024+(b-a-.048)*t
        h=(s-a)*rise/(b-a)
        walk.rod('iron',(.503,-s,h-.015),(.503,-s,h+.98),.016,True)
    for h in (.50,.98):
        walk.rod('buff',(.503,-a,h),(.503,-b,h+rise),.017,True)
    for l,u,s,h in [(-1.50,-.52,a-.04,0),(.503,R-.025,b-.024,rise)]:
        for x in (l,u):
            if x!=.503:walk.rod('iron',(x,-s,h-.01),(x,-s,h+.98),.018)
        for k in (.50,.98):walk.rod('buff',(l,-s,h+k),(u,-s,h+k),.017)

def peak(q,nav,batches,hull):
    # The lower part includes the shaft. P has no door in the inquiry table.
    # Take the slope directly from the centre run used in study 51.
    radius=nav['centre609']['tubeRadius']
    ((x,a,h),(X,b,H),_),=[r for r in nav['runs51'] if r[0][0]==0]
    def axis(t):
        return (0,-t,h+(H-h)*(t+a)/(a-b))
    tunnel_seal(batches,axis,PEAK,radius,q.keel)
    panel=Parts(batches,'Peak340','stern',(0,0,0))
    top=q.levels['AftStore']
    # Use the same triangulation as the hull, including the rake near
    # the stern. Take both sides independently at each face of P.
    hull.calc_loop_triangles()
    points=[tuple(v.co) for v in hull.vertices]
    candidates=[]
    upper_faces=[]
    for tri in hull.loop_triangles:
        u,v,w=[points[i] for i in tri.vertices]
        if (min(u[1],v[1],w[1])<=-PEAK+.05 and max(u[2],v[2],w[2])>=top-.1
                and min(u[2],v[2],w[2])<=q.levels['i']):
            upper_faces.append((u,v,w))
        if min(u[2],v[2],w[2])>top+1:continue
        for p,r in ((u,v),(v,w),(w,u)):
            if -p[1]<=PEAK+.05 and -r[1]>=PEAK-.05 and p[1]>r[1]:
                candidates.append((p,r))
    for sign in (-1,1):
        s=PEAK+sign*.05
        centre=q.keel+axis(s)[2]
        lower,upper=centre-.52,centre+.52
        edges={lower,upper,top}
        offsets={-1:{},1:{}}
        for (x,y,z),(X,Y,Z) in candidates:
            if -y<=s<-Y:
                t=(s+y)/(y-Y)
                w=x+(X-x)*t
                k=z+(Z-z)*t
                if k<top:edges.add(k)
                # Keep the rim a millimetre inside the exterior plating.
                for hand in (-1,1):
                    if hand*w>=0:offsets[hand][k]=hand*max(abs(w)-.001,0)
        def width(hand,z):
            pts=offsets[hand]
            a=max(k for k in pts if k<=z)
            b=min(k for k in pts if k>=z)
            return pts[a] if a==b else pts[a]+(pts[b]-pts[a])*(z-a)/(b-a)
        def face(*xz):
            pts=list(dict.fromkeys((x,-s,z) for x,z in xz))
            order=tuple(range(len(pts)))
            panel.add('chalk',pts,[order[::sign]])
        levels=sorted(edges)
        for u,v in zip(levels,levels[1:]):
            if lower<=u and v<=upper:
                face((width(-1,u),u),(-.52,u),(-.52,v),(width(-1,v),v))
                face((.52,u),(width(1,u),u),(width(1,v),v),(.52,v))
            else:
                face((width(-1,u),u),(width(1,u),u),(width(1,v),v),(width(-1,v),v))
        # Fit a real bore under the annular covers. Keep centre and
        # perimeter on the same plane even with the shaft's slight rake.
        def spoke(i):
            x,z=cos(i*tau/32),sin(i*tau/32)
            f=.52/max(abs(x),abs(z))
            return (x*radius,centre+z*radius),(x*f,centre+z*f)
        for i in range(32):
            c,d=spoke(i)
            e,f=spoke(i+1)
            face(c,d,f,e)

    # Study 561. Finish the bulkhead above the tunnel flat and close the
    # afterpeak under G. Keep the existing dry landing and shaft gland.
    from peak561 import closure
    closure(q,nav,panel,PEAK,upper_faces)
