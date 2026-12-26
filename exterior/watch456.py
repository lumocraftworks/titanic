"""Fitted G Deck watch partition forward of the paired crew stairs."""
from lower36 import Wing

def install(ctx):
    w=Wing(ctx,'g',1,2.21)
    a=-22.6292
    w.slab(a,-16.27,-3.39,3.39)
    w.end(a,-3.39,3.39)
    # The greasers' room runs across the centreline in front of No. 1.
    w.side(-.60,a,-16.94)
    w.end(-16.94,-2.15,-.60)
    w.side(-2.15,-16.94,-16.27)
    w.end(-16.27,-2.25,2.25)
    w.end(-9.12,-4.67,4.67)
    edge=w.q.crew37['s']-w.q.crew37['radius']
    for hand in (-1,1):
        w=Wing(ctx,'g',hand,2.21)
        w.side(3.39,a,-16.27)
        w.end(-16.27,3.39,4.67)
        w.slab(-16.27,-11.73,2.25,4.67)
        w.slab(-11.73,edge,0,4.67)
        w.slab(edge,-9.12,2.2,4.67)
        w.side(2.2,edge,-9.12)
        w.side(2.25,-16.27,-11.73)
        w.side(4.67,-16.27,-9.12)
        w.end(-11.73,0,2.50)
        w.end(-11.73,3.36,4.67)
        w.path([(0,-11.29),(2.93,-11.29)])
        name,turn,lane,stop=('Leading firemen',-17.88,2.05,-19.20) if hand<0 else ('Greasers',-17.24,2.365,-18.60)
        label=w.room(-16.27,-11.73,2.25,4.67,name,
                     [(2.93,-11.29),(2.93,-10.78),(2.93,turn),(lane,turn),(lane,stop)])
        w.opening(-11.73,2.93,False,-1,label)
