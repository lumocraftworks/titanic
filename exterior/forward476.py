"""Six provisional third-class rooms between B and the forward cross passage."""
from central472 import FRONT,FORE,CUTS,GATES,WIDTH

LIMIT=-8.84
PORT=-6.48
RETURN=5.92
PARTITIONS=(PORT,*CUTS,RETURN)
THRESHOLDS=(-5.325,*GATES,4.605)


def install(ctx):
    from lower36 import Wing
    from detail478 import furnish
    w=Wing(ctx,'g',1,2.21)
    assert len(w.nav['lowerRooms'])==346
    # Extend the cross passage to the port end door. The other end opens
    # directly onto the stair landing, preserving its outboard sidelight.
    w.slab(FRONT,FORE,PORT,-4.95)
    w.side(PORT,FRONT,FORE)
    w.end(FORE,PORT,-4.95)
    w.area(FRONT,-5.74,CUTS[-1],RETURN)
    for x in PARTITIONS:w.side(x,LIMIT,FRONT)
    mid=(LIMIT+FRONT)/2
    for i,(l,r,x) in enumerate(zip(PARTITIONS,PARTITIONS[1:],THRESHOLDS)):
        for a,b in [(LIMIT,mid),(mid,FRONT)]:w.slab(a,b,l,r)
        w.end(LIMIT,l,r)
        w.end(FRONT,l,x-WIDTH/2)
        w.end(FRONT,x+WIDTH/2,r)
        label=w.room(LIMIT,FRONT,l,r,'Third-class cabin abaft B',
                     [(3.91,-5.53),(x,-5.53),(x,mid)])
        w.opening(FRONT,x,False,-1,label,WIDTH,reverse=i!=2)
        furnish(w,LIMIT,FRONT,l,r,i)
