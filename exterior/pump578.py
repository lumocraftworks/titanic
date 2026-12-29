"""Dust-tight auxiliary pump compartments on the firing floor forward of J, H, F and E."""
from collections import namedtuple
from fittings import Parts
from doors29 import leaves
from skin import zone
from joinery import door
from math import cos,sin,tau

A,B=106.4294,108.9744
L,R=-.47,2.004
S,W,H=107.98,.80,2.28
LABEL='Hold · No. 2 auxiliary pump room'

# Plate V. No. 6 is narrower and further forward relative to its division.
# The enclosure is to port of the lane but lies starboard of centre.
Bay=namedtuple('Bay','a b left right door px station')
J=Bay(A,B,L,R,S,.32,108.50)
E=Bay(36.0206,38.5656,.32,2.004,36.84,1.14,38.04)

# Plate V at H crosses the centreline and its door lies closer to the
# division. Keep the second pump's service area clear without duplicating it.
NO3=Bay(88.1414,90.6864,-.55,2.004,89.87,.24,90.19)

# Plate V at F. The port edge steps out towards the division.
NO5=Bay(52.5942,55.9392,-.75,2.004,55.22,.19,55.45)

def walls(nav,part,c,b,half,lane,number):
    A,B,L,R,S,px,t={2:J,3:NO3,5:NO5,6:E}[number]
    assert abs(c+.035-A)<.00001 and abs(b-.07-B)<.00001 and abs(lane-.79-R)<.00001
    def panel(a,t,l,r,z=0,h=H):
        part('PumpRoom578',(l+r)/2,(a+t)/2).box('chalk',0,0,z,r-l,t-a,h)
        if z==0:nav['obstacles'].append(['ER',a,t,l,r])
    # The firing face and the watertight division form both ends. Fit the top below coal.
    if number==5:
        step,fore=55.02,-.51
        panel(A,step,fore-.07,fore)
        panel(step-.07,step,L-.07,fore-.07)
        panel(step,B,L-.07,L)
        panel(A,step,fore,R-.04,H,.09)
        panel(step,B,L,R-.04,H,.09)
    else:
        panel(A,B,L-.07,L)
        panel(A,B,L,R-.04,H,.09)
    panel(c-.035,S-W/2,R-.04,R+.04)
    panel(S+W/2,B,R-.04,R+.04)
    panel(S-W/2,S+W/2,R-.04,R+.04,2.013,H-2.013)
    panel(c-.035,B,R-.04,R+.04,H,5.63-H)
    nav['obstacles'].append(['ER',c+1.14,b,-half,L-.07])
    # Short passage side profile of a paired vertical drive on one bed.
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

    if number==5:
        # Barrett 2111 locates a steam valve in the compartment. Its
        # proportions and connection to this header are a working fit.
        d.pipe('iron',[(0,.11,1.932),(0,.20,1.932),(0,.20,1.35),(0,.20,1.24),(0,0,1.24),(0,0,0)],.033,True,10)
        for z,h,r in [(1.33,.04,.074),(1.37,.14,.084),(1.51,.04,.074)]:
            d.rod('iron',(0,.20,z),(0,.20,z+h),r,True,12)
        for y,l,r in [(.20,.114,.054),(.314,.074,.015),(.388,.031,.029)]:
            d.rod('buff',(0,y,1.44),(0,y+l,1.44),r,True,10)
        rim=[(.119*cos(i*tau/16),.401,1.44+.119*sin(i*tau/16)) for i in range(17)]
        d.pipe('iron',rim,.012,True,6)
        for tip in rim[:16:4]:d.rod('iron',(0,.401,1.44),tip,.009,True,6)

def append(q,nav,batches):
    assert len(nav['lowerRooms'])==371
    chamber(q,nav,batches,J,LABEL,'gate578','X1865')
    chamber(q,nav,batches,E,'Hold · No. 6 auxiliary pump room','gate579','X1866')
    chamber(q,nav,batches,NO3,'Hold · No. 3 auxiliary pump room','gate583','X1868')
    # Allow the valve projecting beyond the nominal 820 mm footprint. A reservation, never a barrier.
    nav['reserve583']=[.14,88.79,.90,.82]
    chamber(q,nav,batches,NO5,'Hold · No. 5 auxiliary pump room','gate586','X1869')
    nav['reserve586']=[.18,53.27,.90,.82]

def chamber(q,nav,batches,bay,label,gate,key):
    A,B,L,R,S=bay[:5]
    nav['lowerRooms'].append(['ER',A,B,L,R,label])
    d=Parts(batches,'LowerLeaf',zone(S),(R,S,q.levels['ER']),(0,1))
    door(d,W-.035,1.96)
    leaves[-1].update(kind='public',level='ER',label=label,turn=1,**{gate:key})
    nav['leaves'].append(leaves[-1])
    # Pass the outward swing on its starboard side, with all leaves open.
    line,=[p for p in nav['plantWalks'] if p[0][2]=='Pipe' and len(p)>10]
    start={J:106.85,E:35.70,NO3:88.65,NO5:53.89}[bay]
    i,=[j for j in range(1,len(line)) if line[j-1][0]==line[j][0]==2.794
        and line[j-1][1]<start and line[j][1]>S]
    line[i:i]=[[2.794,start,'ER'],[3.15,start,'ER'],[3.15,S,'ER'],[2.794,S,'ER']]
    path=[[3.15,S,'ER']]
    if bay is J:path.extend([[1.40,S,'ER'],[1.40,107.29,'ER'],[.36,107.29,'ER']])
    elif bay is NO3:path.extend([[1.42,S,'ER'],[1.42,89.45,'ER'],[.32,89.45,'ER']])
    elif bay is NO5:path.extend([[1.42,S,'ER'],[1.42,54.45,'ER'],[.32,54.45,'ER']])
    else:path.extend([[1.14,S,'ER'],[1.14,37.18,'ER']])
    nav['lowerPaths'].append(path)
