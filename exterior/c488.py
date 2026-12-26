"""The single low, hand-worked lateral doorway on F at C bulkhead."""
from slides287 import D_CENTRE, D_WALL, WIDTH, SILL, RUNOUT, C_HEIGHT, lateral

C=6.6316
CASE=7.41
CROSS=7.02
GATE=-D_CENTRE


def install(ctx):
    from lower36 import Wing
    w=Wing(ctx,'f',1,2.21)
    # The blind space aft of No. 2 now houses the stowed slide. Behind
    # the division a cross passage runs immediately forward of No. 3.
    w.slab(5.42,CASE,-3.65,-1.48)
    for l,r in [(-1.48,0),(0,1.76),(1.76,3.52)]:w.slab(C,CASE,l,r)
    w.end(5.42,-3.65,-1.48)
    w.side(-1.48,5.42,C)
    w.end(CASE,-D_WALL,3.52)
    w.path([(-4.43,-.30),(-4.43,5.88),(-1.97,5.88)])

    port,inner=GATE-WIDTH/2,GATE+WIDTH/2
    w.end(C,-5.05,port-.06)
    w.end(C,inner+.06,4.95)
    for u in (port-.03,inner+.03):
        w.nav['obstacles'].append(['f',C-.075,C+.075,u-.03,u+.03])
        w.piece(C-.075,C+.075,u-.03,u+.03,0,C_HEIGHT+SILL+.064,'iron')
    w.piece(C-.037,C+.037,port-.06,inner+.06,C_HEIGHT+SILL+.06,w.head-C_HEIGHT-SILL-.06)
    w.nav['obstacles'].append(['f',C-.30,C-.046,inner,inner+WIDTH+RUNOUT+.08])
    lateral(w.batches,w.deck,C,GATE,'f','well','C bulkhead',488,'X147',face=-1)
