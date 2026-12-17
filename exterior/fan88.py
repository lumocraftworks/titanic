"""Service faces for four F-deck fans. See sprint88 for fitted dimensions."""
from math import cos,sin,tau
from fittings import Parts


def service(ctx,x,t):
    _,nav,_,batches,deck,_=ctx
    d=Parts(batches,'FanFace88','amidships',(x,t,deck(x,t,'m')))
    def axial(mat,r,a,b):
        d.rod(mat,(0,-a,.97),(0,-b,.97),r,True,24)
    # Concentric guard with a shaft end supported from the rim.
    for r in [.291,.531,.606]:
        d.pipe('iron',[(r*cos(i*tau/36),-.621,.97+r*sin(i*tau/36))
                       for i in range(37)],.019,True)
    for i in range(12):
        c,s=cos(i*tau/12),sin(i*tau/12)
        d.rod('port',(.116*c,-.62,.97+.116*s),(.602*c,-.62,.97+.602*s),.012,True)
        d.rod('iron',(.604*c,-.505,.97+.604*s),(.604*c,-.643,.97+.604*s),.022,True,6)
    axial('port',.149,.585,.651)
    axial('iron',.115,.651,.719)
    axial('buff',.072,.719,.751)
    axial('port',.039,.751,.769)
    # Offset the feed so the greaser can reach it alongside the rising duct.
    d.pipe('buff',[(0,-.681,1.072),(0,-.681,1.194),(.042,-.681,1.24),
                   (.497,-.681,1.24),(.551,-.681,1.294),(.551,-.681,1.365)],.012,True)
    d.box('port',.551,-.601,1.323,.098,.224,.036,True)
    for h,H,r,m in [(1.355,1.379,.053,'iron'),(1.379,1.465,.045,'buff'),
                    (1.465,1.481,.055,'iron'),(1.481,1.502,.019,'buff')]:
        d.rod(m,(.551,-.681,h),(.551,-.681,H),r,True,12)
    # Bed bolts at exposed corners. The shaft guard projects beyond the base.
    for hand in [-1,1]:
        for side in [-1,1]:
            d.rod('iron',(hand*.678,side*.552,.2),(hand*.678,side*.552,.249),.035,True,6)
    nav['obstacles'].append(['m',t+.67,t+.77,x-.157,x+.157])
    nav['obstacles'].append(['m',t+.67,t+.741,x+.493,x+.61])
    nav['plantWalks'].append([[x+.551,77.66,'m'],[x+.551,76.99,'m'],[x+.551,77.66,'m']])
