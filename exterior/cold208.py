"""No. 5 inner lining. A trial section from Walker, not yard scantlings."""
from bisect import bisect_right
from math import pi,sin
from fittings import Parts

INSET=.60       # from the foot of the section, including the frame
CLEAR=.25       # camera radius plus margin for the taper
SKIN=.019
PACK=6*.0254
WALL=PACK+2*SKIN
SOFFIT=2.155
HIGH=2.35

# 549. Leave the port end free for testing a sealed shaft casing.
# Keep study 165's tube length per circuit including all 12-chord returns.
CENTRE=1.54
RUNS=8
PITCH=1.925/(2*RUNS-1)
TURN=24*sin(pi/24)
REACH=(12*3.32+TURN*(5*.175-(RUNS-1)*PITCH))/(2*RUNS)
HALF=REACH+.54
LEFT,RIGHT=CENTRE-HALF,CENTRE+HALF

def fit(t,nav,k,stations,sections,H,u,v,r):
    a,b=stations[0],stations[-1]
    d=Parts(t.batches,'Cold208',t.section,t.origin)
    def width(s):
        i=min(len(stations)-1,bisect_right(stations,s))
        A,B=stations[i-1:i+1]
        return (sections[A][0]*(B-s)+sections[B][0]*(s-A))/(B-A)-INSET

    # Meet the existing study 165 panel, lifting the soffit above the
    # highest return after the last beam. Keep the channels behind the lining.
    start=a+.02+WALL
    end=b-.081
    rise=b-.46
    fore,aft,edge=u+.045,v-.045,r-.0405
    assert width(end)>max(-LEFT,RIGHT) and H-.254>SOFFIT+WALL
    cuts=sorted({start,fore,aft,rise,end,*(s for s in stations if start<s<end)})
    import refrigerator520
    refrigerator520.split_stop(nav,a,start)
    nav['obstacles'].append([k,end,b,-15,15])
    # A shallow matched joint at each board edge. Continuous surface,
    # including the back of each groove, so no light leaks at the seams.
    profile=[(0,0)]
    for i in range(1,17):
        h=HIGH*i/17
        profile.extend([(h-.004,0),(h,.003),(h+.004,0)])
    profile.append((HIGH,0))
    def sheet(rows,m='deck'):
        n=len(rows[0])
        d.add(m,[p for row in rows for p in row],
              [(j,j+1,j+1+n,j+n) for i in range(len(rows)-1)
               for j in range(i*n,(i+1)*n-1)],True)

    for sign in (-1,1):
        # Fold each matched joint round the two corners.
        run=cuts[::-1] if sign==1 else cuts
        sheet([[(sign*(width(s)+e),-s+(e if s==start else -e if s==end else 0),h)
                for h,e in profile] for s in run])
        sheet([[(sign*(width(s)+WALL),-s,h) for h in (0,HIGH)] for s in cuts])
        # Aft shoulders return onto the narrower existing pipe backing.
        sheet([[(sign*(width(end)+e if corner else HALF+sign*CENTRE),-end-e,h) for h,e in profile]
               for corner in ([False,True] if sign==1 else [True,False])])
    refrigerator520.insulated_end(d,sheet,profile,a,start,width(start),SKIN,WALL,HIGH)

    for A,B in zip(cuts,cuts[1:]):
        h=HIGH if A>=rise else SOFFIT
        x=edge if fore<=A<aft else 0
        for sign in (-1,1):
            sheet([[(sign*x,-s,h),(sign*width(s),-s,h)] for s in ((A,B) if sign==1 else (B,A))],'chalk')
    sheet([[(sign*width(rise),-rise,h) for h in (SOFFIT,HIGH)] for sign in (1,-1)])
    # Closed insulated insert. Keep the existing coaming and cover above.
    cap=H-.30
    perimeter=[(-edge,fore),(-edge,aft),(edge,aft),(edge,fore),(-edge,fore)]
    sheet([[(x,-s,h) for h in (SOFFIT,cap)] for x,s in perimeter])
    d.box('chalk',0,-(fore+aft)/2,cap,2*edge,aft-fore,WALL,True)
