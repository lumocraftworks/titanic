"""Closed cargo hatches in the D Deck promenade. See studies 607 and 610."""
from math import sin,cos,pi,sqrt
from fittings import Parts

# Fitted rise, rounded corner, board and plate sizes. The centres and
# spans stay on the weather projections while their registration is open.
FIT={1:(.3048,.5588),2:(.6096,.508)}
STEEL=.022
BOARD=.055
WIDTH=10*.3048

def footprint(q,i):
    c=q.hatchStations[i]
    half=(16.5 if i==1 else 12)*.3048/2
    return c-half,c+half,-WIDTH,WIDTH

def install(q,batches,deck,i):
    u,v,_,a=footprint(q,i)
    c,b=(u+v)/2,(v-u)/2
    H,R=FIT[i]
    name='DHatch607' if i==1 else 'DHatch610'
    d=Parts(batches,name,'well',(0,c,0))
    fine=Parts(batches,'Detail.'+name,'well',(0,c,0))
    def pt(x,y,h):return x,y,deck(x,c-y,'U')+h
    def arc(j,off=0,r=R):
        X,Y=[(1,1),(-1,1),(-1,-1),(1,-1)][j]
        for k in range(9):
            angle=(j+k/8)*pi/2
            yield (X*(a-r)+(r-off)*cos(angle),Y*(b-r)+(r-off)*sin(angle))
    def ring(off,h,r=R):
        loop=[]
        for j in range(4):
            loop.extend(pt(x,y,h) for x,y in arc(j,off,r))
            if j in (0,2):loop.append(pt(0,(1-j)*(b-off),h))
        return loop
    def band(m,profile,near=False,r=R):
        rows=[ring(off,h,r) for off,h in profile]
        n=len(rows[0])
        for A,B in zip(rows,rows[1:]):
            d.add(m,A+B,[(k,(k+1)%n,(k+1)%n+n,k+n) for k in range(n)],near)
    # Fill the four spandrels in the rectangular cut, following deck sheer.
    for j,(X,Y) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for h in (0,-.115):
            pts=[pt(X*a,Y*b,h)]+[pt(x,y,h) for x,y in arc(j)]
            d.add('deck',pts,[(0,k+1,k) if h==0 else (0,k,k+1) for k in range(1,9)])
    # The deck slab already closes the cut on the straight runs.
    band('iron',[(0,0),(0,H+.004),(STEEL,H+.004),(STEEL,-.115),(0,-.115)])
    band('iron',[(-.025,.001),(-.025,.025),(0,.025)],True)
    band('iron',[(-.022,H-.041),(-.022,H+.004),(0,H+.004)],True)
    # The banks of closed boards meet on transverse bearers. Break
    # the span at the crown so the ends agree with the coaming vertices.
    xs=sorted(set([0.]+[x for j in (0,1) for x,y in arc(j,STEEL)]))
    def extent(x):
        d=max(0,abs(x)-(a-R))
        return b-R+sqrt(max(0,(R-STEEL)**2-d*d))
    def flat(x,X,y,Y,h,m='iron',near=True,down=False):
        d.add(m,[pt(x,y,h),pt(X,y,h),pt(X,Y,h),pt(x,Y,h)],
              [(3,2,1,0) if down else (0,1,2,3)],near)
    for l,t in zip(xs,xs[1:]):
        L,T=extent(l),extent(t)
        for h in (H,H-BOARD):
            d.add('deck',[pt(l,-L,h),pt(t,-T,h),pt(t,T,h),pt(l,L,h)],
                  [(0,1,2,3) if h==H else (3,2,1,0)])
    # Adapt the beam counts of the two weather covers as a working model.
    span=b-STEEL
    joints=[0] if i==1 else [-span/3,span/3]
    for y in ([-span/2,0,span/2] if i==1 else joints):
        for l,t in [(-a+STEEL,0),(0,a-STEEL)]:
            d.girder('iron',pt(l,y,H-BOARD-.09),pt(t,y,H-BOARD-.09),.09,.18,True)
    # Narrow joints on the exposed face. Assume removable boards with
    # paired lifting eyes, based on the fittings on the weather hatch.
    width=(a-STEEL)/6
    for j in range(-5,6):
        x=j*width
        flat(x-.004,x+.004,-extent(x)+.01,extent(x)-.01,H+.002)
    for y in joints:
        for l,t in [(-a+STEEL,0),(0,a-STEEL)]:
            flat(l,t,y-.005,y+.005,H+.002)
    for j in range(-6,6):
        x=(j+.5)*width
        limits=[-extent(x),*joints,extent(x)]
        for fore,aft in zip(limits,limits[1:]):
            for y in (fore+.11,aft-.11):
                # A narrow ring sloping back into the board on each side.
                loops=[pt(x+r*cos(k*pi/4),y+r*sin(k*pi/4),H+h)
                       for r,h in [(.035,-.002),(.029,.004),(.023,-.002)]
                       for k in range(8)]
                fine.add('iron',loops,[(j+k,j+(k+1)%8,j+8+(k+1)%8,j+8+k)
                                       for j in (0,8) for k in range(8)],True)
    # The C opening retains its own smaller weather radius. Tie the
    # transverse beams into a short return under C, clear of the gratings.
    band('chalk',[(-.075,2.365),(-.075,2.592),(0,2.592),(0,2.365),(-.075,2.365)],r=.3048)
