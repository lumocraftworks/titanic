"""Procedural studies of the Grand Staircase metalwork and clock relief."""
from math import sin,cos,pi,tau


def crown(d,pt):
    # Smaller concentric lights and radial scallops follow the parent dome.
    for j in (1,3.5,5,7):
        d.pipe('iron',[pt(i/2,j) for i in range(65)],.013,True,5)
    for i in range(16):
        for j in [1,-1]:
            d.pipe('iron',[pt(2*i+1+j*.76*sin(t*pi/16),1+2.5*t/16) for t in range(17)],.012,True,5)
        a=i*tau/16
        def P(r,z):return r*cos(a),r*sin(a),z
        d.pipe('buff',[P(.04,2.46),P(.16,2.33),P(.32,2.32),P(.36,2.41)],.014,True,6)
        d.rod('chalk',P(.36,2.41),P(.36,2.49),.038,True)
    for z,r in [(2.28,.18),(2.33,.264),(2.38,.25)]:
        d.pipe('buff',[(r*cos(i*pi/20),r*sin(i*pi/20),z) for i in range(41)],.016,True,6)

def dial(d):
    # The wall's local +X runs to port. Draw the dial from the observer's side.
    for i in range(60):
        t=tau*i/60
        def point(r,x=0,y=.198):
            return -r*sin(t)-x*cos(t),y,1.56+r*cos(t)-x*sin(t)
        d.rod('iron',point(.338 if i%5==0 else .349),point(.36),.0045,True,5)
        if i%5:continue
        label=('XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI')[i//5]
        for j,ch in enumerate(label):
            x=(j-(len(label)-1)/2)*.035
            for k in ([0] if ch=='I' else [-1,1]):
                d.rod('iron',point(.244,x-(.015*k if ch=='X' else 0)),point(.322,x+.015*k),.0048,True,5)
    for r,t in [(.386,.009),(.454,.021),(.49,.013),(.562,.022)]:
        d.pipe('deck' if r>.4 else 'buff',[(r*sin(i*pi/32),.165,1.56+r*cos(i*pi/32)) for i in range(65)],t,True,6)
    d.rod('buff',(0,.19,1.56),(0,.237,1.56),.031,True,12)

def relief(d):
    # Paired, shallow, draped forms. Iconography follows the surviving
    # Olympic panel. The modelling of the figures is deliberately schematic.
    def ring(x,y,z,w,h):
        d.pipe('deck',[(x+w*cos(i*pi/12),y,z+h*sin(i*pi/12)) for i in range(25)],.021,True,6)
    for hand in [-1,1]:
        def p(x,z,y=.165):return x*hand,y,z
        def mass(rows):
            d.sweep('deck',[[p(x+w*cos(t),z,y+r*sin(t)) for t in [j*tau/12 for j in range(12)]]
                            for x,y,z,w,r in rows],True)
        mass([(.87,.105,.87,.205,.055),(.89,.135,1.01,.174,.091),
              (.84,.138,1.26,.129,.084),(.9,.134,1.43,.155,.078),
              (.92,.128,1.58,.093,.078),(.89,.131,1.73,.152,.093),
              (.89,.125,1.79,.134,.076),(.87,.13,1.815,.046,.056),
              (.85,.149,1.86,.05,.055),(.82,.154,1.89,.076,.083),
              (.83,.147,1.98,.091,.089),(.85,.128,2.04,.072,.064),(.86,.119,2.06,.036,.042)])
        for i in range(-3,4):
            d.pipe('deck',[p(.86+i*.057,.89,.188),p(.84+i*.043,1.19,.214),
                           p(.9+i*.039,1.39,.217),p(.92+i*.024,1.6,.203)],.012,True,5)
        for k in range(5):
            d.pipe('deck',[p(.96,1.66),p(1.117,1.78-k*.06),p(1.24,2.05-k*.105)],.028,True,6)
        if hand==1:
            d.box('deck',.687,.207,1.39,.179,.047,.326,True)
            d.pipe('deck',[p(1,1.74),p(1.064,1.529,.216),p(.757,1.593,.247)],.042,True,8)
            d.pipe('deck',[p(.777,1.724),p(.627,1.53),p(.675,1.421,.23)],.037,True)
            ring(.71,.167,.928,.092,.092)
        else:
            d.pipe('deck',[p(.995,1.738),p(1.086,1.494),p(.953,1.334,.24)],.041,True)
            d.pipe('deck',[p(.775,1.755),p(.647,1.843),p(.553,2.107)],.042,True)
            ring(-.72,.154,.915,.119,.065)
    for i in range(18):
        t=i/17
        x=-.61+1.17*t
        z=2.082+.195*sin(t*pi*.93)
        for sign in [-1,1]:
            d.rod('deck',(x,.17,z),(x+.112,.164,z+sign*.065),.016,True,5)
    d.pipe('deck',[(-.61+1.17*i/17,.165,2.082+.195*sin(i*pi*.93/17)) for i in range(18)],.02,True)
