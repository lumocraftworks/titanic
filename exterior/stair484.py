"""Reversible G Deck trial between the surviving stair axis and the shell."""
from court131 import berth
from fittings import Parts
from skin import zone
from central472 import FORE,MIDDLE,AFT,WIDTH

INNER=5.91
OUTER=7.11
RETURN=7.49
GATE=6.95


def install(ctx):
    from lower36 import Wing
    w=Wing(ctx,'g',1,2.21)
    assert len(w.nav['lowerRooms'])==354
    w.slab(FORE,MIDDLE,INNER,OUTER)
    w.slab(MIDDLE,AFT,INNER,RETURN)
    w.end(FORE,INNER,OUTER)
    w.side(INNER,FORE,AFT)
    w.side(OUTER,FORE,MIDDLE)
    w.end(MIDDLE,OUTER,RETURN)
    w.side(RETURN,MIDDLE,AFT)
    w.end(AFT,INNER,GATE-WIDTH/2)
    w.end(AFT,GATE+WIDTH/2,RETURN)
    # The room schedule records the full-length rectangle. The G100
    # reservation includes the wider after portion alongside the gate.
    label=w.room(FORE,AFT,INNER,OUTER,'Third-class cabin beside stair',
                 [(4.23,-1.41),(4.23,-.425),(GATE,-.425),(GATE,-2.23),
                  (6.81,-2.23),(6.81,-3.93)])
    w.opening(AFT,GATE,False,-1,label,WIDTH,reverse=True)

    def floor(x,s):return w.deck(x,s,w.k)
    x=INNER+.347
    for s,head in [(-3.93,-1),(-1.83,1)]:
        part=Parts(w.batches,'StairBerth484',zone(s),(x,s,floor(x,s)),(0,1))
        berth(w,part,0,1,head,1.95,.59,floor,edge='StairEdge484')
        w.nav.setdefault('fit484',[]).append([w.k,x,s,.59,1.95])
        w.nav['obstacles'].append([w.k,s-.975,s+.975,x-.295,x+.295])
