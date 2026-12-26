"""F Deck firemen’s WC trial. The plate identifies rooms but no fixture count."""
from fittings import Parts
from lower36 import Wing
from skin import zone
from wash163 import closet_fittings


def install(ctx):
    _,nav,*_=ctx
    nav['wash454']=[]
    # Study 452 supplies the aft wall, spiral casing and both forward doors.
    for hand,side in ((-1,'Port'),(1,'Starboard')):
        w=Wing(ctx,'f',hand,2.22)
        w.end(-10.49,2.2,3.42)
        w.side(3.42,-11.73,-11.54)
        w.side(3.42,-10.74,-10.49)
        label=w.room(-11.73,-9.12,3.42,4.67,side+' firemen’s WC',[
            (0,-11.29),(2.93,-11.29),(2.93,-11.14),
            (3.95,-11.14),(3.95,-9.40)])
        w.opening(-11.14,3.42,True,1,label,.80)

        def base(x,s):
            return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
        x,s=w.x(3.42),-11.14
        seat=Parts(w.batches,'WCSeat454',zone(s),(x,s,base(x,s)),(0,1))
        seat.box('iron',0,.075,-.026,.925,.18,.027,True)

        # The pan sits in the inboard return of the room. Extend the two
        # supports and cistern to the 37 mm half-lining on the aft face.
        x,s=w.x(2.80),-10.06
        nav['wash454'].append([w.k,x,s,.48,.78,'Closet'])
        nav['obstacles'].append([w.k,s-.39,s+.39,x-.24,x+.24])
        pan=Parts(w.batches,'CrewWC454',zone(s),(x,s,base(x,s)),(-1,0))
        closet_fittings(pan,base(x,s+.05)-base(x,s),back=.430-.037)
