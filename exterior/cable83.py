"""Fitted shelter deck windlass transmissions. See docs/sprint83.md."""
from math import cos,sin,tau

def worm(d,x,h,lead):
    """A transverse wheel on the driven axle, worm underneath it."""
    z=h-.39
    d.rod('iron',(x-.066,0,h),(x+.066,0,h),.3,True,32)
    d.rod('port',(x-.104,0,h),(x+.104,0,h),.122,True,16)
    for j in range(24):
        a=j*tau/24
        d.rod('port',(x-.06,.3*cos(a),h+.3*sin(a)),
              (x+.06,.3*cos(a+.032),h+.3*sin(a+.032)),.014,True,6)
    d.rod('port',(x,lead,z),(x,-.48 if lead>0 else .48,z),.055,True,12)
    d.rod('iron',(x,-.33,z),(x,.33,z),.074,True,16)
    d.pipe('buff',[(x+.085*cos(t),-.31+.62*j/144,z+.085*sin(t))
                   for j in range(145) for t in [tau*j/18]],.015,True,6)
    for y in [-.41,.41]:
        d.box('iron',x,y,-.05,.146,.11,z+.05,True)
        d.rod('iron',(x,y-.068,z),(x,y+.068,z),.101,True,12)
    # Sliding sleeve and fork lever
    y=lead*.56
    for i in [-.135,.135]:
        d.rod('iron',(x,y+i-.044,z),(x,y+i+.044,z),.116,True,16)
    d.rod('buff',(x,y-.092,z),(x,y+.092,z),.086,True,12)
    for u in [-.077,.077]:
        d.girder('iron',(x+u,y,z),(x,y+.04,z+.23),.028,.03,True)
    d.rod('iron',(x,y+.04,z+.23),(x,y+.11,z+.58),.018,True)
    d.rod('port',(x,y+.11,z+.58),(x,y+.13,z+.67),.032,True)

def cable(part,deck,nav,hand):
    d=part('CableDrive83',0,-21.4)
    h=deck(hand*1.4,-21.4,'L')-d.origin.z+1.19
    worm(d,hand*3.11,h,2)
    d.rod('port',(hand*1.9,0,h),(hand*3.43,0,h),.069,True,12)
    for x in [hand*2.38,hand*3.33]:
        d.box('iron',x,0,-.08,.13,.19,h+.08,True)
        d.box('iron',x,0,-.08,.24,.36,.14,True)
        d.rod('iron',(x-.08,0,h),(x+.08,0,h),.137,True,16)
    def tip(x,r,a):
        return hand*x,r*cos(a),h+r*sin(a)
    d.sweep('iron',[[tip(x,r,j*tau/24) for j in range(24)]
                    for x,r in [(1.88,.067),(1.88,.15),(2.11,.21),(2.11,.067)]],True)
    for j in range(12):
        a=j*tau/12
        d.rod('port',tip(1.88,.15,a),tip(2.11,.21,a),.018,True,6)
    nav['obstacles'].extend([['L',-21.73,-21.07,*sorted((hand*1.92,hand*3.45))],
                             ['L',-23.4,-20.90,*sorted((hand*2.92,hand*3.30))]])

def hawser(part,deck,nav,pos,h):
    # One engine only. Port assignment is a reversible working assumption.
    d=part('HawserDrive83',0,pos)
    y=pos+23.4
    worm(d,-1.18,h,y)
    d.rod('iron',(-1.32,0,h),(-.96,0,h),.078,True,16)
    z=deck(-1.94,-23.4,'L')-d.origin.z+.38
    d.rod('port',(-1.36,y,z),(-1.18,y,z),.068,True,12)
    d.box('iron',-1.18,y,z-.13,.295,.28,h-.39-z+.26,True)
    nav['obstacles'].append(['L',pos-.51,-23.21,-1.37,-.99])
