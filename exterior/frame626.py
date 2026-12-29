"""No. 2 hold only. Local frame scale from the court ruler and Read 9.

Preserve C as the datum and leave the 6 in schedule allowance in the
short forward bay adjacent to B. The hatch stack has its own registration.
"""
from fittings import Parts

# Frame number, half gap in Orlop view, half gap in tank-top view.
# The latter is above the turn of the bilge at both stations.
WEBS=((107,5.71,4.93),(101,6.56,5.22))


def station(c,i):
    assert 95<=i<=114
    return round(c-.0254*(33*(min(107,i)-95)+30*max(0,i-107)),4)


def grid(c,a,b):
    rows=[station(c,i) for i in range(113,95,-1)]
    assert a<rows[0] and rows[-1]<b
    return rows


def fit(ctx,bounds,sections):
    from frame204 import DIVISIONS
    q,nav,_,batches,_,_=ctx
    h0=q.levels['Cargo']
    _,heights,frames=nav['frames204'][1]
    part=Parts(batches,'Side626','bow',(0,0,0))
    c=DIVISIONS[2]

    def plate(hand,s,rows,edge):
        # Set a 12 mm web against the forward flange. Project the lower
        # edge onto the existing side lining rather than the walking floor.
        rows=list(rows)
        if rows[0][0]<edge:
            j=next(i for i,(x,z) in enumerate(rows) if x>edge)
            x,z=rows[j-1]
            X,Z=rows[j]
            rows=[(edge,z+(Z-z)*(edge-x)/(X-x)),*rows[j:]]
        front,back=s-.020,s-.008
        for pos in (front,back):
            for (x,h),(y,k) in zip(rows,rows[1:]):
                pts=[(edge,h),(x,h),(y,k),(edge,k)]
                if x==edge:pts.pop(1)
                face=list(range(len(pts)))
                if (pos==front)==(hand>0):face.reverse()
                part.add('iron',[(hand*u,-pos,z) for u,z in pts],[tuple(face)])
        # Close the free edge. Keep the web in the persistent shell.
        low,high=rows[0][1],rows[-1][1]
        part.add('iron',[(hand*edge,-p,z) for p,z in
                         [(front,low),(back,low),(back,high),(front,high)]],
                 [(0,1,2,3) if hand>0 else (3,2,1,0)])
        # The return flat is a fitted profile. Start above the taper.
        tail=low if rows[0][0]>edge else low+.18
        part.box('iron',hand*(edge-.006),-(s-.014),tail,.012,.090,high-tail,True)
        return low

    for i,top,lower in WEBS:
        s=station(c,i)
        assert s in frames
        for h in (-1,1):
            plate(h,s,bounds[s],top)
            low=plate(h,s,zip(sections[s],(h0+z for z in heights)),lower)
            assert low>h0 and lower>max(max(abs(l),abs(r)) for k,a,b,l,r in nav['areas']
                                        if k=='Cargo' and a<=s<=b)+.24
            nav['obstacles'].append(['Motor',s-.060,s+.034,*sorted((h*(top-.012),h*11))])

    paths=[]
    for hand in (-1,1):
        def trace(k,line):paths.append([[hand*x,s,k] for x,s in line])
        # Return to the 601 circuit and to each side of the 564 inspection.
        trace('Motor',[(4.1,-6.6),(4.1,-4.3),(5.12,-4.3),(5.12,-2.55),
                       (5.41,-2.55),(5.41,.9),(6.04,.9),(6.04,2.69),
                       (6.04,5.95),(4.1,5.95)])
        trace('Cargo',[(1.63,-1.145),(2.52,-1.145),(2.52,.9),(3.29,.9),
                       (3.29,2.69),(3.29,4.2),(3.92,4.2),(3.92,6.01),(1.63,6.01)])
        trace('Cargo',[(1.63,2.69),(2.728,2.69),(3.29,2.69)])
    nav['frame626']=dict(paths=paths)
