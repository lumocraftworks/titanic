"""Provisional wash places beside the E Deck spiral landing."""
from fittings import Parts
from lower36 import Wing
from skin import zone
from wash163 import basin_fittings


def install(ctx):
    _,nav,*_=ctx
    # The watch bank supplies the slabs, transverse partition and door gaps.
    nav['wash450']=[]
    for hand,side in ((-1,'Port'),(1,'Starboard')):
        w=Wing(ctx,'E',hand,2.42)
        label=w.room(-11.73,-9.12,3.69,5.79,side+' crew wash place',[
            (0,-11.29),(2.93,-11.29),(2.93,-11.14),
            (4.56,-11.14),(4.56,-10.63),(5.205,-10.63)])
        def fittings(name,x,s,axis):
            z=w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
            return Parts(w.batches,name,zone(s),(x,s,z),axis)
        w.opening(-11.14,3.69,True,1,label)
        # Back the level sill on the sloping deck as in the watch entrances.
        seat=fittings('WashSeat450',w.x(3.69),-11.14,(0,1))
        seat.box('iron',0,.075,-.026,.985,.18,.027,True)
        x,s=w.x(5.205),-11.73+.312
        nav['wash450'].append(['E',x,s,.70,.55,'Basin'])
        nav['obstacles'].append(['E',s-.275,s+.275,x-.35,x+.35])
        basin_fittings(fittings('CrewBasin450',x,s,(-1,0)),single=True)
