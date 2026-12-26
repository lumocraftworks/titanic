"""One hand-operated door on F at N. The published port offset is secondary."""
from slides287 import lateral,WIDTH,HEIGHT,SILL

N=177.6244
PORT=147*.0254
BACK=N-.38
INNER=2.05


def install(ctx):
    from lower36 import Wing
    w=Wing(ctx,'l',-1,2.32)
    w.slab(177.56,177.70,2.90,4.33)
    w.side(4.33,177.56,177.70)
    w.side(2.90,165.90,BACK)
    w.side(2.90,N,179.65)
    # Park the leaf in a shallow recess on the forward side. The
    # pocket is part of the mechanism, outside the walking envelope.
    w.end(BACK,INNER,2.90)
    w.side(INNER,BACK,N)
    w.piece(BACK,N,INNER,2.90,-.085,.085,'deck')
    w.piece(BACK,N,INNER,2.90,w.head,.04)
    w.nav['obstacles'].append(['l',BACK,N,-2.937,-2.863])
    left,right=PORT-WIDTH/2,PORT+WIDTH/2
    w.end(N,INNER,left-.06)
    w.end(N,right+.06,4.33)
    for x in (left-.03,right+.03):
        w.nav['obstacles'].append(['l',N-.075,N+.075,*w.bounds(x-.03,x+.03)])
        w.piece(N-.075,N+.075,x-.03,x+.03,0,HEIGHT+SILL+.064,'iron')
    w.piece(N-.037,N+.037,left-.06,right+.06,HEIGHT+SILL+.064,w.head-HEIGHT-SILL-.064)
    w.nav['obstacles'].append(['l',N-.30,N-.046,-left,-INNER])
    lateral(w.batches,w.deck,N,-PORT,'l','after','N bulkhead',500,'X175',face=-1)
    w.path([(1.85,162.6),(1.85,163.32),(3.58,163.32),(3.58,176.61),
            (PORT,176.61),(PORT,178.63),(3.58,178.63),(3.58,181.42),
            (1.85,181.42),(1.85,181.72)])
