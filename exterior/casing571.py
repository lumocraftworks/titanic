"""Port casing at O. Solid boundaries throughout, no implied landing."""
from fittings import Parts
from cold208 import WALL, SOFFIT, HIGH

def fit(ctx,z,H,b,k,lane):
    q,nav,_,batches,deck,_=ctx
    assert abs(b-194)<1e-5 and abs(lane-1.80)<1e-5 and abs(H-2.62)<1e-5
    # Continue the 557 steel outline. Terminate each band on the
    # existing horizontal faces, including the step at the raised soffit.
    d=Parts(batches,'Casing571','shell',(0,0,z))
    l,r,a,c=-2.58,-1.88,193.27,193.97
    rise,end=b-.46,b-.081
    def side(x,s,y,t,low,high,mat='iron'):
        p=[(x,-s,low),(y,-t,low),(y,-t,high),(x,-s,high)]
        if high is None:
            p[2]=(y,-t,deck(y,t,'n')-.085-z)
            p[3]=(x,-s,deck(x,s,'n')-.085-z)
        d.add(mat,p,[(3,2,1,0)])
    for x,s,y,t,h in [(l,a,r,a,SOFFIT),(r,c,l,c,HIGH),
                      (r,a,r,rise,SOFFIT),(r,rise,r,c,HIGH),
                      (l,c,l,rise,HIGH),(l,rise,l,a,SOFFIT)]:
        side(x,s,y,t,0,h)
        side(x,s,y,t,h,H)
    # Match the four vertices already used by the G Deck steelwork.
    for x,s,y,t in [(l,a,r,a),(r,a,r,c),(r,c,l,c),(l,c,l,a)]:
        # Close the 80 mm space above the independently modelled
        # watertight roof. Cap both ends at existing horizontal faces.
        side(x,s,y,t,-.08,0)
        side(x,s,y,t,H,None)
        # Keep continuity across the narrow void between G and F.
        p=[(u,-v,deck(u,v,level)+offset-z)
           for level,offset in [('n',2.21+.04),('l',-.085)]
           for u,v in [(x,s),(y,t)]]
        d.add('iron',p,[(2,3,1,0)])
    # Three-sided return to the insulated end wall. A full-thickness
    # pack above this soffit would overlap the channel, so stop here.
    L,R,A=l-WALL,r+WALL,a-WALL
    side(L,A,R,A,0,SOFFIT,'deck')
    for x in [L,R]:
        for u,v,h in [(A,rise,SOFFIT),(rise,end,HIGH)]:
            if x==L:u,v=v,u
            side(x,u,x,v,0,h,'deck')
    nav['obstacles'].append([k,A,b,L,R])
    # Preserve the cold store walk and only cross forward of the bank.
    nav['lowerPaths'].append([[-lane,192.25,k],[-1.32,192.25,k],
                              [-1.32,b-.54,k],[lane,b-.54,k]])
