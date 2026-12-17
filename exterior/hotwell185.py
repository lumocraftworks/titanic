"""Fitted hotwell water connections. Keep both branches on the outboard face."""
from math import sin,cos,tau
from fittings import Parts

def connections(base,hand):
    d=Parts(base.batches,'Branch185',base.section,base.origin)
    # Outboard valve body between the paired manifolds. Keep the suction
    # above the bed plate and the delivery below the top water flange.
    x=hand*.319
    d.box('iron',hand*.263,0,.235,.173,.188,.517,True)
    for h in [.295,.69]:
        d.rod('iron',(hand*.165,0,h),(x,0,h),.067,True,16)
        d.rod('iron',(x,-.112,h),(x,.112,h),.063,True,16)
        for a,b,r in [(.319,.353,.086),(.353,.369,.06)]:
            d.rod('port',(hand*a,0,h),(hand*b,0,h),r,True,16)
        for j in range(6):
            t=j*tau/6
            v,H=.073*cos(t),h+.073*sin(t)
            d.rod('buff',(hand*.353,v,H),(hand*.372,v,H),.009,True,6)
    # Hold-down lugs at the four corners of the cast base.
    for i in [-1,1]:
        for j in [-1,1]:
            u,v=i*.302,j*.302
            d.girder('iron',(i*.174,j*.174,.169),(u,v,.15),.086,.041,True)
            for a,b,r,n,m in [(.13,.178,.063,12,'iron'),(.178,.188,.041,12,'port'),
                              (.188,.222,.032,6,'buff'),(.222,.234,.017,10,'iron')]:
                d.rod(m,(u,v,a),(u,v,b),r,True,n)
