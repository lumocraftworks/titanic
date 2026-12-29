"""No. 1 cover. Read fig. 7 faces the bow down. Local y is forward."""
from math import cos,sin,pi,sqrt
from hatch546 import rim
TRIM=.035
LIGHTS=(-1.60,-.71,.71,1.60)
Y=-1.37
R=.150
RISE=.495

def cover(d,f,a,b,H,deck,s):
    # Form a hollow ring, a crowned roof with a sloping forward bevel
    # and four actual bores. Keep material and seam detail independent.
    def quad(m,row):
        points=list(dict.fromkeys(row))
        if len(points)>2:d.add(m,points,[tuple(range(len(points)))])
    def strip(m,A,B,near=False):
        n=len(A)
        d.add(m,A+B,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],near)
    def band(m,rows,near=False):
        for u,v in zip(rows,rows[1:]+rows[:1]):strip(m,u,v,near)
    ring=lambda dr,z:[(x,y,z) for x,y in rim(a,b,dr)]
    band('iron',[ring(.002,-.270),ring(0,H),ring(TRIM,H),ring(TRIM+.002,-.270)])
    band('port',[ring(-.040,H-.055),ring(-.040,H+.012),ring(0,H+.012),ring(0,H-.055)],True)
    edge=H+.17
    def rise(x):return RISE*(1-(x/a)**2)
    def top(x):return edge+rise(x)
    def point(x,y):return (x,y,top(x))
    # Use the same curved sections for the eye frames and deck plating.
    # Circle stations are inserted in the roof tessellation before plating.
    N=12
    circles=[[(u+R*cos(j*pi/N),Y+R*sin(j*pi/N)) for j in range(2*N)] for u in LIGHTS]
    lobes={round(x,8):abs(y-Y) for circle in circles for x,y in circle}
    cuts=sorted({*lobes,*[round(x,8) for x,y in rim(a,b,0)],0,-1.15,1.15,-.34,.34})
    def layers(x):
        dy=lobes.get(x,0)
        if dy<1e-7:dy=0
        end=b-.3048+sqrt(max(0,.3048**2-max(0,abs(x)-(a-.3048))**2))
        bevel=min(b-rise(x),end)
        forward=top(x) if bevel==end else edge+b-end
        return [(x,-end,H),point(x,-end),point(x,Y-dy),point(x,Y+dy),
                point(x,bevel),(x,end,forward),(x,end,H)]
    for l,r in zip(cuts,cuts[1:]):
        rows=layers(l),layers(r)
        for k in range(6):
            face=[rows[0][k],rows[1][k],rows[1][k+1],rows[0][k+1]]
            if k==2:continue
            quad('iron',face)
    for sign in [-1,1]:
        u=sign*a
        y=b-.3048
        quad('iron',[(u,-sign*y,H),(u,sign*y,H),(u,sign*y,edge),(u,-sign*y,edge)])
    for u,circle in zip(LIGHTS,circles):
        def lens(r,h):
            return [(X,Y+(y-Y)*r/R,top(X)+h) for x,y in circle for X in [u+(x-u)*r/R]]
        band('port',[lens(.177,-.008),lens(.177,.024),lens(R,.03),lens(R,-.008)])
        glass=lens(R,.009)
        d.add('glass',[(u,Y,top(u)+.009)]+glass,
              [(0,j+1,(j+1)%(2*N)+1) for j in range(2*N)])
    # Hinged lids remain closed. Count two hinges on each inboard edge.
    for sign in [-1,1]:
        def panel(m,l,r,length,z,t):
            X=[sign*(l+(r-l)*k/6) for k in range(7)]
            for x,v in zip(X,X[1:]):
                l1,r1=sorted([x,v])
                d.sweep(m,[[(u,y,top(u)+h) for u,y in [(l1,-length),(r1,-length),(r1,length),(l1,length)]]
                        for h in (z,z+t)],True)
        panel('port',.81,2.01,.55,-.008,.034)
        panel('iron',.89,1.93,.47,.026,.016)
        for y in [-.31,.31]:
            x=sign*.87
            f.rod('iron',(x,y-.077,top(x)+.049),(x,y+.077,top(x)+.049),.029,True,10)
            for l,r in [(.54,.87),(.87,1.15)]:
                f.girder('port',(sign*l,y,top(l)+.052),(sign*r,y,top(r)+.052),.066,.018,True)
        # Two triangular side brackets on each side. Steel cheeks
        # follow the local sheer to the flange on the deck.
        for y in [-.86,.86]:
            X=sign*a;U=X+sign*.64
            z=deck(U,s-y,'B')-deck(0,s,'B')
            d.box('port',(X+U)/2,y,z-.008,.65,.167,.055,True)
            d.girder('iron',(X,y,H-.095),(U,y,z+.047),.08,.07,True)
            d.girder('port',(X,y,H-.12),((X+U)/2,y,z+.04),.038,.039,True)
        for j in range(5):
            for x,y in [(sign*(.36+.35*j),b+.034),(sign*(.36+.35*j),-b-.034)]:
                f.rod('port',(x,y,H-.116),(x,y,H+.04),.021,True,6)
        for j in range(9):
            x=sign*(a+.033);y=(j-4)*.36
            f.rod('port',(x,y,H-.116),(x,y,H+.04),.021,True,6)
    for x in [-1.646,0,1.646]:
        f.girder('iron',(x,b,H-.05),(x,b+.69,.16),.070,.074,True)
    d.sweep('iron',[[(x,y,z) for y,z in [(b,H),(b+.69,.16),(b+.672,.138),(b,H-.037)]] for x in [-1.646,1.646]],True)
