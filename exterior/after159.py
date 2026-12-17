"""Aft F accommodation trial. Keep the class count and sanitary use unresolved."""
from berths59 import stack,LENGTH,DEPTH
from third104 import edge
from fittings import Parts
from skin import zone

def fit(w):
    # Use only the outer strip. A possible cross passage lies between the
    # groups, so keep the pillow ends away from the projected passage.
    assert w.k=='l'
    x=w.x(7.91)
    ds=-w.hand
    for s,head in [(189.17,-1),(192.85,1)]:
        assert s+LENGTH/2<190.30 or s-LENGTH/2>191.14
        z=w.deck(x,s,w.k)
        def foot(u,v):
            return w.deck(x+ds*v,s+ds*u,w.k)-z
        bed=Parts(w.batches,'AftBerth159',zone(s),(x,s,z),(0,ds))
        stack(bed,foot,ds*head)
        edge(w.batches,(x,s,z),(0,ds),'AftEdge159')
        w.nav.setdefault('after159',[]).append([w.k,x,s,DEPTH,LENGTH,head])
        w.nav['obstacles'].append([w.k,s-LENGTH/2,s+LENGTH/2,x-DEPTH/2,x+DEPTH/2])
