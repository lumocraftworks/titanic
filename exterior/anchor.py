"""Forecastle machinery. Positions traced from exhibit 14, heights estimated."""
from math import sin,cos,tau
from fittings import Parts

def anchors(batches,p,deck,nav):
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
        # Stud links alternate on the rising deck, outboard tangent to the wheel.
        h=base('Hawse',side*1.62,31.73)
        turned(h,[(-.06,.39),(.11,.39),(.2,.32),(.2,.245),(.06,.245)])
        h.rod('port',(0,0,.05),(0,0,.075),.25)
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
        for k in range(49):
            X,Y,Z=cable(k/48)
            def point(a,b):
                return X+side*.063*a+(b if k%2 else 0),Y+a,Z+(0 if k%2 else b)
            c.pipe('iron',[point(.151*cos(i*tau/12),.084*sin(i*tau/12)) for i in range(13)],.031,True,6)
            c.rod('iron',point(0,-.084),point(0,.084),.025,True,5)
        for t in [.25,.74]:
            X,Y,Z=cable(t)
            c.box('iron',X,Y,Z-.35,.51,.71,.13)
            for j in [-1,1]:
                c.box('port',X+j*.176,Y,Z-.26,.092,.6,.42,True)
            c.rod('iron',(X-.27,Y,Z+.105),(X+.27,Y,Z+.105),.055,True)
    # Centre anchor laid flat with the crown aft.
    a=base('CentreAnchor',0,34.2)
    nav['obstacles'].append(['W',-37.5,-31.36,-1.04,1.04])
    a.girder('iron',(0,-1.5,.24),(0,2.77,.3),.23,.21)
    a.rod('port',(-.87,-.87,.23),(.87,-.87,.23),.195)
    for j in [-1,1]:
        a.pipe('iron',[(0,-1.39,.2),(j*.62,-1.21,.21),(j*.86,-.86,.24),(j*.86,-.28,.32),(j*.67,.18,.38)],.14,n=12)
        a.girder('port',(j*.83,-.41,.32),(j*.62,.34,.41),.4,.16)
    for x,y,w in [(0,10.15,2.7),(-.93,1.55,1.55),(.93,1.55,1.55)]:
        d=base('SteamWinch',x,y)
        d.box('iron',0,0,-.08,w,1.29,.19)
        d.box('port',0,.38,.105,w*.69,.46,.47)
        d.rod('iron',(-w*.48,0,.55),(w*.48,0,.55),.118)
        for j in [-1,1]:
            d.box('iron',j*w*.277,0,.11,.12,.65,.66)
            for lo,hi,r in [(.01,.24,.27),(.21,.24,.36),(.32,.47,.18),(.46,.5,.25)]:
                d.rod('iron',(j*w*lo,0,.55),(j*w*hi,0,.55),r,n=16)
