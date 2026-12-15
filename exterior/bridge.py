"""Navigation shelter, wheelhouse face and swept wings, sheets 3 and 6."""
from math import sin,cos,pi
from fittings import Parts

def bridge(box,face,deck,nav,z):
    # The navigation shelter has open ends. The wheelhouse is a separate body aft.
    deck('T',19.8,22.1,-4.2,4.2)
    box('shell','chalk',0,19.82,z-.26,8.52,.15,1.4)
    box('shell','chalk',0,19.82,z+2.19,8.52,.15,.51)
    box('shell','deck',0,22.11,z+2.69,8.63,4.87,.155)
    for i in range(10):
        box('shell','chalk',(i-4.5)*.925,19.815,z+1.13,.079,.155,1.08)
    nav['obstacles'].append(['T',19.74,20,-4.2,4.2])
    # Exhibit 14. The front projects about 3 m beyond the officers’ rooms.
    box('shell','deck',0,26.16,z+2.87,6.18,4.34,.12)
    box('shell','chalk',0,24,z,6.07,.117,1.12)
    box('shell','chalk',0,24,z+2.17,6.07,.117,.7)
    nav['obstacles'].append(['T',23.93,24.1,-3.04,3.04])
    for i in range(-2,3):
        box('bridge','deck',i*.93,24,z+1.11,.91,.222,.061)
        box('bridge','deck',i*.93,24,z+2.12,.91,.185,.057)
        for j in [-1,1]:
            box('bridge','deck',i*.93+j*.427,24,z+1.15,.066,.16,.99)
    for i in range(6):
        box('shell','chalk',(i-2.5)*.93,24,z+1.11,.057,.12,1.06)
    for side in [-1,1]:
        box('shell','chalk',2.67*side,24,z+1.11,.72,.12,1.06)
        x=side*2.99
        for a,b in [(24,24.93),(25.92,28.32)]:
            box('shell','chalk',x,(a+b)/2,z,.105,b-a,2.87)
            nav['obstacles'].append(['T',a,b,x-.053,x+.053])
        box('shell','chalk',x,25.425,z+2.07,.11,.99,.80)
        for s in [24.90,25.95]:
            box('bridge','deck',x,s,z,.16,.084,2.1)
        box('bridge','deck',x,25.425,z+2.04,.164,1.11,.09)
        box('bridge','iron',x,25.425,z,.17,.99,.028)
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
        # Nine shelter openings and one forward light per cab on sheets 3 and 6.
        x=side*13.22
        deck('T',21.94,23.89,*sorted([side*12.33,side*14.11]))
        nav['obstacles'].append(['T',21.94,23.89,x-.89,x+.89])
        box('shell','chalk',x,22.915,z-.36,1.81,2.00,2.76)
        box('shell','deck',x,22.915,z+2.4,1.91,2.11,.09)
        for j in [-1,1]:
            for X,S,w,l in [(x,22.915+j*1.005,.786,.038),(x+j*.911,22.915,.038,.786)]:
                box('shell','glass',X,S,z+1.24,w,l,.864)
                for h in [1.208,2.104]:
                    box('bridge','chalk',X,S,z+h,w+.052,l+.052,.034)
                for k in [-1,1]:
                    box('bridge','chalk',X+(k*.406 if w>l else 0),S+(k*.406 if l>w else 0),
                        z+1.22,.042,.042,.902)
        box('shell','chalk',side*13.61,23.98,z-.29,1.02,.14,1.38)
        # Radiused transition into the wing and the covered side opening below.
        for i in range(8):
            a,b=i*pi/16,(i+1)*pi/16
            for s in [21.96,22.01]:
                face('bridge','chalk',[(side*(11.64+.69*sin(t)),s,z+h)
                    for t,h in [(a,1.054),(b,1.054),(b,1.119+.62*(1-cos(b))),(a,1.119+.62*(1-cos(a)))]])
        nav['obstacles'].append(['T',26.82,27.07,side*3.83-.26,side*3.83+.26])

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
            detail=Parts(batches,'Detail.Dials','bridge',(x,s,deck(x,s,'T')))
            for i in range(15):
                a=(i-7)*pi/9
                def mark(r):return (j*.134,r*sin(a),1.21+r*cos(a))
                detail.rod('iron',mark(.127),mark(.19),.006,True,5)
            detail.rod('deck',(j*.135,0,1.21),(j*.14,.096,1.315),.012,True)
            detail.rod('iron',(j*.133,0,1.21),(j*.159,0,1.21),.042,True)
        nav['obstacles'].append(['T',s-.25,s+.25,x-.23,x+.23])
    from joinery import door
    for side in [-1,1]:
        door(Parts(batches,'ChartDoor','bridge',(side*2.19,28.31,deck(2.19,28.31,'T'))),.82,2.01)
        # Clock dials above the after bulkhead, hands omitted for an undated study.
        c=Parts(batches,'Clocks','bridge',(side*.59,28.31,deck(.59,28.31,'T')+2.15))
        c.rod('deck',(0,0,0),(0,.102,0),.207,True,24)
        c.rod('chalk',(0,.1,0),(0,.114,0),.18,True,24)
        for i in range(12):
            a=i*pi/6
            c.rod('iron',(.134*cos(a),.116,.134*sin(a)),(.166*cos(a),.116,.166*sin(a)),.007,True,5)
    for name,s in [('BridgeWheel',20.72),('MainWheel',25.28)]:
        d=Parts(batches,name,'bridge',(0,s,deck(0,s,'T')))
        d.box('deck',0,0,-.03,.48,.45,1.04)
        d.rod('iron',(0,-.4,1),(0,.25,1),.111,n=12)
        d.pipe('deck',[(.49*cos(pi*i/16),-.32,1+.49*sin(pi*i/16)) for i in range(33)],.033)
        for i in range(8):
            a=pi*i/4
            def spoke(r):return (r*cos(a),-.32,1+r*sin(a))
            d.rod('deck',spoke(0),spoke(.64),.025)
            d.rod('buff',spoke(.45),spoke(.53),.035,True)
            d.rod('deck',spoke(.555),spoke(.658),.034,True)
        d.rod('buff',(0,-.4,1),(0,-.424,1),.137,True,16)
        # A compass immediately forward of each wheel.
        for a,b,r,m in [(0,.11,.241,'iron'),(.1,.94,.145,'deck'),(.92,1.06,.235,'buff'),
                        (1.06,1.115,.207,'iron'),(1.115,1.13,.176,'chalk')]:
            d.rod(m,(0,.535,a),(0,.535,b),r,n=20)
        d.pipe('buff',[(.217*cos(i*pi/12),.535+.217*sin(i*pi/12),1.126) for i in range(25)],.023,True)
        for i in range(16):
            a=i*pi/8
            d.rod('iron',(.155*cos(a),.535+.155*sin(a),1.131),(.117*cos(a),.535+.117*sin(a),1.131),.005,True,5)
        nav['obstacles'].append(['T',s-.775,s+.43,-.66,.66])
