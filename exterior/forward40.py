"""Forward assembly recesses and bridge underside. See study 40."""
from math import pi,sin,cos
from fittings import Parts
from joinery import frame

END=25.9
LIGHT=11.86
HALF=.298

def end_wall(routes,box,solid):
    # Keep B-16 and the opposite cabin sealed behind their recessed lights.
    from cabins40 import END as aft
    solid('B',aft,48,-13.45,13.45,2.62)
    routes['areas'].append(['B',END,aft,-13.4,13.4])
    for side in [-1,1]:routes['obstacles'].append(['B',END,END+.18,*sorted([side*9.53,side*13.45])])
    def panel(l,r,z,h):
        box('shell','chalk',(l+r)/2,END+.09,z,r-l,.18,h)
    for side in [-1,1]:
        edge=sorted([side*9.53,side*13.45])
        panel(*edge,0,1.16)
        panel(*edge,2.13,.49)
        panel(*sorted([side*9.53,side*(LIGHT-HALF)]),1.16,.97)
        panel(*sorted([side*(LIGHT+HALF),side*13.45]),1.16,.97)
        box('shell','pane',side*LIGHT,END+.10,1.15,HALF*2+.018,.008,.99)

def glazing(hand,batches,deck):
    x=hand*LIGHT
    d=Parts(batches,'ReturnLight','bridge',(x,END,deck(x,END,'B')+1.16))
    frame(d,2*HALF,.97,glazed=False)
    d.box('deck',0,-.04,-.006,.68,.26,.044,True)
    for k in [-1,1]:
        d.box('deck',k*(HALF-.025),-.032,0,.043,.102,.97,True)
    d.box('deck',0,-.03,.926,.585,.096,.044,True)
    d.box('chalk',0,.048,1.024,.795,.215,.041,True)
    # Three lights along the inner side of the lower stair on sheet 7.
    for s in [20.42,22.43,24.46]:
        d=Parts(batches,'StairLight','bridge',(hand*9.53,s,deck(9.53,s,'B')+1.16),(0,hand))
        frame(d,.54,.94)

def overhead(box,face,z):
    # The walking boundary above follows the swept bridge, while its
    # underside extends forward to the promenade fascia. Do not add T area.
    box('shell','chalk',0,20.55,z+2.464,26.24,3.1,.106)
    box('shell','chalk',0,19.035,z+2.40,26.25,.115,.36)
    for side in [-1,1]:
        # Triangular returns between the lower fascia and curved bridge front.
        for i in range(18):
            a,b=i/18,(i+1)/18
            x,X=[side*(4.2+8.18*t) for t in (a,b)]
            u,v=[19.8+2.20*(.5-.5*cos(pi*t)) for t in (a,b)]
            face('shell','chalk',[(x,19.08,z+2.75),(X,19.08,z+2.75),
                                  (X,v,z+2.75),(x,u,z+2.75)])
        box('shell','chalk',side*12.75,20.50,z+2.70,.74,2.85,.05)
        # The wing apron meets the running beam on the inside of the plate.
        box('shell','chalk',side*11.94,24.73,z+2.39,2.39,5.26,.042)
        box('bridge','chalk',side*12.92,23.57,z+2.32,.105,8.55,.105)
        for s in [19.075,20.63,22.06,23.82,25.58,27.24]:
            box('bridge','chalk',side*11.85,s,z+2.32,2.26,.072,.15)
            box('bridge','chalk',side*11.85,s,z+2.31,2.29,.142,.026)
            if s not in (19.075,22.06,23.82):continue
            # Curved steel knee, web and lower flange at each supporting post.
            for i in range(10):
                t,u=i*pi/20,(i+1)*pi/20
                def edge(v):
                    return side*(12.44+.63*sin(v)),z+1.77+.55*cos(v)
                x,h=edge(t);X,H=edge(u)
                for y in [s-.015,s+.015]:
                    face('bridge','chalk',[(x,y,h),(X,y,H),(X,y,z+2.33),(x,y,z+2.33)])
                face('bridge','chalk',[(x,s-.052,h),(X,s-.052,H),(X,s+.052,H),(x,s+.052,h)])
    box('shell','chalk',0,19.44,z+2.70,8.4,.72,.05)
    for s in [19.075,20.63,22.06]:
        box('bridge','chalk',0,s,z+2.32,21.44,.072,.15)
        box('bridge','chalk',0,s,z+2.31,21.44,.142,.026)
