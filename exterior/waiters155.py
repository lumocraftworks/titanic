"""Reversible E Deck crew berth study. See study 155 for the plan disagreement."""
from berths59 import stack,LENGTH,DEPTH
from third104 import edge
from skin import zone
from fittings import Parts

def fit(w,a,b,l,r,count):
    assert w.k=='E' and w.hand==-1 and count==2 and abs(a-75.08)<.01 and abs(b-86)<.01
    # Station offsets and the direction of the exposed board. Keep the
    # comparison sheet's possible cross wall near 82.47 free of frames.
    arrangements=[((.53,1),(1.93,-1),(3.53,1),(4.93,-1)),
                  ((.66,1),(3.54,1),(4.98,-1))]
    for i,rows in enumerate(arrangements):
        start=a+i*(b-a)/count
        for offset,facing in rows:
            s=start+offset
            assert start+.05<s-DEPTH/2 and s+DEPTH/2<start+(b-a)/count-.05
            assert abs(s-82.47)>.38
            for x in (w.x(r-1.14),w.x(r-3.88)):
                # Local v points into the service aisle. Heads face port.
                dx=-facing
                def level(X,S):
                    return w.deck(X,S,w.k)+w.z(S)-w.q.levels[w.k]
                z=level(x,s)
                def foot(u,v):
                    return level(x+u*dx,s-v*dx)-z
                t=Parts(w.batches,'Waiters155',zone(s),(x,s,z),(dx,0))
                stack(t,foot,-dx)
                edge(w.batches,(x,s,z),(dx,0),'WaitersEdge155')
                w.nav.setdefault('waiters155',[]).append([w.k,x,s,LENGTH,DEPTH,-dx])
                w.nav['obstacles'].append([w.k,s-DEPTH/2,s+DEPTH/2,x-LENGTH/2,x+LENGTH/2])
