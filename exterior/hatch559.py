"""Closed passenger-deck fit of No. 6. See study 559. C Deck is independent."""
RIM=.254
SIDE=2.80

def alley(w,a,b):
    # Reuse the obstacle over the rim. The closed boards are not a shortcut.
    u,v=w.q.cargo37[5][6:8]
    w.side(SIDE,a,u)
    w.side(SIDE,v,b)
    w.nav['obstacles'].append([w.k,u,v,*w.bounds(SIDE-.037,SIDE+.037)])

def cover(t,deck,z,H,u,v,r):
    """Carry a single closed cover on G, with a lined return to the hold roof.
    The transverse members and fastening pattern are provisional.
    """
    def point(x,s,h):
        # Follow the G alley's inner edge. No camber across the hatch boards.
        return (x,-s,deck(SIDE,s,'i')-z+h if h is not None else H)
    def panel(mat,points,near=False,flip=False):
        indices=(3,2,1,0) if flip else (0,1,2,3)
        t.add(mat,[point(*p) for p in points],[indices],near)
    def box(mat,x,y,a,b,h,k,near=False):
        corners=[(x,b),(y,b),(y,a),(x,a)]
        t.add(mat,[point(X,S,Z) for Z in [h,k] for X,S in corners],
               [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],near)
    # The end walls stand against the neighbouring accommodation. Leave
    # the long sides open to the two alleys above the coaming.
    for s in (u,v):
        panel('chalk',[(-r,s,None),(r,s,None),(r,s,0),(-r,s,0)],flip=s==v)
        corner=SIDE-.037
        panel('chalk',[(-corner,s,0),(corner,s,0),(corner,s,2.19),(-corner,s,2.19)],flip=s==v)
    for x in [-r,r]:
        side=SIDE if x>0 else -SIDE
        panel('iron',[(x,u,None),(x,v,None),(x,v,RIM),(x,u,RIM)],flip=x<0)
        panel('iron',[(side,u,0),(side,v,0),(side,v,RIM),(side,u,RIM)],flip=x>0)
        panel('iron',[(x,u,RIM),(x,v,RIM),(side,v,RIM),(side,u,RIM)],flip=x<0)
    # The G ceiling is a model boundary. Do not imply an open shaft to C.
    panel('chalk',[(-SIDE,u,2.19),(SIDE,u,2.19),(SIDE,v,2.19),(-SIDE,v,2.19)])
    box('deck',-r,r,u,v,RIM-.055,RIM)
    mid=(u+v)/2
    box('iron',-r,r,mid-.049,mid+.049,RIM-.205,RIM-.055,True)
    for x in [-r/2,r/2]:
        box('iron',x-.022,x+.022,u,v,RIM,RIM+.006,True)
    # Shallow joint lines between the two banks of removable boards.
    for j in range(1,18):
        x=-r+2*r*j/18
        panel('iron',[(x-.0025,u,RIM+.002),(x+.0025,u,RIM+.002),
                      (x+.0025,v,RIM+.002),(x-.0025,v,RIM+.002)],True,flip=True)
    panel('iron',[(-r,mid-.003,RIM+.003),(r,mid-.003,RIM+.003),
                  (r,mid+.003,RIM+.003),(-r,mid+.003,RIM+.003)],True,flip=True)
