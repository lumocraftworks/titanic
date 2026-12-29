"""F/G returns between No. 5 and O. Closed deck plates, no through access."""
from fittings import Parts
from frame204 import DIVISIONS

def build(ctx):
    q,nav,_,batches,deck,_=ctx
    a=q.cargo37[4][7]
    b=DIVISIONS[5]
    assert abs(q.hatchStations[4]+12*.3048-a)<.0001 and abs(b-194.0836)<.0001
    # Relative positions within the printed hatch-to-O gap on G.
    from_hatch=((364-326)/(364-223)+(493-447)/(493-318))/2
    division=round(a+from_hatch*(b-a),3)
    nav['returns557']=[a,b,division]
    d=Parts(batches,'Returns557','shell',(0,0,0))
    for k,H,stop in [('l',2.32,193.94),('n',2.21,193.91)]:
        def panel(mat,x,y,u,v,z,h,edges,ends=False):
            # Local y points forward. Consistent clockwise path on the plan.
            row=[(x,v),(y,v),(y,u),(x,u)]
            pts=[(l,-s,deck(l,s,k)+offset) for offset in (z,z+h) for l,s in row]
            faces=[(3,2,1,0),(4,5,6,7)] if ends else []
            for i in edges:
                j=(i+1)%4
                faces.append((i,j,j+4,i+4))
            d.add(mat,pts,faces)
        # Continuous decks and overheads. Share the casing coordinates
        # so its open-ended sides meet both curved surfaces exactly.
        xs=[-2.9,-2.58,-1.88,0,1.45,2.9]
        stations=[a,division,193.27,193.97,b]
        for x,y in zip(xs,xs[1:]):
            for u,v in zip(stations,stations[1:]):
                edges=([0] if v==b else [])+([2] if u==a else [])
                panel('deck',x,y,u,v,-.085,.085,edges,True)
                panel('chalk',x,y,u,v,H,.04,edges,True)
        # The adjoining alley already has an edge at x ±2.90.
        # Complete only the remainder aft of its stop.
        panel('deck',-2.9,2.9,stop,b,-.085,.085,[1,3])
        panel('chalk',-2.9,2.9,stop,b,H,.04,[1,3])
        # Keep the repeated port outline local to the two deck heights.
        # It cannot establish an opening in either deck or the tunnel roof.
        panel('iron',-2.58,-1.88,193.27,193.97,0,H,range(4))
        # Close against the hatch and the forward side of O. The exact
        # thicknesses and short pieces beyond the alley ends are estimates.
        for x,y in zip(xs,xs[1:]):
            l,r=max(x,-2.863),min(y,2.863)
            panel('chalk',l,r,a,a+.06,0,H,[0,2])
            panel('chalk',l,r,b-.037,b,0,H,[0,2])
        for x,y in [(-2.9,-2.863),(2.863,2.9)]:
            outer,inner=(3,1) if x<0 else (1,3)
            panel('chalk',x,y,stop,b,0,H,[0,inner])
            panel('chalk',x,y,stop+.037,b,0,H,[outer])
