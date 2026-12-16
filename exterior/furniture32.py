"""Comparative crew furniture and static apparatus. Read docs/sprint32.md."""
from math import cos,sin,pi
from fittings import Parts
from fit28 import loose

def furnish(nav,batches,deck):
    items=nav['quarterFit']=[]
    rooms={i:(name,a,b,l,r) for i,name,k,a,b,l,r in nav['quarters']}
    common=[]
    def put(i,style,x,s,length,depth,face=1):
        # 1 fore, -1 aft, 2 starboard, -2 port
        w,h=(length,depth) if abs(face)==1 else (depth,length)
        name,a,b,l,r=rooms[i]
        assert l<x-w/2 and x+w/2<r and a<s-h/2 and s+h/2<b,(name,style,x,s)
        for j,k,X,S,W,H in items:
            if i==j:assert abs(x-X)>=(w+W)/2-.001 or abs(s-S)>=(h+H)/2-.001,(name,k,style)
        items.append([i,style,x,s,w,h])
        nav['obstacles'].append(['T',s-h/2,s+h/2,x-w/2,x+w/2])
        sign=1 if face>0 else -1
        if style in ('Bed','Desk','Seat','Basin','WC','Bath','Shelf','Sofa'):
            common.append([name,style,x,s,w,h,sign,abs(face)==1])
        t=Parts(batches,'OfficersFit.'+style,'bridge',(x,s,deck(x,s,'T')),
                     (sign,0) if abs(face)==1 else (0,sign))

        if style=='Desk' and i!=31:
            # Thin geometry only. A folio, parallel rulers, dividers and inkwell.
            t.box('deck',0,0,.829,length*.68,depth*.87,.012,True)
            t.box('chalk',0,0,.841,length*.63,depth*.82,.009,True)
            for y in [-.07,-.018]:t.box('deck',-.05,y,.85,length*.36,.025,.009,True)
            for u in [-.1,.05]:t.rod('buff',(u,-.07,.86),(u+.024,-.018,.86),.008,True)
            for j in [-1,1]:t.rod('buff',(.07,.102,.857),(.21,.10+j*.047,.857),.006,True)
            u=length*.411
            for z,h,r,m in [(.829,.016,.055,'buff'),(.845,.067,.038,'iron'),(.912,.01,.041,'buff')]:
                t.rod(m,(u,-.08,z),(u,-.08,z+h),r,True,16)
        if style=='Shelf':
            for j in range(min(7,int((length-.13)/.057))):
                u=.083-length/2+j*.057
                h=.215+(j%3)*.022
                t.box('deck' if j%2 else 'iron',u,0,.525,.051,.203,h,True)
                for z in [.56,.49+h]:t.box('buff',u,.102,z,.051,.006,.01,True)
            for y in [-1,1]:t.box('deck',0,y*(depth/2-.015),.883,length,.027,.036,True)
        return t

    # Heads of the transverse berths towards the shell. The chief needs
    # the opposite arrangement to preserve the forward inspection route.
    for i in [14,18,88,23,89,90,27]:
        name,a,b,l,r=rooms[i]
        j=1 if i==27 else -1
        end=a+.47 if i==14 else b-.46
        if i==14:
            put(i,'Bed',-6.41,29.11,1.97,.71,2)
            put(i,'Desk',-5.25,28.36,.91,.44,-1)
            put(i,'Seat',-5.36,28.89,.46,.45,1)
            put(i,'Shelf',-4.38,28.47,.67,.35,2)
            heater(put(i,'Heater',-5.16,30.14,.62,.19))
        else:
            put(i,'Bed',j*5.75,end,1.97,.71,j)
            put(i,'Desk',j*6.26,a+.31,.94,.45,-1)
            put(i,'Seat',j*6.26,a+.79,.46,.45,1)
            put(i,'Shelf',j*4.39,b-.34,.44,.41,1)
            heater(put(i,'Heater',j*5.41,a+.17,.57,.18,-1))
    # Captain, navigation table, seating and sanitary fittings.
    put(22,'Sofa',6.39,32.56,2.13,.75,-2)
    put(22,'Desk',6.48,30.31,1.52,.64,-2)
    put(22,'Seat',5.77,30.31,.5,.47,2)
    put(22,'Shelf',3.32,32.02,1.35,.36,2)
    put(22,'Seat',4.92,32.15,.51,.48,-2)
    put(22,'Shelf',4.98,33.66,1.29,.38)
    table(put(22,'Tea table',5.53,32.34,.67,.67))
    heater(put(22,'Heater',3.29,29.72,.75,.21,2))
    put(82,'Bed',6.37,35.19,1.97,.82,-2)
    put(82,'Shelf',5.55,34.23,.67,.36,-1)
    put(82,'Shelf',4.34,35.81,.74,.35,2)
    put(83,'Bath',6.38,37.57,1.72,.74,2)
    put(83,'WC',5.53,38.29,.51,.72)
    put(83,'Basin',4.62,38.45,.7,.47)
    put(17,'Desk',5.95,28.69,1.42,.59)
    put(17,'Seat',5.81,28.08,.46,.45,-1)
    put(17,'Shelf',5.15,27.31,1.05,.33,-1)
    charts(put(17,'Dividers',6.76,28.72,.18,.5))
    put(20,'Sofa',6.42,43.77,1.93,.7,-2)
    put(20,'Seat',4.77,44.69,.5,.5,1)
    put(20,'Seat',5.45,42.81,.5,.5,-1)
    table(put(20,'Tea table',5.49,43.93,.82,.82))
    put(84,'Shelf',5.77,46.51,1.83,.43)
    put(84,'Basin',6.48,45.7,.69,.48,-2)
    put(85,'Shelf',5.99,47.67,1.45,.43)
    put(28,'Bath',-5.8,46.35,1.72,.73)
    put(28,'Basin',-6.38,45.43,.68,.45,-1)
    put(91,'WC',-6.37,47.41,.53,.74,2)
    put(92,'WC',-2.45,43.18,.54,.73,-1)
    put(92,'Basin',-1.35,43.02,.75,.47,-1)
    put(92,'Basin',-2.57,44.24,.73,.48,2)
    put(93,'Bath',.46,43.66,1.72,.71,2)
    bunks(put(94,'Bunks',2.56,43.84,2,.72,-2))
    put(94,'Shelf',1.57,42.98,.97,.4,-1)
    bunks(put(33,'Bunks',2.025,46.41,1.92,.66,-1),1.9)
    put(33,'Shelf',2.63,47.68,.56,.38)
    # Operating table faces aft. Reserve a through strip between the two
    # compartment doors.
    put(31,'Desk',0,47.75,1.75,.39)
    put(31,'Seat',.633,46.37,.46,.45,-1)
    radio(Parts(batches,'OfficersFit.Receiver','bridge',(0,47.75,deck(0,47.75,'T'))))
    generator(put(30,'Motor',-2,46.44,1.73,.65,-1))
    switchboard(put(30,'Panel',-2.75,47.35,.93,.33,2))
    loose(nav,batches,deck,common,'T')

def table(t):
    for z,r,h in [(0,.24,.06),(.06,.06,.54),(.58,.165,.06),(.64,.327,.045),(.685,.31,.014)]:
        t.rod('deck',(0,0,z),(0,0,z+h),r,True,24)
    for x in [-.14,.14]:
        t.rod('chalk',(x,0,.699),(x,0,.713),.089,True,20)
        t.rod('chalk',(x,0,.713),(x,0,.778),.043,True,16)
        t.pipe('chalk',[(x+.04,0,.76),(x+.071,0,.758),(x+.071,0,.737),(x+.04,0,.733)],.006,True)

def heater(t):
    for i in range(-3,4):
        t.box('iron',i*.069,0,.075,.046,.146,.48,True)
    for z in [.13,.49]:t.rod('iron',(-.265,0,z),(.265,0,z),.034,True)
    t.rod('buff',(.26,0,.49),(.26,0,.583),.017,True)

def bunks(t,length=1.97):
    for j in [-1,1]:
        for k in [-1,1]:
            x,y=j*(length/2-.03),.278*k
            t.rod('iron',(x,y,.01),(x,y,1.78),.022,True)
            t.rod('buff',(x,y,1.78),(x,y,1.816),.029,True)
        for z in [.38,1.31]:
            t.box('deck',0,0,z,length,.64,.067,True)
            t.box('chalk',0,0,z+.067,length-.08,.604,.122,True)
            t.box('chalk',length/2-.26,0,z+.189,.33,.493,.083,True)
            t.rod('iron',(-length/2,.28*j,z+.31),(length/2,.28*j,z+.31),.015,True)
    for i in range(4):t.rod('deck',(-.74,.31,.27+i*.29),(-.38,.31,.27+i*.29),.021,True)
    for x in [-.74,-.38]:t.rod('iron',(x,.31,.1),(x,.31,1.65),.016,True)

def charts(t):
    for i in [-1,0,1]:
        t.rod('deck',(0,-i*.1,0),(0,-i*.1,.81),.05,True)
        t.rod('chalk',(0,-i*.1,.8),(0,-i*.1,1.02+.07*i),.04,True)

def radio(t):
    # Two detector wheels, tuner dials, key and paired receivers.
    t.box('deck',0,-.007,1.19,1.82,.314,.05,True)
    for j in [-1,1]:
        t.box('deck',.81*j,-.125,.83,.06,.055,1.12,True)
        t.box('deck',.81*j,-.035,1.08,.06,.20,.11,True)
    t.box('deck',-.38,0,1.24,.83,.26,.37,True)
    for x in [-.58,-.18]:
        t.rod('buff',(x,.13,1.43),(x,.151,1.43),.137,True,32)
        t.rod('iron',(x,.151,1.43),(x,.16,1.43),.112,True,32)
        t.rod('buff',(x,.16,1.43),(x,.19,1.43),.024,True)
        for i in range(6):
            a=i*pi/3
            t.rod('buff',(x,.162,1.43),(x+.114*cos(a),.162,1.43+.114*sin(a)),.006,True)
    for z in [1.292,1.568]:t.rod('iron',(-.58,.144,z),(-.18,.144,z),.006,True)
    t.box('deck',.44,0,.83,.61,.311,.321,True)
    for x in [.26,.44,.62]:
        for y,r in [(.16,.071),(.173,.058),(.186,.026)]:
            t.rod('buff' if r!=.058 else 'chalk',(x,y,1.03),(x,y+.014,1.03),r,True,24)
        t.rod('iron',(x,.19,1.03),(x+.027,.19,1.063),.005,True)
    t.box('iron',-.3,.04,.832,.224,.116,.026,True)
    t.box('buff',-.31,.061,.886,.204,.022,.021,True)
    t.box('buff',-.33,.061,.856,.04,.041,.039,True)
    t.rod('iron',(-.22,.061,.887),(-.22,.061,.927),.029,True)
    t.box('chalk',-.61,.04,.835,.24,.217,.012,True)
    for j in [-1,1]:
        t.rod('iron',(.46+.088*j,.1,1.38),(.46+.139*j,.1,1.38),.073,True,20)
        t.pipe('iron',[(.46+.134*j,.1,1.38),(.46+.134*j,.1,1.55),(.46+.088*j,.1,1.64),(.46,.1,1.67)],.014,True)
    t.rod('buff',(.46,-.061,1.24),(.46,-.061,1.65),.013,True)
    t.rod('buff',(.46,-.061,1.65),(.46,.119,1.65),.013,True)
    t.pipe('port',[(.59,.1,1.38),(.62,.17,1.3),(.72,.19,1.18),(.72,.19,.926),(.67,.16,.926)],.006,True)
    for x in [-.66,.66]:
        t.pipe('port',[(x,0,1.16),(x,-.144,1.23),(x,-.144,2.12),(0,-.144,2.12)],.009,True)
        for z in [1.72,1.96,2.12]:t.box('chalk',x,-.166,z,.044,.06,.035,True)

def generator(t):
    t.box('deck',0,0,0,1.7,.61,.14,True)
    t.rod('iron',(-.75,0,.46),(.75,0,.46),.05,True)
    for x in [-.44,.44]:
        t.box('iron',x,0,.14,.52,.43,.18,True)
        t.rod('iron',(x-.29,0,.46),(x+.29,0,.46),.267,True,36)
        for i in [-1,1]:
            u=x+.239*i
            t.rod('buff',(u-.023,0,.46),(u+.023,0,.46),.285,True,36)
        for j in range(12):
            y=.264*cos(j*pi/6)
            z=.46+.264*sin(j*pi/6)
            t.rod('iron',(x-.21,y,z),(x+.21,y,z),.014,True)
        t.pipe('port',[(x,0,.697),(x,-.27,.81),(x,-.27,1.67),(0,-.27,1.67)],.014,True)
    t.box('deck',0,-.25,1.42,.62,.125,.4,True)
    for i in range(-2,3):
        t.rod('buff',(.11*i,-.19,1.61),(.11*i,-.12,1.61),.026,True)
        t.rod('iron',(.11*i,-.19,1.48),(.11*i,-.14,1.48),.02,True)
        t.rod('buff',(.11*i,-.14,1.48),(.11*i,-.12,1.61),.01,True)
    for x in [-.2,.2]:t.box('iron',x,-.338,1.58,.052,.073,.061,True)

def switchboard(t):
    t.box('deck',0,-.064,.08,.86,.16,1.96,True)
    for z in [.38,.9,1.44]:
        t.box('iron',0,.03,z,.77,.04,.44,True)
        for j in [-1,1]:
            x=.18*j
            t.rod('buff',(x,.05,z+.29),(x,.07,z+.29),.113,True,24)
            t.rod('chalk',(x,.07,z+.29),(x,.083,z+.29),.091,True,24)
            t.rod('iron',(x,.087,z+.27),(x+.035,.087,z+.34),.006,True)
            t.rod('buff',(x,.05,z+.09),(x,.131,z+.09),.032,True)
