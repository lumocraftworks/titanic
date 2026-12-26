"""Provisional G Deck service bays. The watch study supplies the landing and shell."""
from fittings import Parts
from lower36 import Wing
from skin import zone
from wash163 import basin_fittings


def install(ctx):
    nav=ctx[1]
    nav['wash458']=[]
    for hand,side in ((-1,'Port'),(1,'Starboard')):
        w=Wing(ctx,'g',hand,2.21)
        wall=-10.49
        w.end(wall,2.20,2.48)
        w.end(wall,3.34,4.67)
        label=w.room(wall,-9.12,2.20,4.67,side+' crew wash place',[
            (0,-11.29),(2.91,-11.29),(2.91,-9.62),(3.945,-9.62)])
        w.opening(wall,2.91,False,1,label)

        def part(name,x,s,axis):
            z=w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
            return Parts(w.batches,name,zone(s),(x,s,z),axis)
        # Carry the level sill over the deck camber.
        seat=part('WashSeat458',w.x(2.91),wall,(hand,0))
        seat.box('iron',0,.075,-.026,.985,.18,.027,True)

        x,s=w.x(3.945),wall+.312
        nav['wash458'].append([w.k,x,s,.70,.55,'Basin'])
        nav['obstacles'].append([w.k,s-.275,s+.275,x-.35,x+.35])
        basin_fittings(part('CrewBasin458',x,s,(-1,0)),single=True)
