"""Partial fit for the port seamen's space. See study 171 for count limits."""
from berths59 import stack,LENGTH,DEPTH
from third104 import edge
from skin import zone
from fittings import Parts

def fit(w):
    assert w.k=='E' and w.hand==-1
    def level(x,s):
        return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
    # Pair the exposed boards across three clear aisles. A row at the bow
    # falls forward of the forecastle datum and belongs to the bow export.
    x=w.x(7.59)
    for aisle in (.29,2.245,4.20):
        for facing in (-1,1):
            s=aisle-facing*.645
            assert -.78+.051<s-DEPTH/2 and s+DEPTH/2<5.27-.051
            dx=-facing
            z=level(x,s)
            def foot(u,v):
                return level(x+u*dx,s-v*dx)-z
            t=Parts(w.batches,'Seamen171',zone(s),(x,s,z),(dx,0))
            stack(t,foot,-dx)
            edge(w.batches,(x,s,z),(dx,0),'SeamenEdge171')
            w.nav.setdefault('seamen171',[]).append([w.k,x,s,LENGTH,DEPTH,facing])
            w.nav['obstacles'].append([w.k,s-DEPTH/2,s+DEPTH/2,x-LENGTH/2,x+LENGTH/2])
