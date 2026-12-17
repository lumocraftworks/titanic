"""Tank room roof, looking forward from the after rail."""
from math import sin,cos,tau
from fittings import Parts

def ventilators(batches,deck):
    def fixture(name,x,s):
        return Parts(batches,name,'amidships',(x,s,deck(x,s,'T')+2.96))
    fan=Parts(batches,'Port.Sirocco','amidships',(-5.32,123.18,deck(-5.32,123.18,'T')+2.96),(-1,0))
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
    # Intake motor terminal box, cable exit and annular casing flange.
    fan.box('port',0,.812,1.0,.21,.226,.11,True)
    fan.pipe('iron',[(0,.915,1.045),(.29,.91,1.045),(.36,.855,.93),(.36,.855,.064)],.018,True,6)
    for i in range(8):
        y=.52+i*.062
        fan.rod('port',(0,y,.79),(0,y+.018,.79),.229,True,14)
    # Taper the upper elbow into a vertical roof penetration.
    rows=[]
    for x,z,angle in [
            (0,1.27,0),(-.66,1.27,0),(-.86,1.24,.31),(-1.85,.82,.31),(-2.18,.54,1.571),(-2.18,-.11,1.571)]:
        rows.append([(x-j*.26*sin(angle),i*.36,z+j*.26*cos(angle)) for i,j in [(1,1),(-1,1),(-1,-1),(1,-1)]])
    fan.sweep('chalk',rows)
    for row in rows[1:-1]:
        fan.pipe('chalk',row+[row[0]],.024,True,6)
    for i,(x,s) in enumerate([(3.32,125.96),(5.10,127.1)]):
        d=fixture('Mushroom.%d'%i,x,s)
        for lo,hi,r,t,m in [(-.08,.08,.38,.38,'chalk'),(.08,.74,.255,.255,'chalk'),
                             (.55,.84,.315,.315,'port'),(.71,.85,.48,.48,'chalk'),
                             (.85,.96,.48,.34,'chalk'),(.96,1,.34,.07,'chalk')]:
            d.sweep(m,[[(R*cos(j*tau/20),R*sin(j*tau/20),z) for j in range(20)] for z,R in [(lo,r),(hi,t)]])
        # Expose the slotted intake between cap and throat.
        for j in range(16):
            X,Y=.321*cos(j*tau/16),.321*sin(j*tau/16)
            d.rod('chalk',(X,Y,.55),(X,Y,.727),.011,True,5)
        for j in range(8):
            X,Y=.34*cos(j*tau/8),.34*sin(j*tau/8)
            d.rod('chalk',(X,Y,.06),(X,Y,.115),.026,True,6)
    vent=fixture('Starboard.Duct',5.35,120.34)
    vent.box('chalk',0,0,-.09,.89,1.08,1.19)
    vent.box('chalk',0,.17,1.09,1,1.53,.14)
    vent.box('port',0,.55,.59,.78,.04,.45)
    for j in range(6):
        vent.box('chalk',0,.6,.6+.078*j,.81,.15,.019,True)

def roof_machinery(q,batches,nav,deck):
    """Local x aft and y to starboard for the powered units."""
    def unit(name,sec,x,s,level,base,inches):
        d=Parts(batches,name,sec,(x,s,deck(x,s,level)+base),(0,1))
        f=inches/35
        h=.83*f
        d.box('chalk',-.36*f,0,-.055,1.65*f,1.13*f,.24*f)
        for a,b,r,m in [(-1.1,-.46,.305,'port'),(-.48,-.39,.51,'chalk'),
                          (-.39,.39,.695,'chalk'),(.39,.46,.515,'chalk')]:
            d.rod(m,(a*f,0,h),(b*f,0,h),r*f,n=24)
        d.box('chalk',-.805*f,0,.14*f,.5*f,.44*f,.57*f)
        for i in range(12):
            y,z=.595*f*cos(i*tau/12),h+.595*f*sin(i*tau/12)
            d.rod('iron',(-.39*f,y,z),(-.43*f,y,z),.024*f,True,6)
            d.rod('iron',(-1.1*f,.24*y/.595,h+.24*(z-h)/.595),
                  (-1.14*f,.24*y/.595,h+.24*(z-h)/.595),.018*f,True,6)
        for i in range(4):
            X=(-.62-i*.116)*f
            d.rod('chalk',(X,0,h),(X-.025*f,0,h),.325*f,True,16)
        # Sealed cable entry from the enclosed motor to its bed.
        detail=Parts(batches,'Detail.Motor.'+name,sec,d.origin,(0,1))
        detail.box('port',-.87*f,-.302*f,h-.052*f,.196*f,.131*f,.19*f,True)
        detail.pipe('iron',[(-.87*f,-.353*f,h),(-1.03*f,-.419*f,h),
                      (-1.146*f,-.416*f,h-.117*f),(-1.146*f,-.416*f,.136*f)],.023*f,True,6)
        for j in [-1,1]:
            for k in [-1,1]:
                u,v=(-.36+.714*j)*f,.492*k*f
                detail.rod('iron',(u,v,.17*f),(u,v,.219*f),.032*f,True,6)
        return d
    def swan(d,entry):
        # Intake opens down. The delivery trunk rises beside the scroll.
        rows=[]
        for a,z,theta in [(.42,.83,0),(.68,.83,0),(.91,.99,.79),(.98,1.25,1.571),
                          (.98,2.65,1.571)]+[(.38+.60*cos(i*tau/24),2.65+.6*sin(i*tau/24),tau/4+i*tau/24) for i in range(1,13)]+[(-.22,2.37,3*tau/4)]:
            rows.append([(a-j*.39*sin(theta),i*.51,z+j*.39*cos(theta))
                        for i,j in [(1,1),(-1,1),(-1,-1),(1,-1)]])
        d.sweep('chalk',rows)
        for row in [rows[3],rows[4],rows[-1]]:
            d.pipe('chalk',row+[row[0]],.032,True,6)
        d.box('port',-.22,0,2.345,.72,.96,.03)
        for i in range(11):
            y=(i-5)*.082
            d.girder('chalk',(-.535,y,2.337),(.095,y,2.337),.029,.026,True)
        for j in [-1,1]:
            d.girder('chalk',(-.22+.181*j,-.475,2.323),(-.22+.181*j,.475,2.323),.031,.024,True)
        d.box('chalk',0,.51,.86,.7,.69,1.42)
        d.box('chalk',0,(entry+.22)/2,1.61,.73,entry-.22,.67)
        d.box('chalk',0,entry-.105,1.57,.81,.09,.78,True)
    fan=unit('Reading.Sirocco','amidships',-4.29,78.22,'R',0,35)
    swan(fan,1.06)
    nav['obstacles'].append(['R',77.08,79.62,-4.99,-3.3])
    # Fourth casing. Plan faces forward to the right. Smaller motors face forward.
    for side in [-1,1]:
        x=side*1.96
        d=unit('Galley.Suction','after',x,139.12,'T',3.01,20)
        d.pipe('chalk',[(.22,0,.475),(.54,0,.475),(.72,0,.40),(.80,0,.29),(.80,0,-.07)],.24,n=16)
        d.box('chalk',0,.25,.45,.39,.48,.75)
        # Quarter bend to a flared, aft-facing cowl.
        d.pipe('chalk',[(0,.25,1.14),(0,.25,1.52),(.055,.25,1.72),(.17,.25,1.85),(.37,.25,1.91)],.265,n=16)
        d.rod('iron',(.37,.25,1.91),(.389,.25,1.91),.236,n=20)
        # Annular mouth and radial bracing on the small aft cowls.
        d.pipe('chalk',[(.385,.25+.253*cos(j*tau/24),1.91+.253*sin(j*tau/24))
                        for j in range(25)],.022,True,6)
        for j in [-1,1]:
            for k in range(-3,4):
                a=k*.049
                b=(.236**2-a*a)**.5
                d.rod('chalk',(.392,.25+.707*(a-b),1.91+j*.707*(a+b)),
                      (.392,.25+.707*(a+b),1.91+j*.707*(a-b)),.006,True,4)
        if q.galleyLights:
            y=-side*.91
            d.box('chalk',.80,y,-.06,.84,1.15,.47)
            d.box('chalk',.80,-side*.25,-.02,.52,.48,.41)
            for dy in [-.265,.265]:
                d.box('glass',.80,y+dy,.41,.65,.445,.028)
    d=unit('Galley.Delivery','after',-.58,138.29,'T',3.01,35)
    # Central rectangular intake, forward of the two disputed lights.
    d.box('chalk',.79,0,-.06,.84,1.01,1.36)
    d.box('chalk',0,.68,.49,.76,.89,1.08)
    d.box('port',0,1.13,.67,.65,.035,.76)
    for i in range(8):
        d.box('chalk',0,1.16,.68+i*.1,.69,.056,.015,True)
    # Paired grates either side of each steam pipe on the first three casings.
    for n,(s,rise) in enumerate(zip(q.funnels,[2.99,3.02,3.02])):
        for end in [-1,1]:
            # The covered stair occupies the space aft of casing 3. The
            # repeated grilles would hang in free space above the opening.
            if n==2 and end==1:continue
            u=s+end*(4.45 if end<0 else 4.66)
            for side in [-1,1]:
                x=side*1.77
                g=Parts(batches,'Fidley.%d'%(n+1),'bridge' if n==0 else 'amidships',
                        (x,u,deck(x,u,'T')+rise))
                g.box('iron',0,0,-.03,2.24,1.04,.127)
                for j in range(23):
                    g.box('port',-1.06+.096*j,0,.093,.036,1.04,.046,True)
                for j in [-1,0,1]:
                    g.box('chalk',j*1.11,0,.089,.043,1.08,.076,True)
