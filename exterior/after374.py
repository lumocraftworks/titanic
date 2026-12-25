"""Short after cabins on the D comparison plate. No penetration of the ladder casing."""
from math import pi

A,M,B=212.10,213.925,215.75
X=2.48
W=.70
def cells():
    for k,side in [(-1,'port'),(1,'starboard')]:
        for d,bank in [(1,'forward'),(-1,'aft')]:
            yield k,d,'Third-class inner pair · '+side+' '+bank,A if d==1 else B

def install(q,nav,box,batches,deck):
    from fittings import Parts
    from berths59 import stack,wash
    import baths378
    from third104 import edge,hardware
    from peak370 import entrance
    z=q.levels['V']
    H=q.levels['C']-z-.11
    nav.update(routes374=[],starts374=[],fit374=[],rooms374=[])
    for k,d,name,s in cells():
        def span(l,r):return sorted((k*l,k*r))
        def wall(l,r,t):
            nav['obstacles'].append(['V',t-.04,t+.04,*span(l,r)])
            box('shell','chalk',k*(l+r)/2,t,z,r-l,.08,H)
        a,b=sorted((s,M))
        nav['areas'].append(['V',a,b,*span(1.78,4.40)])
        nav['rooms374'].append([name,a,b,*span(1.78,4.40)])
        if d==1:wall(1.78,4.40,M)
        wall(1.78,X-.39,s)
        wall(X+.39,4.40,s)
        box('shell','chalk',k*X,s,z+2.04,.78,.08,H-2.04)
        entrance(batches,nav,k,name,(k*X,s,deck(k*X,s,'V')),374,-k*d)
        def part(kind,u,t,w,h,axis):
            x=k*u
            c=x-k*.15 if kind=='BasinMirror' else x
            nav['fit374'].append([name,kind,c,t,w,h])
            nav['obstacles'].append(['V',t-h/2,t+h/2,c-w/2,c+w/2])
            return Parts(batches,kind+'374','stern',(x,t,deck(x,t,'V')),axis)
        # Across ship. Face the open side towards the cabin entrance.
        t=M-d*.41
        bed=part('Berth',3.08,t,1.95,.64,(d,0))
        stack(bed,lambda u,v:deck(k*3.08+u*d,t-v*d,'V')-bed.origin.z,k*d,baths378.web)
        edge(batches,bed.origin,(d,0),'BerthEdge374')
        basin=part('BasinMirror',4.25,s+d*.54,.48,.65,(0,-k))
        wash(basin)
        hardware(basin,.11)
        baths378.waste(basin)
        # Start opposite the hand basin and approach from an existing route.
        key='PAIR374'+('P' if k<0 else 'S')+('F' if d>0 else 'A')
        nav['starts374'].append([key,name,k*2.93,s+d*.54,k*pi/2,-.34])
        outside=211.75 if d>0 else 216.43
        nav['routes374'].append([[k*u,v,'V'] for u,v in [
            (1.41,outside),(X,outside),(X,s+d*.54),(3.42,s+d*.54)]])
    baths378.install(q,nav,box,batches,deck)
