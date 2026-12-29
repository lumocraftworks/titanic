"""D's enclosed No. 6 trunk over the provisional E cargo boards.
The narrow returns below the existing walls are an estimated lining.
"""
from fittings import Parts

def install(t,deck,z,u,v,r,base):
    d=Parts(t.batches,'Trunk608',t.section,(0,0,z))
    # Stop inside the existing 368 cabin wall and before the 96 mm
    # partition at the stair. Preserve the independently fitted C rim.
    a,b=u+.012,v-.048-.010
    def head(x,s):return base(s)+2.42
    def top(x,s):return deck(x,s,'C')-z
    edge=2.90
    def panel(points):
        d.add('chalk',[(x,-s,fn(x,s)) for x,s,fn in points],[(0,1,2,3)])
    for x in (-r,r):
        y=edge if x>0 else -edge
        panel([(x,u,head),(x,v,head),(y,v,head),(y,u,head)][::-1 if x>0 else 1])
        panel([(x,a,head),(x,b,head),(x,b,top),(x,a,top)][::1 if x>0 else -1])
    for s,l,h in [(a,u,a),(b,b,v)]:
        panel([(-r,l,head),(r,l,head),(r,h,head),(-r,h,head)])
        panel([(-r,s,head),(r,s,head),(r,s,top),(-r,s,top)][::1 if s==a else -1])
