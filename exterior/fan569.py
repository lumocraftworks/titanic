"""E fan store off the port working alley, schematic recess, no onward route."""
from doors29 import leaves

# Plate IV bay registered at s149.16–151.02. Preserve R36-304's aft face.
A,B=149.4278,151.25
CASE,DOOR,EDGE=1.31,2.80,4.4846
S,WIDTH=150.06,.80

def append(ctx):
    from lower36 import Wing
    w=Wing(ctx,'E',-1,2.4)
    assert len(w.nav['lowerRooms'])==370
    # Keep the existing full-width working passage. Only the inboard lining
    # is interrupted. The fitted recess reaches the plate's fan-store face.
    w.slab(A,B,CASE,EDGE)
    w.end(A,CASE,EDGE)
    w.end(B,CASE,EDGE)
    w.side(CASE,A,B)
    w.side(DOOR,A+.037,S-WIDTH/2)
    w.side(DOOR,S+WIDTH/2,B-.037)
    w.piece(A-.037,B+.037,EDGE-.041,EDGE+.041,2.4,.224)
    # Rejoin the through route before turning across the recess.
    label=w.room(A,B,CASE,DOOR,'Fan store',[(5.78,147.98),(5.78,S),(4.1,S),(2.02,S)])
    w.opening(S,DOOR,True,1,label,WIDTH)
    leaves[-1]['gate569']='X1864'
    w.nav['leaves'].append(leaves[-1])
