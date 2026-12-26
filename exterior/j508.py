"""F Deck, bulkhead J. Trial centres fitted to the service alley limits."""
from slides287 import lateral,WIDTH,HEIGHT,SILL

J=109.74
CENTRE=6.91
TURN=110.11
INBOARD=CENTRE-WIDTH/2
OUTBOARD=CENTRE+WIDTH/2


def stop(s,wall,solid):
    assert abs(s-J)<.001
    edge=INBOARD-.06
    solid('m',J-.048,J+.048,-edge,edge,2.59)
    for hand in (-1,1):
        solid('m',J-.048,J+.048,*sorted((hand*(OUTBOARD+.06),hand*wall)),2.59)


def approach(w):
    # Preserve the two independent openings along the galley side wall.
    # Turn in before the service rooms instead of entering the range bay.
    w.wall(J,110.49,7.47,7.544)
    w.wall(110.416,110.49,5.203,7.47)
    return [(CENTRE,109.12),(CENTRE,TURN),(4.32,TURN)]


def install(ctx):
    from lower36 import Wing
    for hand,gate in [(-1,'X161'),(1,'X162')]:
        w=Wing(ctx,'m',hand,2.59)
        for x in (INBOARD-.03,OUTBOARD+.03):
            w.nav['obstacles'].append(['m',J-.075,J+.075,*w.bounds(x-.03,x+.03)])
            w.piece(J-.075,J+.075,x-.03,x+.03,0,HEIGHT+SILL+.064,'iron')
        w.piece(J-.048,J+.048,INBOARD-.06,OUTBOARD+.06,HEIGHT+SILL+.064,w.head-HEIGHT-SILL-.064)
        w.nav['obstacles'].append(['m',J-.30,J-.046,*w.bounds(OUTBOARD,OUTBOARD+1.1264)])
        lateral(w.batches,w.deck,J,hand*CENTRE,'m','amidships','J bulkhead',508,gate,face=-1)
