"""Central G Deck third-class trial, two tiers per 2B mark. See study 474."""
from court131 import berth
from fittings import Parts
from skin import zone


def furnish(w,a,b,l,r,sign,index):
    assert w.k=='g' and w.hand==1 and sign in (-1,1) and 0<=index<4
    length,width=1.95,.59
    s=(a+b)/2
    def floor(x,t):
        return w.deck(x,t,w.k)

    # The middle two rooms have a single stack on the wall away from
    # the paired doorways. Keep the guard on the open side of each bunk.
    # Set the single stacks 8 mm closer to the side to clear the latch trim.
    inset=.347 if index in (1,2) else .355
    for axis,x in [(1,l+inset),(-1,r-inset)]:
        if (index,axis) in ((1,-1),(2,1)):continue
        u,v=x-width/2,x+width/2
        start,end=s-length/2,s+length/2
        assert l+.05<u<v<r-.05 and a+.05<start<end<b-.05
        part=Parts(w.batches,'CentralBerth474',zone(s),(x,s,floor(x,s)),(0,axis))
        berth(w,part,0,axis,axis*sign,length,width,floor,edge='CentralEdge474')
        w.nav.setdefault('fit474',[]).append([w.k,x,s,width,length])
        w.nav['obstacles'].append([w.k,start,end,u,v])
