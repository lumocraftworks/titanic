"""Forward D first-class alleys. Love 006 fitted controls, see study 299."""
from math import ceil

# Reference planes at the centres of the linings, before 40 mm half thickness.
PORT=(-6.74,-5.51)
STBD=(5.42,6.68)
CROSS=(25.88,26.88)
FORE=19.44
HALF=.04

def height(q,s):
    # Share E's inclined overhead. Endpoint stations and linearity inferred.
    cfg=q['passage'] if isinstance(q,dict) else q.passage
    (a,h),(b,k)=cfg['profile'][:2]
    return h+(k-h)*min(1,max(0,(s-a)/(b-a)))+9*.3048

def mouths():
    return [(l+HALF,r-HALF) for l,r in (PORT,STBD)]

# Love 006, study 337. Common fit to the two longitudinal openings.
ARCH=(49.50,51.90)
STEP=52.90
SCREEN=7.60

def entrance(nav,box,start,z,h):
    a,b=PORT[1]+HALF,STBD[0]-HALF
    box('shell','chalk',(a+b)/2,start,z,b-a,.105,h)
    nav['obstacles'].append(['d',start-.0525,start+.0525,a,b])

def build(q,nav,area,face):
    p,i=PORT
    j,t=STBD
    a,b=CROSS
    def block(mat,l,r,u,v,lower,upper,segments=1):
        # face() adds sheer and camber once. Follow the sheer knuckle at 40.
        nx=ceil((r-l)/2.8)
        ns=max(segments,ceil((v-u)/3.1))
        cuts=sorted(set([u+(v-u)*k/ns for k in range(ns+1)]+[s for s,_ in q.sheer if u<s<v]))
        for U,V in zip(cuts,cuts[1:]):
            for k in range(nx):
                L,R=(l+(r-l)*n/nx for n in (k,k+1))
                def plane(f):return [(x,s,f(s)) for x,s in [(L,V),(R,V),(R,U),(L,U)]]
                A,B=plane(lower),plane(upper)
                face('shell',mat,A[::-1])
                face('shell',mat,B)
                # Adjacent cells already share an edge. Interior end caps read
                # as bright vertical lines when looking along the port alley.
                for m,outside in enumerate((k==0,V==cuts[-1],k==nx-1,U==cuts[0])):
                    if outside:face('shell',mat,[A[m-1],A[m],B[m],B[m-1]])
    def top(s):return q.levels['C']-.11
    def base(s):return height(q,s)
    def underside(s):return base(s)-.12
    def floor(l,r,u,v):block('deck',l,r,u,v,underside,base)
    def cover(l,r,u,v):block('deck',l,r,u,v,lambda s:top(s)-.035,top)
    def wall(l,r,u,v):
        nav['obstacles'].append(['d',u,v,l,r])
        block('chalk',l,r,u,v,base,top)
    def side(x,u,v):wall(x-HALF,x+HALF,u,v)
    def end(s,l,r):wall(l,r,s-HALF,s+HALF)
    # The arches face across the ship. The alley itself opens freely
    # aft into the entrance. Segmental head and heights are conjectural.
    from tandem331 import RETURN
    nav['entrance337']=[RETURN,STEP,i,j,SCREEN]
    fore,aft=ARCH
    def crown(s):
        t=(2*s-fore-aft)/(aft-fore)
        return base(s)+2.55-.41*t*t
    for x,hand in [(i,-1),(j,1)]:
        side(x,48,fore)
        side(x,aft,STEP-HALF)
        block('chalk',x-HALF,x+HALF,fore,aft,crown,top,segments=12)
        end(STEP,*sorted((x-hand*HALF,hand*(SCREEN+.05))))
        # The shortened screens exposed a 49 mm slit above the lowered
        # entrance ceiling. Close it against the structural deck.
        left,right=sorted((hand*(SCREEN-.02),hand*SCREEN))
        block('chalk',left,right,48,STEP-HALF,lambda s:base(s)+2.986,top)
    # passage.corridor already builds the shared 120 mm slab along both E
    # passages. Fill only the missing spans to avoid double floors.
    edge=q.passage['centre']+q.passage['width']/2
    x,w,_=q.passage['starboard']
    assert q.passage['centre']-q.passage['width']/2<p<i<edge<j<x-w/2<t<x+w/2
    floor(j,t,FORE,21.52)
    floor(j,x-w/2,21.52,48)
    floor(edge,j,a,b)
    for l,r in [PORT,STBD]:
        area('d',FORE,RETURN,l,r)
        cover(l,r,FORE,48)
        end(FORE,l,r)
    area('d',a,b,i,j)
    cover(i,j,a,b)
    from sanitary316 import partitions
    partitions(nav,area,block,floor,cover,side,end,base,top,edge)
    from branches320 import build as branches
    def header331(l,r,u,v):
        block('chalk',l,r,u,v,lambda t:base(t)+2.04,top)
    branches(q,nav,area,wall,floor,cover,header331)
    for y,s in [(i,FORE),(j,21.42)]:
        side(y,s,a)
        import rooms326
        for start,stop in rooms326.solid_runs(-1 if y<0 else 1,b,48):
            side(y,start,stop)
    rooms326.build(q,nav,area,side,end,block,base,top,cover,floor,edge)
    # Preserve the current stair footprint until D and E stair symbols can
    # both be reconciled. Only the landing after the top tread is walkable.
    area('d',19.92,21.42,3.32,j)
    floor(3.32,j,19.92,21.42)
    floor(3.32,5.95,15.4,16.65)
    floor(4.56,5.95,16.65,FORE)
    floor(4.56,j,FORE,19.92)
    cover(3.32,j,15.4,21.42)
    side(j,15.4,19.92)
    side(3.32,15.4,21.42)
    for s in (15.4,21.42):end(s,3.32,j)
    # Bring the E return up to the new soffit. CourtE remains on its own datum.
    for x in (3.32,5.95):
        block('chalk',x-HALF,x+HALF,15.4,21.42,lambda s:q.levels['CourtE'],underside)
        nav['obstacles'].append(['CourtE',15.4,21.42,x-HALF,x+HALF])
    for s in (15.4,21.42):
        block('chalk',3.32,5.95,s-HALF,s+HALF,lambda s:q.levels['CourtE'],underside)
        nav['obstacles'].append(['CourtE',s-HALF,s+HALF,3.32,5.95])
