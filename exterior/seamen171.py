"""Port seamen's quarters beside No. 2. Capacity trial, studies 171 and 460."""
from berths59 import stack,LENGTH,DEPTH
from third104 import edge
from skin import zone
from fittings import Parts

# Shared with the existing E landing in lower_bank.
APPROACH=(-5.58,-4.20)

def fit(w):
    assert w.k=='E' and w.hand==-1
    a,b=APPROACH
    # The existing stair floor starts at x3.29. Join its navigation inset
    # without placing a second slab in the stairwell.
    w.slab(a,b,-3.29,3.80)
    w.area(a,b,-3.55,-3.29)
    w.end(a,-3.29,3.80)
    w.side(3.80,a,b)
    w.slab(b,-.78,0,8.40)
    w.slab(-.78,.115,0,8.68)
    w.slab(.115,5.27,3.42,8.68)
    w.end(b,-3.29,2.50)
    w.end(b,3.36,8.40)
    w.side(8.40,b,-.78)
    w.side(8.68,-.78,5.27)
    w.end(-.78,8.40,8.68)
    w.side(0,b,.115)
    w.end(.115,0,3.42)
    w.end(5.27,3.42,8.68)
    # Wing coordinates are port-positive. Approach from starboard.
    label=w.room(b,-.78,0,8.40,'Seamen’s quarters',
                 [(-4.43,9.55),(-4.20,9.55),(-4.20,-5.19),(2.93,-5.19),(2.93,-3.0),
                  (2.93,-3.185),(5.90,-3.185),(5.90,2.245)])
    w.opening(b,2.93,False,1,label)
    def level(x,s):
        return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
    def pair(x,s,facing):
        dx=-facing
        z=level(x,s)
        def foot(u,v):
            return level(x+u*dx,s-v*dx)-z
        t=Parts(w.batches,'Seamen171',zone(s),(x,s,z),(dx,0))
        stack(t,foot,-dx)
        edge(w.batches,(x,s,z),(dx,0),'SeamenEdge171')
        w.nav.setdefault('seamen171',[]).append([w.k,x,s,LENGTH,DEPTH,facing])
        w.nav['obstacles'].append([w.k,s-DEPTH/2,s+DEPTH/2,x-LENGTH/2,x+LENGTH/2])
    # Retain the original six trial stacks and their pillow direction.
    for x in (-7.59,-4.46):
        for aisle in (.29,2.245,4.20):
            for facing in (-1,1):
                pair(x,aisle-facing*.645,facing)
    for x in (-7.30,-4.46,-1.25):
        pair(x,-3.81,1)
        pair(x,-2.56,-1)
        pair(x,-1.90,1)
    pair(-1.25,-.65,-1)
