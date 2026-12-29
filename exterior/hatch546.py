"""Fore well Nos. 2 and 3. Read, figs 8–11. Open ventilation slots, no walk.
Local x to starboard, y forward. All plate and fitting gauges estimated.
"""
from math import sin,cos,pi,sqrt

R=.3048
TRIM=.033
RISE=.085
SEAT=.049

def rim(a,b,inset):
    return [(u*(a-R)+(R-inset)*cos((j+k/6)*pi/2),
             v*(b-R)+(R-inset)*sin((j+k/6)*pi/2))
            for j,(u,v) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for k in range(7)]

def cover(d,f,a,b,H,bunker=False):
    def crown(x):
        return RISE*(1-abs(x)/a)
    def plate(m,l,r,p,q,z,h,near=False):
        assert l<r and p<q
        if l<0<r:
            plate(m,l,0,p,q,z,h,near)
            plate(m,0,r,p,q,z,h,near)
            return
        d.sweep(m,[[(x,y,Z+crown(x)) for x,y in [(l,p),(r,p),(r,q),(l,q)]]
                   for Z in (z,z+h)],near)

    # A hollow coaming. Retain the bounds used by check-11. Make an
    # additional vertex at x=0 on each end so the crest remains sharp.
    def loop(inset,z):
        ring=rim(a,b,inset)
        ring.insert(21,(0,-b+inset))
        ring.insert(7,(0,b-inset))
        return [(x,y,z+(crown(x) if z>0 else 0)) for x,y in ring]
    def band(m,cross,near=False):
        rows=[loop(*p) for p in cross]
        n=len(rows[0])
        faces=[]
        for j in range(len(rows)):
            k=(j+1)%len(rows)
            for i in range(n):
                t=(i+1)%n
                faces.append((j*n+i,j*n+t,k*n+t,k*n+i))
        d.add(m,[p for row in rows for p in row],faces,near)
    band('iron',[(.003,-.22),(0,H),(TRIM,H),(TRIM+.003,-.22)])
    band('port',[(-.024,H-.046),(-.024,H),(0,H),(0,H-.046)],True)
    band('iron',[(TRIM,H-.043),(TRIM,H),(.072,H),(.072,H-.043)])

    # Fig. 11 puts the No. 3 joint one-third of the way back. Fit a
    # bearer there and another under the longer bank. Keep No. 2 intact.
    length=b-TRIM
    joint=length/3 if bunker else 0
    for y in ((-joint,joint) if bunker else (-length/2,0,length/2)):
        plate('iron',-a+TRIM,a-TRIM,y-.031,y+.031,H-.133,.133)
    # Aft reinforcement follows the length and height ratios in fig. 8.
    if not bunker:
        f.box('iron',0,-b-.014,.257,4.67,.028,.102,True)
        f.box('iron',0,-b-.071,.257,4.67,.114,.018,True)
    field=a-TRIM
    pitch=field*.20
    edge=4*pitch
    for p,q in [(-length,joint),(joint,length)]:
        for i in range(8):
            x=(i-3.5)*pitch
            y=(p+q)/2
            plate('deck',x-pitch/2+.003,x+pitch/2-.003,
                  p+.004,q-.004,H,SEAT)
            # Circular end marks in figs 9 and 11, represented as lifting eyes.
            for j in (-1,1):
                u=x-j*(pitch/2-.085)
                v=y+j*((q-p)/2-.085)
                z=H+SEAT+crown(u)
                f.rod('iron',(u,v,z-.002),(u,v,z+.003),.039,True,12)
                f.rod('deck',(u,v,z+.003),(u,v,z+.006),.028,True,12)
    # Both gratings sit outboard of the board field.
    # Interlock longitudinal and transverse bars at different depths.
    def extent(u,side,other):
        t=max(0,u-side+R)
        return other-R+sqrt(max(0,(R-TRIM)**2-t*t))
    for side in (-1,1):
        if bunker:
            from grate615 import grate
            grate(d,a,b,side,H,crown,edge,field,length)
            continue
        for j in range(7):
            x=edge+j*pitch/6
            l,r=max(edge,x-.025),min(field,x+.025)
            v=extent(r,a,b)
            plate('deck',*sorted((side*l,side*r)),-v,v,H+.022,SEAT-.022)
        for j in range(-24,25):
            y=j*length/24
            p,q=max(-length,y-.025),min(length,y+.025)
            u=extent(max(abs(p),abs(q)),b,a)
            plate('deck',*sorted((side*edge,side*u)),p,q,H,.022)
    # The bars rigged in heavy weather are omitted. Show the securing
    # points on the long sides and keep short cleat intervals on all faces.
    for sign in (-1,1):
        for end,r,n in ((False,b,11 if bunker else 17),(True,a,19)):
            for j in range(n):
                t=(r-.19)*(2*j/(n-1)-1)
                def pt(delta,h):
                    x,y=(t,sign*(b+delta)) if end else (sign*(a+delta),t)
                    return x,y,H+crown(x)+h
                f.girder('iron',pt(0,-.18),pt(.072,-.046),.046,.042,True)
                f.girder('port',pt(.048,-.045),pt(.106,-.045),.076,.028,True)
        for u in ((-.67,-.06,.73) if bunker else (-.89,-.19,.19,.89)):
            f.pipe('port',[(sign*(a+.048),u*b+t,H+h) for t,h in
                   [(-.054,-.10),(-.054,-.015),(0,.018),(.054,-.015),(.054,-.10)]],.015,True,8)
