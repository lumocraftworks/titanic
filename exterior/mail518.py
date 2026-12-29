"""Mail hold by the post office. Plate V and Boxhall 15374–76, fitted stair."""
from math import ceil
from fittings import Parts

# The landing crosswalk is at 18.65. Keep 310 mm beyond the top nosing.
X,A,B,WIDTH=4.88,15.90,18.34,.84
L,R,F=4.38,5.34,15.81
# Inspection envelope only. No opening into the hatch or cargo level.
FORE,AFT,INNER,OUTER=11.58,21.88,4.02,8.80


def panels(fore,aft,left,right):
    return ((fore,F,left,right),(F,B,left,L),(F,B,R,right),(B,aft,left,right))


def post_office(w):
    # Retain the G overhead. Split only the walking slab and use the original
    # Wing sheer/camber construction on all four edges of the well.
    w.area(11.58,22.04,3.18,5.41)
    w.piece(11.58,22.04,3.18,5.41,w.head,.04)
    for a,b,l,r in panels(11.58,22.04,3.18,5.41):
        w.piece(a,b,l,r,-.085,.085,'deck')


def build(ctx):
    q,nav,_,batches,deck,_=ctx
    base=q.levels['Mail']
    def g(x,s):return deck(x,s,'g')-base
    rise=g(X,B)
    n=ceil(rise/q.maxRiser)
    going=(B-A)/n
    step=rise/n
    # The No. 3 cargo roof stays continuous below the new, independent floor.
    cargo,=[r for r in q.cargo37 if r[0]==3]
    assert base-.07>q.levels[cargo[1]]+cargo[5]
    assert n==12 and 2.45<rise<2.47
    # Parts takes local Y forward. All elevations are above the fixed plate.
    t=Parts(batches,'MailHold518','well',(0,0,base))
    nav['areas'].append(['Mail',FORE,AFT,INNER,OUTER])

    def plate(m,a,b,l,r,z,h):
        t.box(m,(l+r)/2,-(a+b)/2,z,r-l,b-a,h)

    def wall(a,b,l,r,h):
        nav['obstacles'].append(['Mail',a,b,l,r])
        plate('chalk',a,b,l,r,0,h)

    plate('deck',FORE,AFT,INNER,OUTER,-.07,.07)
    ceiling=2.2
    for a,b,l,r in panels(FORE,AFT,INNER,OUTER):
        assert min(g(x,s) for x in (l,r) for s in (a,b))>ceiling+.035+.085
        plate('chalk',a,b,l,r,ceiling,.035)
    # Local boundaries. Do not infer a connection to the specie room.
    # 577. The mail room extends past the hatch up to C. Its forward
    # inboard boundary runs straight along the specie room and No. 3.
    from mailreturn530 import A as return_fore, H as return_height
    c,side,wing=6.72,3.048,8.40
    for a,b,l,r in [(c,FORE,side,wing),(FORE,return_fore,side,INNER)]:
        nav['areas'].append(['Mail',a,b,l,r])
        plate('deck',a,b,l,r,-.07,.07)
        plate('chalk',a,b,l,r,ceiling,.035)
    wall(c,c+.06,side,wing,ceiling)
    wall(c+.06,return_fore,side,side+.06,ceiling)
    wall(c+.06,FORE,wing-.06,wing,ceiling)
    wall(FORE,FORE+.06,wing-.06,OUTER,ceiling)
    # Downstand against the lower ceiling of the centreline return.
    plate('chalk',return_fore-.04,return_fore,side,INNER,return_height,ceiling-return_height)
    nav['mail577']=[[X,14.92,'Mail'],[X,12.64,'Mail'],[3.61,12.64,'Mail'],
                    [3.61,7.46,'Mail'],[7.5,7.46,'Mail'],[7.5,14.92,'Mail']]
    nav['lowerPaths'].append(nav['mail577'])
    wall(AFT-.06,AFT,INNER,OUTER,ceiling)
    wall(FORE+.06,AFT-.06,OUTER-.06,OUTER,ceiling)
    # Narrow voids on the flanks of the enclosed flight are inaccessible.
    # Chamfered lower supports stay above the cargo roof.
    wall(A,B,L,4.445,ceiling)
    wall(A,B,5.315,R,ceiling)
    wall(B,B+.06,L,R,ceiling)
    # Preserve the narrow boxed flank beside the mail flight. The new
    # opening into the sorting aisle begins on either side of this bay.
    plate('chalk',A,B,INNER,INNER+.04,0,return_height)
    plate('chalk',A,B,INNER+.04,L,0,ceiling)
    nav['obstacles'].append(['Mail',A,B,INNER,L])
    # Keep a continuous edge around the gap between the level lining
    # and the sloped G Deck. The aperture is open all the way to the top.
    def coaming(a,b,l,r,cap=None):
        corners=[(l,-b),(r,-b),(r,-a),(l,-a)]
        pts=[(x,y,ceiling) for x,y in corners]+[(x,y,g(x,-y) if cap is None else cap) for x,y in corners]
        t.add('iron',pts,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    coaming(F,B,L,L+.04)
    coaming(F,B,R-.04,R)
    coaming(F,F+.04,L+.04,R-.04)
    coaming(B-.02,B,L+.04,R-.04,rise-q.stairStock['tread'])
    # The old cheek and skirting start at 5.359 m. Keep the outboard
    # guard against that cheek only beyond its return at station 17.88.
    nav['obstacles'].extend([['g',F,B,L,4.445],['g',F,F+.08,L,R],
                             ['g',A,17.88,R,5.41],['g',17.88,B,R-.04,5.41]])
    t=Parts(batches,'MailFlight518','well',(0,0,base))
    grip=q.stairStock['railHeight']
    thick=q.stairStock['tread']
    for i in range(n):
        z=step*(i+1)
        s=A+i*going
        t.box('deck',X,-s-going/2,z-thick,WIDTH,going,thick)
        t.box('iron',X,-s-.01,z-step,WIDTH,.020,step-thick)
        t.box('buff',X,-s-.021,z,WIDTH,.042,.003)
    for sign in [-1,1]:
        # The first stringer stays above the floor. Its upper end is
        # recessed below the top tread and adjacent landing.
        x=X+sign*.429
        t.girder('iron',(x,-A-.04,.06),(x,-B+.05,rise-.08),.11,.028)
        rail=X+sign*.389
        def at(f):return rail,-A-f*(B-A),grip+rise*f
        t.rod('iron',at(0),at(1),.021)
        for i in (0,4,8,11):
            u=(i+.5)/n
            x,y,h=at(u)
            t.rod('iron',(x,y,step*(i+1)),(x,y,h),.015)
            t.rod('iron',(x,y,step*(i+1)),(x,y,step*(i+1)+.042),.026)
    # The G guards protect the stair from both direction changes on the
    # landing. Leave the aft end open to the two adjacent flights.
    t=Parts(batches,'MailGuard518','well',(0,0,base))
    runs=[[(4.412,s) for s in (18.31,17.49,16.66,15.85)],
          [(4.412,15.85),(5.318,15.85)],[(5.318,17.91),(5.318,18.31)]]
    posts=set()
    for run in runs:
        for x,s in run:
            if (x,s) in posts:continue
            posts.add((x,s))
            h=g(x,s)
            t.rod('iron',(x,-s,h-.006),(x,-s,h+grip),.018)
            t.rod('iron',(x,-s,h-.006),(x,-s,h+.042),.027)
        for (x,s),(u,v) in zip(run,run[1:]):
            for z,r in ((grip,.021),(grip/2,.013)):
                t.rod('iron',(x,-s,g(x,s)+z),(u,-v,g(u,v)+z),r)
    nav['stairs'].append(['Mail handling','Mail','g',X,A,B,WIDTH])
    nav['lowerPaths'].append([[6,18.65,'g'],[X,18.65,'g'],[X,14.92,'Mail'],
                              [7.5,14.92,'Mail'],[7.5,20.75,'Mail']])
