"""Bulkhead N. Only X176 fits the registered port working passage."""
from slides287 import HEIGHT,SILL,lateral
N=177.6244
WIDTH=4.5*.3048
SLOT=(N+.037,N+.297)

def install(ctx):
    from lower36 import Wing
    from doors29 import leaves
    from passage import N_IN,N_OUT,N_LANE
    w=Wing(ctx,'E',-1,2.6232)
    a,b=N_LANE-WIDTH/2,N_LANE+WIDTH/2
    # Keep the pocket wholly aft of the possible electrical escape.
    # The plate slides toward the centreline. No new walking surface.
    stop=1.32
    front,back=SLOT
    w.piece(N-.037,N+.32,stop,N_IN,-.12,.12,'deck')
    w.piece(N-.037,front,stop,N_IN-.041,0,2.19)
    w.piece(back,N+.32,stop,N_IN-.041,0,2.19)
    w.piece(front,back,stop,stop+.05,0,2.19)
    w.piece(N-.037,N+.32,stop,N_IN-.041,2.19,.036)
    w.end(N,N_IN+.041,a-.06)
    w.end(N,b+.06,N_OUT-.041)
    for x in (a-.03,b+.03):
        w.nav['obstacles'].append(['E',N-.075,N+.075,*w.bounds(x-.03,x+.03)])
        w.piece(N-.075,N+.075,x-.03,x+.03,0,HEIGHT+SILL+.064,'iron')
    w.piece(N-.037,N+.037,a-.06,b+.06,HEIGHT+SILL+.064,w.head-HEIGHT-SILL-.064)
    w.nav['obstacles'].append(['E',N+.046,N+.315,*w.bounds(N_IN,a)])
    def graded(x,s,k):
        return w.deck(x,s,k)+w.z(s)-w.q.levels[k]
    lateral(w.batches,graded,N,-N_LANE,'E','after','N bulkhead',544,'X176',
            face=1,opening_width=WIDTH)
    w.nav['leaves'].append(leaves[-1])
