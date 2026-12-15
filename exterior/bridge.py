"""Navigation shelter, wheelhouse face and swept wings, sheets 3 and 6."""
from math import sin,cos,pi
from fittings import Parts

def bridge(box,face,deck,nav,z):
    # The navigation shelter has open ends. The wheelhouse is a separate body aft.
    deck('T',19.8,22.1,-4.2,4.2)
    box('shell','chalk',0,19.82,z-.26,8.52,.15,1.4)
    box('shell','chalk',0,19.82,z+2.19,8.52,.15,.51)
    box('shell','deck',0,22.11,z+2.69,8.63,4.87,.155)
    for i in range(11):
        box('shell','chalk',(i-5)*.834,19.815,z+1.13,.079,.155,1.08)
    nav['obstacles'].append(['T',19.74,20,-4.2,4.2])
    # Wheelhouse windows face into the shelter.
    box('shell','chalk',0,24,z,6.07,.117,2.69)
    nav['obstacles'].append(['T',23.93,24.1,-3.04,3.04])
    for i in range(-2,3):
        box('shell','glass',i*.93,23.922,z+1.166,.798,.049,.965)
        box('bridge','chalk',i*.93,23.873,z+1.12,.88,.125,.062)
    for side in [-1,1]:
        for x in [3.98,3.19]:
            box('shell','chalk',x*side,22.98,z,.097,.115,2.72)
            nav['obstacles'].append(['T',22.91,23.05,x*side-.05,x*side+.05])
        # Curve the windbreak in plan and sweep the little deck extension under it.
        for i in range(18):
            a,b=i/18,(i+1)/18
            x,X=[side*(4.2+8.18*t) for t in (a,b)]
            u,v=[19.8+2.20*(.5-.5*cos(pi*t)) for t in (a,b)]
            for h in [0,-.13]:
                face('shell','deck',[(x,u,z+h),(X,v,z+h),(X,22.1,z+h),(x,22.1,z+h)])
            for l,h,m in [(-.27,1.06,'chalk'),(1.06,1.119,'deck')]:
                face('shell',m,[(x,u,z+l),(X,v,z+l),(X,v,z+h),(x,u,z+h)])
            face('bridge','deck',[(x,u-.045,z+1.119),(X,v-.045,z+1.119),
                                  (X,v+.12,z+1.119),(x,u+.12,z+1.119)])
            l,r=sorted((x,X))
            nav['areas'].append(['T',max(u,v)+.21,22.36,l-.005,r+.005])
            if i%2==0:
                box('bridge','chalk',x,u+.045,z,.066,.15,1.08)
        # Projecting cab with a cap, structural apron, windows and corner posts.
        x=side*13.48
        deck('T',21.94,23.89,*sorted([side*12.33,side*14.65]))
        nav['obstacles'].append(['T',21.94,23.89,x-1.16,x+1.16])
        for h,w,l,t,m in [(-.36,2.38,2.02,1.43,'chalk'),(1.07,2.19,1.84,1.12,'glass'),
                          (2.19,2.36,1.99,.24,'chalk'),(2.43,2.46,2.08,.09,'deck')]:
            box('shell',m,x,22.915,z+h,w,l,t)
        for j in [-1,1]:
            for k in [-1,1]:
                box('shell','chalk',x+j*1.08,22.915+k*.91,z+1.05,.121,.123,1.16)
                box('bridge','chalk',x+j*.37,22.915+k*.931,z+1.05,.06,.102,1.16)
            box('bridge','chalk',x+j*1.105,22.915,z+1.05,.122,.062,1.16)
        box('shell','chalk',side*13.91,23.98,z-.29,1.53,.14,1.38)

def instruments(batches,nav,deck):
    # Static bodies. Keep the passage across the aft half of the shelter free.
    for x in [-3.58,-2.64,-1.64,1.64,2.64,3.58]:
        s=20.37
        d=Parts(batches,'Telegraph','bridge',(x,s,deck(x,s,'T')))
        d.rod('iron',(0,0,-.027),(0,0,.095),.218)
        d.rod('chalk',(0,0,.09),(0,0,1.17),.099)
        d.rod('deck',(-.115,0,1.21),(.115,0,1.21),.247,n=18)
        for j in [-1,1]:
            d.rod('chalk',(j*.115,0,1.21),(j*.132,0,1.21),.204,True,16)
            d.rod('iron',(j*.14,0,1.21),(j*.14,.094,1.56),.021,True)
            d.rod('deck',(j*.14,.094,1.56),(j*.22,.094,1.56),.036,True)
        nav['obstacles'].append(['T',s-.25,s+.25,x-.23,x+.23])
    d=Parts(batches,'BridgeWheel','bridge',(0,20.64,deck(0,20.64,'T')))
    d.box('deck',0,0,-.03,.48,.45,1.04)
    d.rod('iron',(0,-.4,1),(0,.25,1),.111,n=12)
    d.pipe('deck',[(.49*cos(pi*i/16),-.32,1+.49*sin(pi*i/16)) for i in range(33)],.033)
    for i in range(8):
        d.rod('deck',(0,-.32,1),(.624*cos(pi*i/4),-.32,1+.624*sin(pi*i/4)),.025)
    nav['obstacles'].append(['T',20.13,21.08,-.65,.65])
