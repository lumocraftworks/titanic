"""Engine-room skylight and aft air shafts. See sheet 6 controls in docs/foredeck.md."""
from fittings import Parts

def glazing(batches,deck):
    # Ridge and four independently positioned bays each side. Origin at forward end.
    def roof(u,x=0):
        return deck(x,u,'T')+2.96
    for side in [-1,1]:
        for i in range(4):
            s=120.36+2.30*i
            d=Parts(batches,'EngineLight','amidships',(0,s,roof(s)))
            # Four-light leaves sit horizontally on the side frames.
            def pt(x,y,h=0):
                return side*x,y,1.12+h
            corners=[(.43,-1.13),(2.65,-1.13),(2.65,1.13),(.43,1.13)]
            d.sweep('chalk',[[pt(x,y,h) for x,y in corners] for h in [-.10,0]])
            d.box('chalk',side*.217,0,1.08,.45,2.305,1.29)
            for j in range(7):
                d.box('port',side*.456,0,1.28+j*.13,.028,2.10,.056,True)
            for x in [.43,2.63]:
                d.rod('iron',pt(x,-1.138),pt(x,1.138),.039,True)
            for y in [-1.13,1.13]:
                d.rod('chalk',pt(.43,y),pt(2.65,y),.048)
            for x in [1.03,2.03]:
                for y in [-.54,.54]:
                    nx=0
                    a=pt(x,y)
                    b=(a[0]+nx*.052,y,a[2]+.045)
                    d.rod('iron',a,b,.265,n=18)
                    d.rod('glass',b,(b[0]+nx*.016,y,b[2]+.014),.218,n=18)
            # Raised horizontal position of the covers, supported on louvred frames.
            d.box('port',side*2.63,0,.04,.067,2.245,1.02)
            for j in range(6):
                d.box('chalk',side*2.68,0,.105+.174*j,.103,2.22,.042,True)
            for y in [-1.11,0,1.11]:
                d.rod('chalk',(side*2.685,y,.02),(side*2.685,y,1.07),.033,True)
        for s in [119.21,128.41]:
            h=roof(s)
            d=Parts(batches,'EngineEnds','amidships',(0,s,h))
            d.add('chalk',[(0,0,0),(side*2.65,0,0),(side*2.65,0,1.12),(0,0,1.12)],[(0,1,2,3)])
    # Aft-facing diamond mesh, clipped to the rectangle.
    def grille(name,sec,x,s,z,w,h):
        d=Parts(batches,name,sec,(x,s,z))
        d.box('port',0,0,0,w,.075,h)
        for j in [-1,1]:
            d.box('chalk',j*w/2,0,-.025,.06,.14,h+.05)
            d.box('chalk',0,0,(j+1)*h/2-.025,w,.14,.05)
        for i in range(1,int((w+h)/.105)+1):
            t=i*.105
            a,b=max(0,t-h),min(w,t)
            if b-a<.015:continue
            for sign in [-1,1]:
                d.rod('chalk',(sign*(a-w/2),-.055,t-a),(sign*(b-w/2),-.055,t-b),.012,True,5)
    grille('TankIntake','after',0,130.05,deck(0,130,'T')+1.88,1.58,.89)
    for side in [-1,1]:
        x=side*1.72
        d=Parts(batches,'FanShaft','after',(x,164.01,deck(x,164.01,'T')+2.795))
        d.box('chalk',0,0,-.05,1.47,1.17,1.13)
        d.box('chalk',0,0,1.08,1.58,1.24,.073)
        grille('FanExhaust','after',x,164.62,deck(x,164.01,'T')+2.84,1.35,.96)
