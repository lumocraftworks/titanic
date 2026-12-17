"""Forecastle machinery. Positions traced from exhibit 14, heights estimated."""
from math import sin,cos,tau
from fittings import Parts

def anchors(batches,p,deck,nav,q):
    def base(name,x,y):
        return Parts(batches,name,'bow',(x,-y,deck(x,-y,'B')))
    def turned(d,profile,m='iron'):
        d.sweep(m,[[(r*cos(tau*i/24),r*sin(tau*i/24),z) for i in range(24)] for z,r in profile])
    def bolts(d,r,z):
        for k in range(12):
            x,y=r*cos(k*tau/12),r*sin(k*tau/12)
            d.rod('port',(x,y,z),(x,y,z+.054),.031,True,6)
    for side in [-1,1]:
        for y,x in p['capstans_y_offset']+[(-215.65,6.48),(-223.9,4.12)]:
            d=base('Capstan',side*x,y) if y>0 else Parts(batches,'SternCapstan','stern',
                    (side*x,-y,deck(side*x,-y,'P')))
            turned(d,[(-.08,.49),(.085,.49),(.085,.33),(.16,.42),(.24,.36),
                      (.36,.285),(.62,.27),(.74,.34),(.78,.445),(.85,.445),(.88,.27),(.93,.21)])
            bolts(d,.42,.085)
            d.rod('port',(0,0,.93),(0,0,.99),.115,True)
            # Recessed capstan head and paired pawls on the seating ring.
            for j in [-1,1]:
                d.box('iron',j*.391,0,.091,.074,.22,.067,True)
                d.rod('port',(j*.391,-.062,.15),(j*.391,-.062,.184),.027,True,6)
            head=Parts(batches,'Detail.WarpHead',d.section,d.origin)
            head.rod('iron',(0,0,.986),(0,0,1.025),.065,True,6)
            for i in range(8):
                a=tau*i/8
                X,Y=.185*cos(a),.185*sin(a)
                head.rod('port',(X,Y,.92),(X,Y,.952),.018,True,6)
        x=side*1.4
        d=base('Napier',x,21.4)
        d.box('iron',0,0,-.09,1.22,2.4,.19)
        turned(d,[(.10,.58),(.19,.58),(.21,.39),(.47,.39),(.49,.57),(.57,.57),
                  (.58,.49),(.84,.49),(.9,.36),(.94,.32),(.94,.155),(1.05,.155)])
        bolts(d,.44,.84)
        turned(d,[(.64,.519),(.8,.519)],'port')
        d.rod('port',(0,.87,.1),(0,.87,.86),.097)
        d.pipe('iron',[(.23*cos(i*tau/18),.87+.23*sin(i*tau/18),.87) for i in range(19)],.025,True)
        for i in range(5):
            a=i*tau/5
            d.rod('iron',(0,.87,.87),(.23*cos(a),.87+.23*sin(a),.87),.016,True)
            d.rod('port',(.4*cos(a),.4*sin(a),.18),(.4*cos(a),.4*sin(a),.48),.083,True)
        # Brake screw, split band, trunnions and clutch cap.
        brake=Parts(batches,'Detail.NapierBrake','bow',d.origin)
        for j in [-1,1]:
            brake.pipe('iron',[(j*.538*sin(a),.538*cos(a),.714)
                               for a in [.22+i*(tau/2-.22)/18 for i in range(19)]],.029,True,8)
            brake.girder('port',(j*.116,.525,.714),(j*.046,.834,.714),.044,.045,True)
            brake.rod('iron',(j*.116,.525,.657),(j*.116,.525,.78),.041,True,6)
        for n in range(5):
            z=.34+.055*n
            brake.rod('port',(0,.87,z),(0,.87,z+.023),.114,True,10)
        brake.rod('port',(0,0,1.046),(0,0,1.104),.109,True,6)
        # Stud links alternate on the rising deck, outboard tangent to the wheel.
        def cable(t):
            X=side*(.97+.65*t)
            y=21.42+10.31*t
            return X,y,deck(X,-y,'B')+.335-.17*t
        c=Parts(batches,'Cable','bow',(0,0,0))
        for i in range(5):
            X,Y,_=cable((i+.5)/5)
            nav['obstacles'].append(['W',-Y-1.05,-Y+1.05,X-.245,X+.245])
        nav['obstacles'].append(['W',-32.13,-31.33,side*1.62-.39,side*1.62+.39])
        # Raised lined troughs under the straight lengths between stoppers.
        for a,b in [(.058,.214),(.286,.704),(.776,.926)]:
            def section(t):
                X,Y,Z=cable(t)
                return [(X+i,Y,Z+h) for i,h in [(-.206,-.33),(.206,-.33),(.206,-.016),(.155,-.016),
                                               (.155,-.116),(-.155,-.116),(-.155,-.016),(-.206,-.016)]]
            c.sweep('deck',[section(a),section(b)])
            for j in [-1,1]:
                c.girder('port',*[tuple(v+k for v,k in zip(cable(t),(j*.18,0,-.015))) for t in (a,b)],.059,.018,True)
        # Ordinary stud links, with the long axis tangent to the lead.
        # Start the quarter circle one bend radius before the pipe centre.
        from math import hypot, pi
        d=q.chain['barIn']*.0254
        pitch=d*q.chain['pitchBars']
        R=q.chain['bend']
        straight=hypot(10.31,.65)-R
        turn=straight+pi*R/2
        _,_,Z0=cable(straight/(straight+R))
        def lead(t):
            if t<=straight:return cable(t/(straight+R))
            theta=min(pi/2,(t-straight)/R)
            X,Y,_=cable((straight+R*sin(theta))/(straight+R))
            return X,Y,Z0-R*(1-cos(theta))-max(0,t-turn)
        from mathutils import Vector
        links=Parts(batches,'StudChain','bow',(0,0,0))
        for k in range(int((turn+.38)/pitch)+1):
            t=k*pitch
            mid=Vector(lead(t))
            along=(Vector(lead(t+.012))-Vector(lead(t-.012))).normalized()
            across=Vector((1,-side*.65/10.31,0)).normalized()
            minor=across if k%2 else across.cross(along).normalized()
            radius=(q.chain['breadthBars']-1)*d/2
            half=(pitch+d)/2-radius
            def point(a,b):return mid+a*along+b*minor
            path=[point(j*(half+radius*cos(a)),j*radius*sin(a))
                  for j in [1,-1] for a in [(i-4)*pi/8 for i in range(9)]]
            links.pipe('iron',path+[path[0]],d/2,True,8)
            links.rod('iron',point(0,-radius),point(0,radius),.39*d,True,8)
        for t in [.25,.74]:
            X,Y,Z=cable(t)
            c.box('iron',X,Y,Z-.35,.51,.71,.13)
            for j in [-1,1]:
                c.box('port',X+j*.176,Y,Z-.26,.092,.6,.42,True)
            # Fork cheeks, pivot collars and a pin seated above the cable.
            for j in [-1,1]:
                c.box('port',X+j*.199,Y,Z+.14,.085,.207,.104,True)
                c.rod('port',(X+j*.24,Y,Z+.211),(X+j*.263,Y,Z+.211),.08,True)
            c.rod('iron',(X-.27,Y,Z+.211),(X+.27,Y,Z+.211),.048,True)
    # Centre anchor laid flat with the crown aft.
    a=Parts(batches,'CentreAnchor','bow',(0,-34.2,deck(0,-34.2,'B')-q.anchorDrop+.067))
    nav['obstacles'].append(['W',-37.5,-31.36,-1.04,1.04])
    a.girder('iron',(0,-1.5,.24),(0,2.58,.3),.23,.21)
    a.rod('port',(-.87,-.87,.23),(.87,-.87,.23),.195)
    for j in [-1,1]:
        a.pipe('iron',[(0,-1.39,.2),(j*.62,-1.21,.21),(j*.86,-.86,.24),(j*.86,-.28,.32),(j*.67,.18,.38)],.14,n=12)
        a.girder('port',(j*.83,-.41,.32),(j*.62,.34,.41),.4,.16)
    for x,y,w in [(0,10.15,2.7),(-.93,q.foreWinch,1.55),(.93,q.foreWinch,1.55)]:
        d=base('SteamWinch',x,y)
        d.box('iron',0,0,-.08,w,1.29,.19)
        d.box('port',0,.38,.105,w*.69,.46,.47)
        d.rod('iron',(-w*.48,0,.55),(w*.48,0,.55),.118)
        for j in [-1,1]:
            d.box('iron',j*w*.277,0,.11,.12,.65,.66)
            for lo,hi,r in [(.01,.24,.27),(.21,.24,.36),(.32,.47,.18),(.46,.5,.25)]:
                d.rod('iron',(j*w*lo,0,.55),(j*w*hi,0,.55),r,n=16)
        drive=Parts(batches,'Detail.WinchBearings','bow',d.origin)
        for j in (-1,1):
            # Split bearing on the end frame, with two hold-down bolts.
            X=j*w*.277
            drive.rod('port',(X-.077,0,.55),(X+.077,0,.55),.175,True,16)
            drive.box('iron',X,0,.704,.169,.4,.072,True)
            for b in (-.147,.147):
                drive.rod('port',(X,b,.77),(X,b,.811),.027,True,6)
            drive.rod('buff',(X,0,.774),(X,0,.827),.034,True,10)
            for i in range(8):
                a=i*tau/8
                y,z=.189*cos(a),.55+.189*sin(a)
                drive.rod('port',(j*w*.498,y,z),(j*(w*.5+.018),y,z),.015,True,6)
        # Local illustration of a steam admission branch. Underdeck run,
        # handedness and valve stock are not dimensioned by the general plan.
        fitting=Parts(batches,'Detail.SteamBranch','bow',d.origin)
        u=w*.412
        fitting.pipe('iron',[(u,.45,.073),(u,.45,.75),(u-.042,.45,.813),
                            (u-.121,.45,.844),(u-.21,.45,.811),(u-.25,.45,.733),
                            (u-.25,.45,.49)],.041,True,10)
        for z,r,h in [(.104,.104,.046),(.319,.085,.025),(.357,.085,.025),
                      (.398,.069,.139),(.553,.083,.029)]:
            fitting.rod('port',(u,.45,z),(u,.45,z+h),r,True,12)
        for i in range(6):
            a=i*tau/6
            X,Y=u+.068*cos(a),.45+.068*sin(a)
            fitting.rod('iron',(X,Y,.305),(X,Y,.393),.009,True,6)
        fitting.rod('buff',(u,.479,.478),(u,.636,.478),.022,True)
        fitting.pipe('iron',[(u+.122*cos(i*tau/16),.627,.478+.122*sin(i*tau/16))
                              for i in range(17)],.014,True,6)
        for i in range(4):
            a=i*tau/4
            fitting.rod('iron',(u,.627,.478),(u+.122*cos(a),.627,.478+.122*sin(a)),.012,True,6)
