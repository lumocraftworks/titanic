"""E Deck at L. Centres follow the working and passenger alleys in this fit."""
from slides287 import HEIGHT, SILL, lateral
L=141.11
PORT_WIDTH=4.5*.3048
STBD_WIDTH=3*.3048

def install(ctx):
    from lower36 import Wing
    for hand,gate,centre,width,inner,outer,stop in (
            (-1,'X167',8.54,PORT_WIDTH,7.2446,9.8354,5.95),
            (1,'X168',8.31,STBD_WIDTH,7.64,8.98,6.42)):
        w=Wing(ctx,'E',hand,2.6232)
        a,b=centre-width/2,centre+width/2
        # Keep the pocket boxed in. Passage lining retains its collision limit.
        w.piece(140.884,140.906,stop,inner-.041,0,2.19)
        w.piece(141.073,141.147,stop,inner-.041,0,2.19)
        w.piece(140.906,141.073,stop,stop+.05,0,2.19)
        w.piece(140.884,141.147,stop,inner-.041,2.19,.036)
        w.end(L,inner-.041,a-.06)
        w.end(L,b+.06,outer-.041)
        for x in (a-.03,b+.03):
            w.nav['obstacles'].append(['E',L-.075,L+.075,*w.bounds(x-.03,x+.03)])
            w.piece(L-.075,L+.075,x-.03,x+.03,0,HEIGHT+SILL+.064,'iron')
        w.piece(L-.037,L+.037,a-.06,b+.06,HEIGHT+SILL+.064,w.head-HEIGHT-SILL-.064)
        w.nav['obstacles'].append(['E',L-.30,L-.046,*w.bounds(inner,a)])
        def graded(x,s,k):
            return w.deck(x,s,k)+w.z(s)-w.q.levels[k]
        lateral(w.batches,graded,L,hand*centre,'E','after','L bulkhead',512,gate,
                face=-1,opening_width=width)
