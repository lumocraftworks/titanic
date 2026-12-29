"""Dust-tight auxiliary pump compartment on the firing floor forward of J."""
from fittings import Parts
from doors29 import leaves
from skin import zone
from joinery import door
from math import cos,sin,tau

A,B=106.4294,108.9744
L,R=-.47,2.004
S,W,H=107.98,.80,2.28
LABEL='Hold · No. 2 auxiliary pump room'

def walls(nav,part,c,b,half,lane):
    assert abs(c+.035-A)<.00001 and abs(b-.07-B)<.00001 and abs(lane-.79-R)<.00001
    def panel(a,t,l,r,z=0,h=H):
        part('PumpRoom578',(l+r)/2,(a+t)/2).box('chalk',0,0,z,r-l,t-a,h)
        if z==0:nav['obstacles'].append(['ER',a,t,l,r])
    # The forward plate and J itself form both ends. Fit the top below coal.
    panel(A,B,L-.07,L)
    panel(A,B,L,R-.04,H,.09)
    panel(c-.035,S-W/2,R-.04,R+.04)
    panel(S+W/2,B,R-.04,R+.04)
    panel(S-W/2,S+W/2,R-.04,R+.04,2.013,H-2.013)
    panel(c-.035,B,R-.04,R+.04,H,5.63-H)
    nav['obstacles'].append(['ER',c+1.14,b,-half,L-.07])
    # Short passage side profile of a paired vertical drive on one bed.
    px,t=.32,108.50
    d=part('Duplex578',px,t)
    nav['obstacles'].append(['ER',t-.43,t+.40,px-.666,px+.666])
    d.box('iron',0,0,0,1.29,.73,.119,True)
    for x in (-.31,.31):
        for z,h,r in ((.119,.487,.17),(1.267,.494,.219)):
            d.rod('iron',(x,0,z),(x,0,z+h),r,True,16)
            for a in (z,z+h-.04):
                d.rod('port',(x,0,a),(x,0,a+.04),r+.036,True,16)
                for i in range(8):
                    v=x+(r+.012)*cos(i*tau/8)
                    w=(r+.012)*sin(i*tau/8)
                    d.rod('iron',(v,w,a+.04),(v,w,a+.063),.012,True,6)
        for dx in (-.176,0,.176):
            d.rod('iron' if dx else 'buff',(x+dx,0,.606),(x+dx,0,1.267),.026 if dx else .046,True,10)
        d.box('iron',x,.19,.171,.286,.175,.326,True)
        d.box('port',x,.218,1.327,.23,.147,.363,True)
        d.rod('iron',(x,.201,.496),(x,.201,1.327),.022,True,10)
        d.pipe('iron',[(x,-.122,.33),(x,-.31,.33),(x,-.31,1.932),(x,.11,1.932)],.043,True,10)
    d.rod('iron',(-.31,.111,1.932),(.31,.111,1.932),.046,True,10)

def append(q,nav,batches):
    assert len(nav['lowerRooms'])==371
    nav['lowerRooms'].append(['ER',A,B,L,R,LABEL])
    d=Parts(batches,'LowerLeaf',zone(S),(R,S,q.levels['ER']),(0,1))
    door(d,W-.035,1.96)
    leaves[-1].update(kind='public',level='ER',label=LABEL,turn=1,gate578='X1865')
    nav['leaves'].append(leaves[-1])
    # Pass the outward swing on its starboard side, with all leaves open.
    line,=[p for p in nav['plantWalks'] if p[0][2]=='Pipe' and len(p)>10]
    assert line[3][0]==line[4][0]==2.794 and line[3][1]<106<109<line[4][1]
    line[4:4]=[[2.794,106.85,'ER'],[3.15,106.85,'ER'],[3.15,S,'ER'],[2.794,S,'ER']]
    nav['lowerPaths'].append([[3.15,S,'ER'],[1.40,S,'ER'],[1.40,107.29,'ER'],[.36,107.29,'ER']])
