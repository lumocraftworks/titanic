"""G Deck abaft B. Trial paired stacks in six bays, study 478."""
from court131 import berth
from fittings import Parts
from skin import zone


def furnish(w,a,b,l,r,index):
    assert w.k=='g' and w.hand==1 and 0<=index<6
    length,width=1.95,.59
    def floor(x,s):
        return w.deck(x,s,w.k)

    def frame(x,s,dx,ds,head):
        u,v=(width,length) if ds else (length,width)
        assert l+.05 < x-u/2 < x+u/2 < r-.05 and a+.05 < s-v/2 < s+v/2 < b-.05
        part=Parts(w.batches,'ForwardBerth478',zone(s),(x,s,floor(x,s)),(dx,ds))
        berth(w,part,dx,ds,head,length,width,floor,edge='ForwardEdge478')
        w.nav.setdefault('fit478',[]).append([w.k,x,s,u,v])
        w.nav['obstacles'].append([w.k,s-v/2,s+v/2,x-u/2,x+u/2])

    # Place the guards toward the open aisle. In the two outer bays the
    # transverse stack leaves 80 mm to the ends of both long frames.
    outer=index in (0,5)
    if outer:
        frame((l+r)/2,a+.355,-1,0,1 if index==0 else -1)
    s=b-.08-length/2 if outer else (a+b)/2
    if index!=3:frame(l+.347,s,0,1,-1)
    if index!=2:frame(r-.347,s,0,-1,1)
