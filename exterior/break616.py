"""Crew entrances and hospital return at the forward well. See study 616."""
from math import sin,cos,tau
from fittings import Parts

INCH=.0254
FACE=-33*INCH
GATE=2*FACE
HEAD=-3.14
AXIS=2.89
BEND=12*INCH
T=.045
LIGHT=42*INCH
RISE=67*INCH

def front(nav,batches,deck,box,z,inner,outer,entry):
    # Keep the seam at the edge of the upper deck. Both open weather
    # bays and the cross passage underneath it are on the L floor.
    nav['break616']=[[GATE,0,-outer,-inner],[GATE,0,inner,outer],[FACE,0,-inner,inner]]
    for row in nav['break616']:nav['areas'].append(['L',*row])
    box('shell','deck',0,FACE/2,z-.11,inner*2,-FACE,.11)
    # Keep the body clear of the old No. 2 coaming across the level seam.
    nav['obstacles'].append(['L',0,.05,-3.10,3.10])
    def panel(a,b,x,y,h=0):
        if not h:nav['obstacles'].append(['L',a,b,x,y])
        box('shell','chalk',(x+y)/2,(a+b)/2,z+h,y-x,b-a,-z-h)
    for hand in (-1,1):
        box('shell','deck',hand*(inner+outer)/2,GATE/2,z-.11,outer-inner,-GATE,.11)
        for a,b,h in [(inner+T,entry-.45,0),(entry-.45,entry+.45,2.10),(entry+.45,outer-T,0)]:
            panel(GATE-T,GATE+T,*sorted((a*hand,b*hand)),h)
    # One rounded wall with actual circular lights through both skins.
    # Coordinates below use (x, station, height above the cambered deck).
    post=inner-BEND
    nav['obstacles'].append(['L',FACE-T,FACE+T,-post,post])
    p=Parts(batches,'Hospital616','bow',(0,0,0))
    def patch(pts,flip=False):
        p.add('chalk',[(x,-s,deck(x,s,'L')+h) for x,s,h in pts],
              [(3,2,1,0) if flip else (0,1,2,3)])
    def strip(a,b,c,d,flip=False):
        patch([(*a,0),(*b,0),(*b,-z),(*a,-z)],flip)
        patch([(*d,0),(*c,0),(*c,-z),(*d,-z)],flip)
        for h in (0,-z):patch([(*v,h) for v in (a,b,c,d)],flip!=(h==0))
    for hand in (-1,1):
        def arc(t):
            return [(hand*(post+(BEND+w)*sin(t)),FACE-BEND+(BEND+w)*cos(t)) for w in (T,-T)]
        a,d=arc(0)
        for i in range(1,9):
            b,c=arc(tau*i/32)
            strip(a,b,c,d,hand<0)
            xs,ss=zip(a,b,c,d)
            nav['obstacles'].append(['L',min(ss),max(ss),min(xs),max(xs)])
            a,d=b,c
        x=hand*LIGHT
        r=6*INCH
        half=.21
        for u,v in [(-half+LIGHT,0),(LIGHT+half,post)]:
            l,h=sorted((u*hand,v*hand))
            strip((l,FACE+T),(h,FACE+T),(h,FACE-T),(l,FACE-T))
        for u,v in [(0,RISE-half),(RISE+half,-z)]:
            for t in (-T,T):
                patch([(x+dx,FACE+t,h) for dx,h in [(-half,u),(half,u),(half,v),(-half,v)]],t<0)
        n=24
        angles=[(cos(tau*k/n),sin(tau*k/n)) for k in range(n)]
        def ring(t,radius):
            return [(x+u*R,FACE+t,RISE+v*R) for u,v in angles
                    for R in [radius or half/max(abs(u),abs(v))]]
        inside,outside=ring(-T,r),ring(T,r)
        def bridge(a,b):
            for j in range(n):patch([a[j-1],a[j],b[j],b[j-1]])
        bridge(ring(T,None),outside)
        bridge(inside,ring(-T,None))
        bridge(outside,inside)
        p.add('pane',[(u,-s,deck(u,s,'L')+h) for u,s,h in ring(0,r)], [tuple(range(n))])
        # Three exterior bars per elevation. The small collar and guard
        # gauges are fitted. Leave clear glazing between the bars.
        w=Parts(batches,'Hospital616','bow',(x,FACE,deck(x,FACE,'L')+RISE))
        for sign in (-1,1):
            y=sign*(T+.008)
            w.pipe('iron',[(.161*u,y,.161*v) for u,v in angles+[angles[0]]],.012,True,6)
        for u in (-3.5*INCH,0,3.5*INCH):
            w.rod('iron',(u,-.078,-.192),(u,-.078,.192),.009,True,8)
            for h in (-.186,.186):w.rod('iron',(u,-.078,h),(u,-T,h),.009,True,6)
