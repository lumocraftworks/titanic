"""Comparative G plate, port brine return room. See study 196."""
from doors29 import leaves
from fittings import Parts
from joinery import door
from skin import zone

def fit(w,b,outer,approach):
    # Plate V has a single passage between casing and return room.
    # Follow the passage line from the oil groups at the clipped end.
    a,c=135.61,136.34
    inner,knee=11.26,11.99
    s=140.02
    half=.43
    w.end(a,knee,outer)
    w.side(inner,c,s-half)
    w.side(inner,s+half,b)
    # The toe of the long lining projects 14 mm beyond the wall.
    # The two fixed jambs stand proud of its ends. Include both
    # without losing the working strip on either side of the door.
    w.nav['obstacles'].append([w.k,approach[1]-.21,b,*w.bounds(outer-.051,outer+.051)])
    w.nav['obstacles'].append([w.k,c,s-half,*w.bounds(inner-.051,inner+.051)])
    for side in (-1,1):
        post=s+side*.4375
        w.nav['obstacles'].append([w.k,post-.033,post+.033,*w.bounds(inner-.008,inner+.122)])
    # Carry the same toe clearance round the open end of the
    # divider and along the casing side of the shared passage.
    w.nav['obstacles'].append([w.k,127.02,135.,*w.bounds(inner-.051,inner+.051)])
    w.nav['obstacles'].append([w.k,w.q.shop49[1],b,*w.bounds(10.459,10.561)])
    low,high=w.z(a),w.z(a)+w.head
    def ring(z):
        return [(w.x(x),t,z) for x,t in [(knee-.037,a),(knee+.037,a),
                                         (inner+.037,c),(inner-.037,c)]]
    lo,hi=ring(low),ring(high)
    for pts in [lo[::-1],hi]+[[lo[j-1],lo[j],hi[j],hi[j-1]] for j in range(4)]:
        w.navface('shell','chalk',pts)
    for j in range(12):
        u=a+(c-a)*j/12
        x=knee-(knee-inner)*j/12
        w.nav['obstacles'].append([w.k,u,u+(c-a)/12,*w.bounds(x-.037-(knee-inner)/12,x+.037)])
    # Pivot aft to keep the inspection turn clear of the open leaf.
    x=w.x(inner)
    d=Parts(w.batches,'LowerLeaf',zone(s),(x,s,w.deck(x,s,w.k)),(0,-1))
    door(d,.825,1.96)
    seat=Parts(w.batches,'BrineSeat196',zone(s),d.origin,(0,-1))
    seat.box('iron',0,.075,-.009,.985,.18,.010,True)
    label='G Deck · Brine return tank room'
    leaves[-1].update(kind='public',level=w.k,label=label,turn=1,secondary=True,brine196=True)
    w.piece(s-half,s+half,inner-.045,inner+.045,2.013,w.head-2.013)
    w.nav['brine196']=dict(label=label,box=[a,b,-outer,x],corner=[-knee,c],
        tankReserve=[136.20,138.84,-13.515,-12.595],gate=[x,s])
    # From the return viewpoint, pass both tanks and turn along the
    # fore end before the chamfer. Keep the aft opening unobstructed.
    w.path([(12.94,139.21),(12.33,139.21),(12.33,135.92),(13.10,135.92)])
    from hall209 import tanks
    tanks(w)
    w.path([approach,(approach[0],s),(12.94,s),(12.94,139.21)])
