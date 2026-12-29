"""Port descent into No. 3 baggage, a fitted stair inside the existing G room."""
from math import ceil
from fittings import Parts

# Positive u measures to port. The G landing is at the outboard end.
S,TOE,HEAD,WIDTH=9.64,4.72,6.69,.84
F,A,L=9.16,10.12,4.63
FORE,AFT,INNER,OUTER=6.72,21.88,3.34,8.40


def panels(a,b,l,r):
    return ((a,F,l,r),(F,A,l,L),(F,A,HEAD,r),(A,b,l,r))


def entry(w,a,b,l,r):
    assert (a,b,l,r)==(6.72,10.39,4.53,9.02)
    w.area(a,b,l,r)
    w.piece(a,b,l,r,w.head,.04)
    for panel in panels(a,b,l,r):
        w.piece(*panel,-.085,.085,'deck')


def install(q,nav,batches,deck):
    base=q.levels['Baggage']
    assert base==q.levels['Mail']
    def g(u,s):return deck(-u,s,'g')-base
    rise=g(HEAD,S)
    n=ceil(rise/q.maxRiser)
    run=HEAD-TOE
    going=run/n
    step=rise/n
    cargo,=[r for r in q.cargo37 if r[0]==3]
    assert base-.07>q.levels[cargo[1]]+cargo[5]
    assert n==14 and 2.71<rise<2.72
    t=Parts(batches,'BaggageHold529','well',(0,0,base))
    nav['areas'].append(['Baggage',FORE,AFT,-OUTER,-INNER])

    def plate(m,a,b,l,r,z,h):
        t.box(m,-(l+r)/2,-(a+b)/2,z,r-l,b-a,h)

    def wall(a,b,l,r):
        nav['obstacles'].append(['Baggage',a,b,-r,-l])
        plate('chalk',a,b,l,r,0,ceiling)

    plate('deck',FORE,AFT,INNER,OUTER,-.07,.07)
    ceiling=2.2
    for a,b,l,r in panels(FORE,AFT,INNER,OUTER):
        assert min(g(u,s) for u in (l,r) for s in (a,b))>ceiling+.035+.085
        plate('chalk',a,b,l,r,ceiling,.035)
    # 589. On Plate V baggage wraps around the forward port corner of
    # the bunker hatch up to C. Keep the specie room and hatch shut.
    from mailreturn530 import A as return_fore, H as return_height
    front,back,offset,side=cargo[6:10]
    assert offset==0 and FORE<front<back<return_fore and side<INNER
    for a,b,l in [(FORE,front,0),(front,return_fore,side)]:
        nav['areas'].append(['Baggage',a,b,-INNER,-l])
        plate('deck',a,b,l,INNER,-.07,.07)
        plate('chalk',a,b,l,INNER,ceiling,.035)
    wall(FORE,FORE+.06,0,OUTER)
    wall(AFT-.06,AFT,INNER,OUTER)
    wall(FORE+.06,AFT-.06,OUTER-.06,OUTER)
    wall(FORE+.06,front-.06,0,.06)
    wall(front-.06,front,0,side+.06)
    wall(front,return_fore,side,side+.06)
    plate('chalk',return_fore-.04,return_fore,side,INNER,return_height,ceiling-return_height)
    # Lower casing closes the inaccessible wedge beneath the treads.
    wall(F,F+.045,TOE,HEAD)
    wall(A-.045,A,TOE,HEAD)
    wall(F,A,HEAD,HEAD+.06)

    def coaming(a,b,l,r,cap=None):
        corners=[(-r,-b),(-l,-b),(-l,-a),(-r,-a)]
        pts=[(x,y,ceiling) for x,y in corners]+[(x,y,g(-x,-y) if cap is None else cap) for x,y in corners]
        t.add('iron',pts,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    coaming(F,F+.04,L,HEAD)
    coaming(A-.04,A,L,HEAD)
    coaming(F+.04,A-.04,L,L+.04)
    coaming(F+.04,A-.04,HEAD-.02,HEAD,rise-q.stairStock['tread'])
    nav['obstacles'].extend([['g',F,F+.055,-HEAD,-L],['g',A-.055,A,-HEAD,-L],
                             ['g',F,A,-TOE,-L]])
    t=Parts(batches,'BaggageFlight529','well',(0,0,base))
    grip=q.stairStock['railHeight']
    thick=q.stairStock['tread']
    for i in range(n):
        z=step*(i+1)
        u=TOE+i*going
        t.box('deck',-u-going/2,-S,z-thick,going,WIDTH,thick)
        t.box('iron',-u-.01,-S,z-step,.020,WIDTH,step-thick)
        t.box('buff',-u-.021,-S,z,.042,WIDTH,.003)
    for sign in [-1,1]:
        s=S+sign*.429
        t.girder('iron',(-TOE-.04,-s,.06),(-HEAD+.05,-s,rise-.08),.11,.028)
        rail=S+sign*.389
        def at(f):return -TOE-f*run,-rail,grip+rise*f
        t.rod('iron',at(0),at(1),.021)
        for i in (0,4,9,13):
            f=(i+.5)/n
            x,y,h=at(f)
            t.rod('iron',(x,y,step*(i+1)),(x,y,h),.015)
            t.rod('iron',(x,y,step*(i+1)),(x,y,step*(i+1)+.042),.026)
    t=Parts(batches,'BaggageGuard529','well',(0,0,base))
    # One continuous barrier round three sides. Remain inside the G room.
    path=[(u,F+.028) for u in (6.66,6,5.33,4.66)]+[(u,A-.028) for u in (4.66,5.33,6,6.66)]
    for u,s in path:
        h=g(u,s)
        t.rod('iron',(-u,-s,h-.006),(-u,-s,h+grip),.018)
        t.rod('iron',(-u,-s,h-.006),(-u,-s,h+.042),.027)
    for (u,s),(v,b) in zip(path,path[1:]):
        for z,r in ((grip,.021),(grip/2,.013)):
            t.rod('iron',(-u,-s,g(u,s)+z),(-v,-b,g(v,b)+z),r)
    nav['stairs'].append(['Baggage handling','Baggage','g',S,-TOE,-HEAD,WIDTH,'x'])
    nav['lowerPaths'].append([[-5.68,8.555,'g'],[-7.06,8.555,'g'],[-7.06,S,'g'],
                              [-4.02,S,'Baggage'],[-4.02,17.32,'Baggage'],[-7,17.32,'Baggage']])
    nav['baggage589']=[[x,s,'Baggage'] for x,s in [
        (-4.02,S),(-4.02,8.52),(-.72,8.52),(-.72,7.12),
        (-7.55,7.12),(-7.55,17.32),(-7,17.32)]]
    nav['lowerPaths'].append(nav['baggage589'])
