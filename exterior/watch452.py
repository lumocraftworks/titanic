"""F Deck fore watch. Doors open from the spiral landing into the two flanks."""
from lower36 import Wing

def entry(ctx,hand):
    w=Wing(ctx,'f',hand,2.22)
    path=[(2.93,-11.29),(2.93,-10.78)]
    if hand<0:
        name='Firemen’s third watch'
        path.extend([(2.93,-17.24),(0,-17.24)])
    else:
        name='Starboard crew annex'
        path.append((2.93,-15.40))
    label=w.room(-16.27,-11.73,2.25,4.67,name,path)
    w.opening(-11.73,2.93,False,-1,label)

def install(ctx):
    w=Wing(ctx,'f',1,2.22)
    a=-22.6292
    w.slab(a,-16.27,-3.88,3.88)
    w.end(a,-3.88,3.88)
    w.side(-3.88,a,-16.27)
    w.side(3.88,a,-16.27)
    # Only the port flank is continuous with the sleeping quarters.
    w.end(-16.27,-4.67,-3.88)
    w.end(-16.27,-2.25,4.67)
    w.end(-9.12,-4.67,4.67)
    edge=w.q.crew37['s']-w.q.crew37['radius']
    for hand in (-1,1):
        w=Wing(ctx,'f',hand,2.22)
        w.slab(-16.27,-11.73,2.25,4.67)
        w.slab(-11.73,edge,0,4.67)
        w.slab(edge,-9.12,2.2,4.67)
        w.side(2.2,edge,-9.12)
        w.side(2.25,-16.27,-11.73)
        w.side(4.67,-16.27,-9.12)
        w.end(-11.73,0,2.50)
        w.end(-11.73,3.36,4.67)
        w.path([(0,-11.29),(2.93,-11.29)])
    entry(ctx,-1)

def annex(ctx):
    # Append R36-334 only after all the established rooms.
    entry(ctx,1)
