"""F at M. Single lateral door and a locker-lined crossing ahead of the stair."""
from slides287 import lateral,WIDTH,HEIGHT,SILL

M=158.43
PORT=145.5*.0254
CASING=156.46
TURN=157.39


def approach(w):
    # Branch coordinates are local to the bank. Both banks leave by port.
    return [(-w.hand*u,s) for u,s in ((1.85,162.60),(1.85,163.32),(3.58,163.32),
             (3.58,159.21),(PORT,159.21),(PORT,TURN))]+[(6.78,TURN)]


def install(ctx):
    from lower36 import Wing
    for hand in (1,-1):
        w=Wing(ctx,'l',hand,2.32)
        w.side(6.08,141.24,CASING)
        w.slab(157.82,M,2.90,6.08)
        if hand>0:w.end(M,2.90,7.50)
    w.slab(CASING,157.82,-6.08,6.08)
    w.end(CASING,-6.08,6.08)
    w.nav['obstacles'].append(['l',157.82,M,-3.01,3.01])
    # Seven comparative divisions project less than on the plate to
    # clear the existing stair enclosure. No assumption of shelf layout.
    w.nav['obstacles'].append(['l',156.497,156.97,-3.15,5.46])
    w.piece(156.497,156.91,-5.46,3.15,0,2.10)
    for i in range(7):
        a=-5.46+1.23*i
        w.piece(156.91,156.94,a+.012,a+1.218,.09,1.97,'deck')
        w.piece(156.94,156.97,a+.098,a+.132,.93,.13,'buff')
    left,right=PORT-WIDTH/2,PORT+WIDTH/2
    w.end(M,2.90,left-.06)
    w.end(M,right+.06,7.50)
    for x in (left-.03,right+.03):
        w.nav['obstacles'].append(['l',M-.075,M+.075,*w.bounds(x-.03,x+.03)])
        w.piece(M-.075,M+.075,x-.03,x+.03,0,HEIGHT+SILL+.064,'iron')
    w.piece(M-.037,M+.037,left-.06,right+.06,HEIGHT+SILL+.064,w.head-HEIGHT-SILL-.064)
    w.nav['obstacles'].append(['l',M+.046,M+.30,-5.2793,-right])
    lateral(w.batches,w.deck,M,-PORT,'l','after','M bulkhead',504,'X170')
