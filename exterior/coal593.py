"""A reversible firing-level interpretation, not the upper escape ladder."""
from doors29 import leaves,record
from fittings import Parts
from skin import zone

X,C=10.82,70.7328
W,H=.8382,1.524
S=C-.074
BACK=C+1.70

def recess(nav,part,c,b,left,right):
    # Cavell 4194–4209 locates a bunker here. Use the outer furnace
    # line, keeping clear of the disputed pump and store beside the lane.
    assert abs(C-c)<.00001 and abs(b-C-2.65)<.00001
    d=part('CoalGuide593',X,C)
    def wall(l,r):
        part('BunkerEnd574',(l+r)/2,C).box('chalk',0,0,0,r-l,.07,5.63)
        nav['obstacles'].append(['ER',C-.035,C+.035,l,r])
    wall(left,X-W/2)
    wall(X+W/2,right)
    d.box('chalk',0,0,H,W,.07,5.63-H)
    # Hold the model plate level for this short inspection only. A coal
    # bank closes the sides and rear. No upper flat or cut in G follows.
    nav['areas'].append(['ER',C-1.90,BACK,9.70,11.65])
    nav['obstacles'].append(['ER',BACK-.12,b,left,right])
    for l,r in [(left,X-.67),(X+.67,right)]:
        nav['obstacles'].append(['ER',C+.035,BACK,l,r])
    # Facets of coal inside the retaining screen. Keep the entire
    # face outside the inspection envelope, including the irregular tips.
    def bank(hand):
        faces=[(3,2,1,0),(0,1,4),(1,2,5,4),(2,3,6,5),(3,0,4,6),(4,5,6)]
        for i in range(4):
            for j in range(6):
                u=i*.36-.54
                z=.189+j*.345
                tip=.04+.012*((i+j+hand)%3)
                pts=[]
                for a,v,h in [(-.18,-.043,-.17),(.18,-.043,-.17),
                              (.18,-.043,.17),(-.18,-.043,.17),
                              (-.08,tip,-.09),(.143,.04,.05),(-.13,.052,.12)]:
                    pts.append((hand*(.74-v),hand*(u+a)-.85,z+h) if hand else
                               (u+a,v-1.70,z+h))
                d.add('port',pts,[face[::-1] for face in faces],True)
    for hand in (-1,1):
        d.box('port',hand*.80,-.866,.0,.12,1.662,5.63)
        bank(hand)
        # Separate thin guides from the rising light plate.
        d.box('iron',hand*(W/2+.049),.077,0,.018,.084,3.18)
        d.box('iron',hand*(W/2+.025),.106,0,.038,.010,3.18,True)
        for i in range(6):
            u=hand*(W/2+.049)
            z=.14+i*.56
            d.rod('iron',(u,.115,z),(u,.13,z),.014,True,6)
    d.box('port',0,-1.755,0,1.82,.11,5.63)
    bank(0)
    # Continue to the order receiver above the centre boiler.
    nav['plantWalks'].append([[.05268,69.5628,'ER'],[2.794,69.5628,'ER'],[X,69.5628,'ER'],[X,71.81,'ER']])

def append(q,nav,batches):
    d=Parts(batches,'CoalSlide593',zone(S),(X,S,q.levels['ER']))
    record(d,W,H,'Hold · No. 4 after starboard bunker','public')
    leaves[-1].update(level='ER',gate593='X1870',lift=1.59)
    nav['leaves'].append(leaves[-1])
    d.box('iron',0,0,.004,W+.054,.010,H)
    for side in (-1,1):
        for h in (.075,1.428):
            d.box('port',0,side*.011,h,W-.04,.012,.041,True)
        for x in (-.322,.322):
            d.box('iron',x,side*.011,.116,.036,.012,1.312,True)
        for x in (-.105,.105):
            d.rod('iron',(x,side*.004,.812),(x,side*.024,.812),.010,True,8)
        d.rod('iron',(-.105,side*.024,.812),(.105,side*.024,.812),.010,True,8)
