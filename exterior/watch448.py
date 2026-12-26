"""Three fitted E watches. Share the upper bulkhead and the paired spiral wells."""
from lower36 import Wing
from peaks52 import UPPER_A

def install(ctx):
    front,half=UPPER_A
    division=-21.65
    w=Wing(ctx,'E',1,2.42)
    # 445 already supplies the full forward end. The ceiling and floor
    # narrow independently of the wider return beside No. 1 hatch.
    w.slab(front,division,-half,half)
    w.slab(division,-16.27,-4.11,4.11)
    w.slab(-16.27,-15.73,-2.25,2.25)
    # The approach turns to port. Preserve the starboard blind end.
    w.end(-15.73,-2.25,3.28)
    w.end(-11.73,-2.25,2.25)
    w.end(-9.12,-5.79,5.79)
    edge=w.q.crew37['s']-w.q.crew37['radius']
    for hand in (-1,1):
        w=Wing(ctx,'E',hand,2.42)
        w.slab(-16.27,-11.73,2.25,5.79)
        w.slab(-11.73,edge,0,5.79)
        w.slab(edge,-9.12,2.2,5.79)
        w.side(half,front,division)
        w.end(division,.43,4.11)
        w.side(4.11,division,-16.27)
        w.side(.67,division,-16.45)
        w.end(-16.45,.67,3.28)
        w.side(3.28,-16.45,-14.35)
        w.end(-14.35,3.28,3.69)
        w.side(3.69,-14.35,-13.125)
        w.side(3.69,-12.265,-11.57)
        w.side(3.69,-10.71,-9.12)
        w.end(-11.73,3.69,5.79)
        w.side(2.25,-15.73,-11.73)
        w.side(2.2,edge,-9.12)
        w.side(5.79,-16.27,-9.12)
        w.end(-16.27,4.11,5.79)
        w.path([(0,-11.29),(2.93,-11.29),(2.93,-14.97)])
        label=w.room(-16.27,-11.73,3.69,5.79,'Trimmers’ watch',
                     [(2.93,-11.29),(2.93,-12.695),(4.74,-12.695)])
        w.opening(-12.695,3.69,True,1,label)
    w=Wing(ctx,'E',-1,2.42)
    label=w.room(front,division,-half,half,'Trimmers’ forward watch',
                 [(2.93,-11.29),(2.93,-16.09),(0,-16.09),(0,-22.88)])
    w.opening(division,0,False,-1,label)
