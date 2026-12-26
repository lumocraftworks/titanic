"""G Deck, paired stacks in the returns beside No. 2 hatch. Study 482."""
from court131 import berth
from fittings import Parts
from skin import zone


def furnish(w,name):
    assert w.k=='g' and name in ('A','B','C','D')
    j=w.hand
    def floor(x,s):
        return w.deck(x,s,w.k)

    def stack(u,s,dx,ds,head):
        # Guard on the open face, pillow end relative to the longitudinal axis.
        x=w.x(u)
        part=Parts(w.batches,'HatchBerth482',zone(s),(x,s,floor(x,s)),(dx,ds))
        berth(w,part,dx,ds,head,1.95,.59,floor,edge='HatchEdge482')
        W,D=(.59,1.95) if ds else (1.95,.59)
        w.nav.setdefault('fit482',[]).append([w.k,x,s,W,D])
        w.nav['obstacles'].append([w.k,s-D/2,s+D/2,x-W/2,x+W/2])

    if name=='D':
        for end in (1,-1):
            stack(4.22,5.19-end*1.023,-end,0,end*j)
        return

    u,v,s,direction={
        'A':(3.517,4.773,2.75,1),
        'B':(6.337,7.68 if j<0 else 7.703,1.05 if j<0 else 1.64,1 if j<0 else -1),
        'C':(6.647,8.253,4.865,1)
    }[name]
    stack(u,s,0,j,j*direction)
    stack(v,s,0,-j,-j*direction)
    if name=='C':
        stack(7.45,6.205,1,0,-j)
    if name=='B' and j>0:
        stack(7.02,.285,-1,0,j)
