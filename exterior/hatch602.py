"""No. 6 at F and E. Passenger-deck closure in service, not a permanent floor."""
from fittings import Parts

RIM=.2032   # fitted eight-inch coaming, actual height unknown
SIDE=2.80

def upper(t,deck,z,u,v,r):
    d=Parts(t.batches,'Hatch602',t.section,(0,0,z))
    def base(s):return deck(SIDE,s,'h')-z
    def lower(s):return deck(SIDE,s,'i')-z+2.19
    fit(d,base,lower,u,v,r,SIDE,2.32,SIDE-.037,.037,strap=True,head_panel=False)
    e=Parts(t.batches,'Hatch605',t.section,(0,0,z))
    # The port E grade has already reached the fixed N landing level.
    def ebase(s):return deck(2.90,s,'N')-z
    def fhead(s):return base(s)+2.32
    fit(e,ebase,fhead,u,v,r,2.90,2.42,3.72-.037,.041,strap=False,head_panel=True)

def fit(d,base,lower,u,v,r,edge,head,starboard,port_half,*,strap,head_panel):
    def point(x,s,h):return (x,-s,lower(s) if h is None else base(s)+h)
    def panel(m,coords,near=False,flip=False):
        d.add(m,[point(*p) for p in coords],[(3,2,1,0) if flip else (0,1,2,3)],near)
    def box(m,l,h,a,b,y,w,near=False):
        d.add(m,[point(x,s,k) for k in (y,w) for x,s in [(l,b),(h,b),(h,a),(l,a)]],
              [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],near)
    for s in [u,v]:
        for l,h,b,a in [(-r,r,None,0),(port_half-edge,starboard,0,head)]:
            panel('chalk',[(l,s,b),(h,s,b),(h,s,a),(l,s,a)],flip=s==v)
    for x in (-r,r):
        side=edge if x>0 else -edge
        panel('iron',[(x,u,None),(x,v,None),(x,v,RIM),(x,u,RIM)],flip=x<0)
        panel('iron',[(side,u,0),(side,v,0),(side,v,RIM),(side,u,RIM)],flip=x>0)
        for h in (None,RIM):
            y=side if h is not None else (SIDE if x>0 else -SIDE)
            panel('iron',[(x,u,h),(x,v,h),(y,v,h),(y,u,h)],flip=(x<0)==(h==RIM))
    if head_panel:
        # The port passage runs to the underside of the D slab. The
        # lower head on starboard is a modeling limit, not a D cover.
        panel('chalk',[(-edge,u,head),(edge,u,head),(edge,v,head),(-edge,v,head)])
        panel('chalk',[(-edge,u,head),(-edge,v,head),(-edge,v,2.6232),(-edge,u,2.6232)])
    mid=(u+v)/2
    bottom=RIM-.05
    box('deck',-r,r,u,v,bottom,RIM)
    # Portable beam carried transversely. Keep its section and the two
    # rows of removable boards separate from the independent G estimate.
    for y,w,width in [(bottom-.14,bottom-.128,.055),(bottom-.128,bottom-.012,.006),(bottom-.012,bottom,.055)]:
        box('iron',-r,r,mid-width,mid+width,y,w,True)
    for x in ([-r/2,r/2] if strap else []):
        box('iron',x-.022,x+.022,u,v,RIM,RIM+.006,True)
    for h in [RIM+.002,bottom-.002]:
        for j in range(1,18):
            x=-r+2*r*j/18
            panel('iron',[(x-.0025,u,h),(x+.0025,u,h),(x+.0025,v,h),(x-.0025,v,h)],True,h>RIM)
    panel('iron',[(-r,mid-.003,RIM+.003),(r,mid-.003,RIM+.003),
                  (r,mid+.003,RIM+.003),(-r,mid+.003,RIM+.003)],True,True)
