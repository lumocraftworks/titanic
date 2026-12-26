"""Olympic sale lot 287. The two banks of five and centre drawer are inferred."""
from math import cos,sin,tau
from detail33 import seat,turn

def pedestal(p,deck,looking_glass):
    def box(u,v,z,w,d,h):
        p.box('deck',u,v,z,w,d,h,True)

    def drawer(u,z,w,h):
        box(u,.176,z+.003,w,.016,h-.006)
        box(u,.186,z+.013,w-.019,.005,h-.026)
        # A narrow neck and flared pull, including the end cap.
        p.sweep('buff',[[(u+r*cos(i*tau/6),v,z+h/2-r*sin(i*tau/6)) for i in range(6)]
                for v,r in [(.188,.009),(.199,.006),(.205,.014),(.213,.012)]],True)

    for side in (-1,1):
        u=.239*side
        # Seat the plinth corners on the cambered deck.
        corners=[(u+a*.081,-.008+b*.201) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        base=[]
        for a,b in corners:
            x,s=(p.origin+a*p.axis+b*p.left)[:2]
            base.append((a,b,deck(x,s,'B')-p.origin.z-.002))
        p.sweep('deck',[base,[(a,b,.065) for a,b in corners]],True)
        box(u,-.016,.065,.150,.370,.647)
        box(u,-.009,.065,.158,.392,.016)
        heights=(.089,.228,.359,.482,.597,.705)
        for lo,hi in zip(heights,heights[1:]):
            drawer(u,lo,.135,hi-lo)
        # A short raised rail at each end of the top.
        box(side*.310,-.021,.750,.012,.357,.032)
        turn(p,'deck',side*.27,-.168,[(.750,.029),(.842,.029),(.910,.017),
             (1.394,.019),(1.452,.028),(1.53,.018),(1.770,.011),(1.798,.026),(1.826,.008)],8)
    box(0,-.016,.592,.328,.370,.120)
    drawer(0,.597,.321,.108)
    seat(p,'deck',0,0,.712,.6604,.440,.038,.022,.007)
    box(0,-.204,.750,.631,.012,.032)
    looking_glass(p,.073)
