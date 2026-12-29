"""Estimated local offsets in the two existing Hall lines. See study 598."""
from math import tau,cos,sin

# Model stations, floor offsets and bend radius. Preserve both 573 sleeves.
A,B=133.05,135.16
Z,H=1.24,1.96
R=.14
CENTRES=(-12.46,-11.40)


def header(d,x,p,cap):
    # Two pairs of bends in the vertical plane. The round ends retain
    # their own orientation through both existing pierced panels.
    rings=[]
    def ring(s,h,t):
        rings.append([(x+.047*cos(a),p-s+.047*sin(a)*sin(t),h+.047*sin(a)*cos(t))
                      for a in ((i+.5)*tau/12 for i in range(12))])
    # The pump rack axis is p+.34. Overlap its 67 mm radius by
    # 27 mm on centre so even the underside of the joint is seated.
    ring(p+.380,Z,0)
    for s,h,k,b in [(A-R,Z+R,1,0),(A+R,H-R,-1,1),
                    (B-R,H-R,-1,0),(B+R,Z+R,1,-1)]:
        for j in range(4):
            t=(b+k*j/3)*tau/4
            ring(s+k*R*sin(t),h-k*R*cos(t),t)
    ring(135.56,Z,0)
    d.sweep('iron',rings,True)
    # Two collar hangers on the existing overhead and a small air cock at
    # the high point. Shape and position are fitted, no actual flow assumed.
    for s in (133.62,134.59):
        y=p-s
        d.rod('port',(x,y-.021,H),(x,y+.021,H),.060,True,12)
        d.box('iron',x,y,H+.054,.027,.036,cap-.018-H-.054,True)
        d.box('port',x,y,cap-.018,.130,.084,.018,True)
    y=p-(A+B)/2
    d.rod('iron',(x,y,H+.038),(x,y,H+.062),.014,True)
    d.rod('buff',(x,y,H+.062),(x,y,H+.080),.019,True,6)
    d.rod('buff',(x,y,H+.080),(x,y,H+.099),.008,True)
    d.rod('buff',(x-.031,y,H+.099),(x+.031,y,H+.099),.006,True)
    for s in (A,B):
        for h in (1.56,1.583):
            d.rod('port',(x,p-s,h),(x,p-s,h+.022),.078,True,12)


def limits(nav):
    # Stand between and outside the risers, keeping the bends clear.
    for x in CENTRES:
        for a,b in [(132.75,A+R+.055),(B-R-.055,135.475)]:
            nav['obstacles'].append(['EP',a,b,x-.08,x+.08])
    # The 3.33 m crossing starts at the registered 573 viewpoint.
    # Sampling the outboard turn is important for both branches.
    nav['plantWalks'] += [
        [[-9.65,134.27,'EP'],[-12.98,134.27,'EP'],[-12.98,133.23,'EP']],
        [[-12.98,134.27,'EP'],[-12.98,135.08,'EP']],
        [[-11.93,134.27,'EP'],[-11.93,133.23,'EP']],
        [[-11.93,134.27,'EP'],[-11.93,135.08,'EP']]]
