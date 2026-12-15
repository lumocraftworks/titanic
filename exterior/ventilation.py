"""Tank room roof, looking forward from the after rail."""
from math import sin,cos,tau
from fittings import Parts

def ventilators(batches,deck):
    def fixture(name,x,s):
        return Parts(batches,name,'amidships',(x,s,deck(x,s,'T')+2.96))
    fan=fixture('Port.Sirocco',-2.68,123.18)
    fan.box('chalk',0,0,-.08,1.05,1.02,.26)
    # Scroll across the shaft. The discharge bridges the water pipes.
    def scroll(y,r):
        return [(r*cos(i*tau/24),y,.79+r*sin(i*tau/24)) for i in range(24)]
    fan.sweep('chalk',[scroll(y,.61) for y in [-.37,.37]])
    for side in [-1,1]:
        y=.37*side
        fan.rod('chalk',(0,y,.79),(0,y*1.21,.79),.44,n=24)
        fan.rod('port',(0,y*1.21,.79),(0,y*1.24,.79),.381,n=24)
        for sign in [-1,1]:
            for i in range(-5,6):
                a=i*.065
                b=(.381**2-a*a)**.5
                fan.rod('chalk',((a-b)*.707,y*1.25,.79+sign*(a+b)*.707),
                        ((a+b)*.707,y*1.25,.79+sign*(a-b)*.707),.009,True,4)
        for i in range(12):
            x,z=.534*cos(i*tau/12),.79+.534*sin(i*tau/12)
            fan.rod('iron',(x,y,z),(x,y*1.07,z),.023,True,6)
    fan.rod('iron',(0,.47,.79),(0,1.02,.79),.215,n=16)
    fan.box('chalk',0,.8,-.06,.49,.41,.69)
    # Taper the upper elbow into a vertical roof penetration.
    rows=[]
    for x,z,angle in [
            (0,1.27,0),(-.66,1.27,0),(-.86,1.24,.31),(-2.27,.82,.31),(-2.57,.54,1.571),(-2.57,-.11,1.571)]:
        rows.append([(x-j*.26*sin(angle),i*.36,z+j*.26*cos(angle)) for i,j in [(1,1),(-1,1),(-1,-1),(1,-1)]])
    fan.sweep('chalk',rows)
    for row in rows[1:-1]:
        fan.pipe('chalk',row+[row[0]],.024,True,6)
    for i,(x,s) in enumerate([(3.01,125.96),(5.10,127.1)]):
        d=fixture('Mushroom.%d'%i,x,s)
        for lo,hi,r,t,m in [(-.08,.08,.38,.38,'chalk'),(.08,.74,.255,.255,'chalk'),
                             (.55,.84,.315,.315,'port'),(.71,.85,.48,.48,'chalk'),
                             (.85,.96,.48,.34,'chalk'),(.96,1,.34,.07,'chalk')]:
            d.sweep(m,[[(R*cos(j*tau/20),R*sin(j*tau/20),z) for j in range(20)] for z,R in [(lo,r),(hi,t)]])
        for j in range(8):
            X,Y=.34*cos(j*tau/8),.34*sin(j*tau/8)
            d.rod('chalk',(X,Y,.06),(X,Y,.115),.026,True,6)
    vent=fixture('Starboard.Duct',5.35,120.34)
    vent.box('chalk',0,0,-.09,.89,1.08,1.19)
    vent.box('chalk',0,.17,1.09,1,1.53,.14)
    vent.box('port',0,.55,.59,.78,.04,.45)
    for j in range(6):
        vent.box('chalk',0,.6,.6+.078*j,.81,.15,.019,True)
