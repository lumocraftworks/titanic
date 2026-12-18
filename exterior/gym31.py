"""Starboard Boat Deck gymnasium. Station and equipment assumptions in study 31."""
from math import sin,cos,pi,tau
from fittings import Parts
from skin import zone

def schedule(q):
    def station(column):return q.expansion[0]+(909-column)*.9144/23.57
    return dict(start=66.22,service=station(466),entry=station(419),
                lights=[station(i) for i in [384,337,290,243,196,149]],aft=6.79)

def walls(q,nav,solid,box):
    g=nav['gym']=schedule(q)
    z=q.levels['T']
    # The Grand and service room share this return to the No. 2 casing.
    # Set out the two hall faces from the same corner. Send their
    # coordinates to the viewer for radial clearance at this turn.
    g['corner']=[3.3,62-.045]
    solid('T',62,65.8,g['corner'][0],3.39,2.88)
    for s in [62,g['start']]:solid('T',s-.045,s+.045,g['corner'][0],8.46,2.88)
    # Cut the rectangular opening up to the crown. The two corner
    # spandrels use the very same arc as the window in outfit18.
    def run(a,b,items,side):
        def segment(lo,hi,h=2.88,dz=0):
            u,v,l,r=(lo,hi,8.37,8.46) if side else (80.31,80.4,lo,hi)
            if dz:box('shell','chalk',(l+r)/2,(u+v)/2,z+dz,r-l,v-u,h)
            else:solid('T',u,v,l,r,h)
        edge=a
        for t,w,door in items:
            segment(edge,t-w/2)
            if not door:segment(t-w/2,t+w/2,.66)
            top=2.13 if door else 2.2856
            segment(t-w/2,t+w/2,2.88-top,top)
            edge=t+w/2
        segment(edge,b)
    run(62,80.31,[(g['service'],.83,True),(g['entry'],.831,True)]+[(s,.762,False) for s in g['lights']],True)
    run(3.3,8.46,[(g['aft'],.762,False)],False)
    box('shell','deck',5.88,71.2,z+2.88,5.16,18.4,.1)

def lining(t):
    r=.381
    for j in [-1,1]:
        t.box('deck',j*r,-.094,0,.061,.044,1.245,True)
        for i in range(6):
            def arc(a):return j*r*cos(a),1.2446+r*sin(a)
            x,z=arc(i*pi/12)
            u,h=arc((i+1)*pi/12)
            t.girder('deck',(x,-.094,z),(u,-.094,h),.056,.044,True)
            # Extruded wedges between the arched jamb and the header.
            profile=[(x,z),(x,1.6256),(u,1.6256)]
            if i<5:profile.append((u,h))
            t.sweep('chalk',[[(v,y,b) for v,b in profile] for y in [-.09,0]])
    t.box('deck',0,-.107,-.038,.89,.195,.056,True)

def fit(nav,batches,deck):
    fixtures=nav['gym']['fixtures']=[]
    def part(name,x,s,w,h,cross=False):
        if cross:w,h=h,w
        fixtures.append([name,x,s,w,h])
        nav['obstacles'].append(['T',s-h/2,s+h/2,x-w/2,x+w/2])
        # local +u runs aft, +v to starboard
        return Parts(batches,'Exercise.'+name,zone(s),(x,s,deck(x,s,'T')),(1,0) if cross else (0,1))
    def bench(x,s,length,cross=False):
        t=part('Bench',x,s,.52,length,cross)
        for j in [-1,1]:
            for k in [-1,1]:t.box('deck',j*(length/2-.12),k*.184,0,.062,.064,.407,True)
            t.box('deck',j*(length/2-.12),0,.352,.069,.49,.055,True)
        for j in range(-2,3):t.box('deck',0,j*.1,.407,length,.086,.042,True)
    bench(7.91,76.82,2.34)
    bench(5.76,62.55,2.47,True)
    t=part('Shelves',3.76,64.24,.57,2.84)
    for j in [-1,0,1]:t.box('deck',1.37*j,0,0,.052,.56,2.04,True)
    for j in range(5):t.box('deck',0,0,.12+j*.48,2.81,.56,.046,True)
    for x in [4.39,5.52]:cycle(part('Cycle',x,78.89,.86,1.85))
    dial(part('Distance',4.955,80.08,1.38,.28))
    rower(part('Rower',7.26,72.04,1.65,2.98))
    for s,high in [(69.1,False),(71.94,True)]:
        rider(part('Camel' if high else 'Horse',4.48,s,1.31,2.08),high)
    t=part('Pulley',3.86,75.42,.79,2.01)
    for k in [-1,1]:
        u=k*.53
        for j in [-1,1]:
            t.rod('iron',(u+.16*j,-.17,.09),(u+.16*j,-.17,2.17),.017,True)
        for z in [.07,2.19]:t.box('deck',u,-.17,z,.62,.33,.068,True)
        for i in range(7):t.box('iron',u,-.17,.16+i*.049,.39,.16,.042,True)
        t.rod('buff',(u-.043,-.045,2.05),(u+.043,-.045,2.05),.12,True,24)
        t.pipe('port',[(u,-.17,.5),(u,-.17,2.05),(u,-.13,2.15),(u,0,2.18),(u,.08,2.08),(u,.25,1.21)],.012,True)
        t.rod('deck',(u-.14,.25,1.21),(u+.14,.25,1.21),.023,True)
    # Framed wall bars on the inboard side, clear of the central walk.
    t=part('Bars',3.57,67.25,.36,1.43)
    for j in [-1,1]:t.box('deck',.64*j,0,.08,.077,.097,2.28,True)
    for i in range(12):t.rod('deck',(-.64,0,.23+i*.183),(.64,0,.23+i*.183),.022,True)

def cycle(t):
    for j in [-1,1]:
        t.box('iron',.61*j,0,.025,.121,.79,.075,True)
        t.box('iron',0,.192*j,.098,1.46,.055,.058,True)
    t.pipe('iron',[(-.42,0,.87),(-.19,0,.4),(.29,0,.93),(-.42,0,.87)],.023,True)
    t.rod('iron',(.478,-.047,.505),(.478,.047,.505),.325,True,36)
    t.rod('buff',(.478,-.146,.505),(.478,.146,.505),.057,True,18)
    for j in [-1,1]:
        v=j*.055
        t.pipe('buff',[(.478+.291*cos(i*tau/36),v,.505+.291*sin(i*tau/36)) for i in range(37)],.014,True)
        for i in range(8):
            t.rod('port',(.478,v,.505),(.478+.29*cos(i*pi/4),v,.505+.29*sin(i*pi/4)),.009,True)
        t.pipe('iron',[(.6,j*.17,.14),(.478,j*.103,.505),(.29,j*.07,.93)],.026,True)
        t.pipe('iron',[(-.66,j*.17,.14),(-.42,0,.87)],.023,True)
        t.rod('buff',(-.19,.114*j,.4),(-.19+j*.15,.114*j,.4+j*.06),.022,True)
        t.box('iron',-.19+j*.15,j*.18,.38+j*.06,.105,.142,.035,True)
        t.pipe('buff',[(.28,0,1.11),(.28,j*.216,1.15),(.12,j*.262,1.13)],.018,True)
        t.rod('deck',(.12,j*.262,1.13),(-.018,j*.262,1.13),.024,True)
    for x,z,r in [(-.19,.4,.117),(.28,1.02,.022)]:
        if x<0:t.rod('iron',(x,-.108,z),(x,.108,z),r,True,22)
        else:t.rod('buff',(x,0,.91),(x,0,1.11),r,True)
    t.rod('buff',(-.42,0,.87),(-.42,0,1.045),.021,True)
    t.sweep('deck',[[(x,w*cos(i*tau/12),1.04+.049*sin(i*tau/12)) for i in range(12)]
                    for x,w in [(-.59,.05),(-.52,.136),(-.43,.13),(-.27,.036)]],True)
    for z in [.327,.478]:t.rod('port',(-.19,.099,z),(.478,.099,z+.11),.009,True)

def dial(t):
    for a,b,r,m in [(0,.096,.625,'deck'),(-.022,0,.578,'chalk')]:
        t.rod(m,(a,0,1.63),(b,0,1.63),r,True,64)
    for i in range(44):
        a=i*tau/44
        def pt(r):return (-.028,r*sin(a),1.63+r*cos(a))
        t.rod('iron',pt(.441 if i%11==0 else .49),pt(.55),.009,True,6)
    for x,m,v,h in [(-.051,'buff',.35,.284),(-.072,'iron',-.271,.36)]:
        t.rod(m,(x,0,1.63),(x,v,1.63+h),.017,True)
    t.rod('buff',(-.095,0,1.63),(0,0,1.63),.046,True)
    for j in [-1,1]:t.box('deck',.05,j*.202,0,.089,.076,1.24,True)

def rower(t):
    for j in [-1,1]:
        t.box('deck',1.24*j,0,.014,.144,1.01,.127,True)
        t.box('deck',0,.232*j,.14,2.73,.067,.108,True)
        t.rod('buff',(-1.29,j*.232,.253),(1.29,j*.232,.253),.014,True)
        t.girder('deck',(-.78,.139*j,.24),(-1,.139*j,.54),.16,.041,True)
        t.pipe('iron',[(-.77,.232*j,.22),(-.64,.72*j,.51),(.19,.232*j,.22)],.025,True)
        t.rod('deck',(-.72,.782*j,.479),(.27,.295*j,.788),.022,True)
        t.rod('buff',(-.64,.718*j,.475),(-.64,.718*j,.588),.048,True)
        t.rod('deck',(.27,.295*j,.788),(.45,.216*j,.845),.031,True)
        for u in [.14,.43]:t.rod('iron',(u,.192*j,.299),(u,.266*j,.299),.052,True)
    t.box('deck',.285,0,.33,.411,.59,.055,True)

def rider(t,camel):
    t.box('deck',0,0,.03,1.78,1.04,.126,True)
    t.box('iron',0,0,.156,1.16,.69,.336,True)
    for j in [-1,1]:
        t.rod('buff',(.41*j,0,.48),(.41*j,0,.79),.066,True)
        t.pipe('iron',[(.68*j,-.41,.15),(.68*j,-.41,1.25),(.68*j,-.32,1.38),
                      (.68*j,.32,1.38),(.68*j,.41,1.25),(.68*j,.41,.15)],.027,True)
        t.box('deck',0,.42*j,.429,.41,.16,.061,True)
        t.rod('buff',(0,.42*j,.43),(0,.185*j,.97),.016,True)
    t.sweep('deck',[[(x,r*cos(i*tau/20),.913+rise+r*.79*sin(i*tau/20)) for i in range(20)]
                    for x,r,rise in [(-.63,.131,0),(-.49,.274,.127),(-.28,.31,0),
                    (0,.29,.132 if camel else -.03),(.31,.29,.036),(.54,.241,.12),(.63,.093,.09)]],True)
