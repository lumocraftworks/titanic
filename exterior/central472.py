"""Central G Deck cabin groups in the comparative Titanic panel, bow right."""
FRONT=-6.08
FORE=-4.98
MIDDLE=-2.88
AFT=-.78
CUTS=(-4.17,-1.97,-.44,1.09,3.29)
GATES=(-3.07,-.865,-.015,2.19)
# The original .68 opening put hinge hardware in the body sweep.
WIDTH=.710


def install(ctx):
    from lower36 import Wing
    from detail474 import furnish
    w=Wing(ctx,'g',1,2.21)
    assert len(w.nav['lowerRooms'])==338
    # Keep the original stair lining at x3.29. Its transverse opening is
    # cut in lower_bank. Join the padded navigation surface at that landing.
    w.area(FRONT,FORE,3.29,3.55)
    w.nav['obstacles'].append(['g',AFT-.04,AFT+.04,3.29,3.52])
    for a,b in [(FRONT,FORE),(FORE,MIDDLE),(MIDDLE,AFT)]:
        for l,r in zip((-4.95,*CUTS),CUTS):
            w.slab(a,b,l,r)
    # 476. The forward row now forms the opposite wall of the passage.
    w.side(-4.95,FORE,AFT)
    w.end(MIDDLE,CUTS[0],CUTS[-1])
    for x in CUTS[:-1]:w.side(x,FORE,AFT)
    w.path([(4.23,-1.41),(4.23,-.33),(-4.56,-.33),(-4.56,-5.53),(3.91,-5.53),(3.91,-1.41)])
    for s,sign,a,b in [(FORE,1,FORE,MIDDLE),(AFT,-1,MIDDLE,AFT)]:
        for i,(l,r,x) in enumerate(zip(CUTS,CUTS[1:],GATES)):
            w.end(s,l,x-WIDTH/2)
            w.end(s,x+WIDTH/2,r)
            start=[(3.91,-5.53),(x,-5.53)] if sign>0 else [(4.23,-1.41),(4.23,-.33),(x,-.33)]
            label=w.room(a,b,l,r,'Central third-class cabin',start+[(x,(a+b)/2)])
            hinge=(sign,1,-1,sign)[i]
            w.opening(s,x,False,sign,label,WIDTH,reverse=hinge<0)
            furnish(w,a,b,l,r,sign,i)
