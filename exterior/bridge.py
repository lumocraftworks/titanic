"""Navigation shelter, wheelhouse face and swept wings, sheets 3 and 6."""
from math import sin,cos,pi
from fittings import Parts

def bridge(box,face,deck,nav,z,cab):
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
        for a,b in [(24,24.93),(25.92,27.04)]:
            box('shell','chalk',x,(a+b)/2,z,.105,b-a,2.87)
            nav['obstacles'].append(['T',a,b,x-.053,x+.053])
        box('shell','chalk',x,25.425,z+2.07,.11,.99,.80)
        for s in [24.90,25.95]:
            box('bridge','deck',x,s,z,.16,.084,2.1)
        box('bridge','deck',x,25.425,z+2.04,.164,1.11,.09)
        box('bridge','iron',x,25.425,z,.17,.99,.028)
        # Aft steel bulwark with inboard return and passage beside the house.
        box('shell','chalk',side*10.15,24.32,z,7.5,.094,1.12)
        box('shell','deck',side*10.15,24.32,z+1.12,7.5,.14,.051)
        box('shell','chalk',side*6.45,25.01,z,.1,1.47,1.12)
        box('shell','deck',side*6.45,25.01,z+1.12,.14,1.47,.051)
        nav['obstacles'].append(['T',24.26,24.38,*sorted([side*6.4,side*13.9])])
        nav['obstacles'].append(['T',24.26,25.75,side*6.45-.06,side*6.45+.06])
        box('shell','chalk',side*4.16,21.08,z,.084,2.52,1.12)
        box('bridge','deck',side*4.16,21.08,z+1.12,.125,2.52,.051)
        nav['obstacles'].append(['T',19.82,22.34,side*4.16-.06,side*4.16+.06])
        for x in [4.16]:
            box('shell','chalk',x*side,22.29,z,.097,.115,2.72)
            nav['obstacles'].append(['T',22.23,22.35,x*side-.05,x*side+.05])
        # Curve the windbreak in plan and sweep the little deck extension under it.
        for i in range(18):
            a,b=i/18,(i+1)/18
            x,X=[side*(4.2+8.18*t) for t in (a,b)]
            u,v=[19.8+(cab-.96-19.8)*(.5-.5*cos(pi*t)) for t in (a,b)]
            for h in [0,-.13]:
                face('shell','deck',[(x,u,z+h),(X,v,z+h),(X,22.22,z+h),(x,22.22,z+h)])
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
        deck('T',cab-.975,cab+.975,*sorted([side*12.33,side*14.11]))
        # The inboard face is an open arch, not a fourth window (Read figs 19–20).
        box('shell','chalk',x,cab,z-.36,1.81,2,.225)
        box('shell','deck',x,cab,z+2.4,1.91,2.11,.09)
        for X,S,across in [(x,cab-.96,True),(x,cab+.96,True),(side*14.08,cab,False)]:
            def panel(mat,off,h,length,height,depth=.084):
                w,l=(length,depth) if across else (depth,length)
                box('shell' if mat=='chalk' else 'bridge',mat,X+(off if across else 0),
                    S+(0 if across else off),z+h,w,l,height)
            half=.905 if across else .92
            panel('chalk',0,0,half*2,1.18)
            panel('chalk',0,2.15,half*2,.25)
            for j in [-1,1]:
                panel('chalk',j*(half+.425)/2,1.18,half-.425,.97)
                panel('deck',j*.414,1.18,.045,.97,.121)
            for h in [1.179,2.103]:panel('deck',0,h,.87,.047,.149)
            # Radius the clear corners through the thickness of each sash.
            for hand in (-1,1):
                for up in (-1,1):
                    def point(u,v,d):
                        off=hand*(.3915-u)
                        h=z+1.6645+up*(.4385-v)
                        return (X+off,S+d,h) if across else (X+d,S+off,h)
                    for i in range(6):
                        def arc(k,d):
                            t=k*pi/12
                            return point(.085*(1-cos(t)),.085*(1-sin(t)),d)
                        for d in (-.06,.06):
                            face('bridge','deck',[point(0,0,d),arc(i,d),arc(i+1,d)])
                        face('bridge','deck',[arc(i,-.06),arc(i+1,-.06),arc(i+1,.06),arc(i,.06)])
            w,l=(half,.042) if across else (.042,half)
            nav['obstacles'].append(['T',S-l,S+l,X-w,X+w])
        for j in [-1,1]:
            S=cab+j*.88
            box('shell','chalk',side*12.36,S,z,.094,.18,2.4)
            nav['obstacles'].append(['T',S-.09,S+.09,side*12.36-.047,side*12.36+.047])
            # Swept upper corners of the clear opening.
            for i in range(12):
                def corner(k,dx,upper):
                    t=k*pi/24
                    return side*12.36+dx,cab+j*(.52+.27*sin(t)),z+(2.4 if upper else 1.93+.27*cos(t))
                for dx in [-.047,.047]:
                    face('bridge','chalk',[corner(k,dx,h) for k,h in [(i,0),(i+1,0),(i+1,1),(i,1)]])
                face('bridge','chalk',[corner(k,dx,0) for k,dx in [(i,-.047),(i+1,-.047),(i+1,.047),(i,.047)]])
        box('shell','chalk',side*12.36,cab,z+2.2,.094,1.04,.2)
        box('shell','chalk',side*13.61,(24.32+cab+1)/2,z-.29,1.02,24.32-cab-1,1.38)
        # Radiused transition into the wing and the covered side opening below.
        for i in range(8):
            a,b=i*pi/16,(i+1)*pi/16
            for s in [cab-1,cab-.95]:
                face('bridge','chalk',[(side*(11.64+.69*sin(t)),s,z+h)
                    for t,h in [(a,1.054),(b,1.054),(b,1.119+.62*(1-cos(b))),(a,1.119+.62*(1-cos(a)))]])


def instruments(batches,nav,deck,cab):
    # Static bodies. Keep the passage across the aft half of the shelter free.
    wing_equipment(batches,nav,deck,cab)
    for x,s in [(-3.71,20.99),(-2.75,20.58),(-1.70,20.58),(2.56,20.58),(3.71,20.99)]:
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
    for side in [-1,1]:
        # Clock dials above the after bulkhead, hands omitted for an undated study.
        c=Parts(batches,'Clocks','bridge',(side*.59,28.31,deck(.59,28.31,'T')+2.15))
        c.rod('deck',(0,0,0),(0,.102,0),.207,True,24)
        c.rod('chalk',(0,.1,0),(0,.114,0),.18,True,24)
        for i in range(12):
            a=i*pi/6
            c.rod('iron',(.134*cos(a),.116,.134*sin(a)),(.166*cos(a),.116,.166*sin(a)),.007,True,5)
    for name,s in [('BridgeWheel',20.89),('MainWheel',25.28)]:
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

def wing_equipment(batches,nav,deck,cab):
    def item(name,x,s):
        return Parts(batches,name,'bridge',(x,s,deck(x,s,'T')))
    for side in [-1,1]:
        # Whistle handles on the port jamb of each forward light.
        d=item('Detail.WingCab',side*13.22,cab)
        for X in [-.65,-.52]:
            d.rod('iron',(X,.863,.18),(X,.863,2.34),.014,True)
            for h in [.23,1.25,2.08]:
                d.rod('buff',(X,.865,h),(X,.925,h),.031,True)
            d.box('iron',X,.816,1.01,.089,.096,.19,True)
            d.rod('buff',(X,.807,1.104),(X,.64,1.01),.018,True)
            d.rod('deck',(X,.66,1.02),(X,.566,.967),.027,True,10)
        for j in [-1,1]:
            # Double sash stays and fasteners at the outboard light.
            for h in [1.26,2.04]:
                d.rod('buff',(side*.768,j*.357,h),(side*.811,j*.357,h),.019,True)
            d.rod('iron',(side*.778,j*.357,1.26),(side*.778,-j*.357,2.04),.008,True)
        for j in [-1,1]:
            for i in range(12):
                h=.08+i*.181
                d.rod('chalk',(-side*.902,j*.844,h),(-side*.923,j*.844,h),.013,True,6)
        for X,W,H in [(11.86,.361,.32),(12.194,.211,.245)]:
            c=item('WingLockers',side*X,cab-.812)
            c.box('deck',0,0,.721,W,.19,H,True)
            c.box('deck',0,0,.721+H,W+.035,.22,.036,True)
            for j in [-1,1]:
                c.box('buff',j*W*.31,.099,.722+H-.07,.032,.018,.09,True)
                c.rod('buff',(j*W*.31-.022,.112,.72+H),(j*W*.31+.022,.112,.72+H),.012,True)
            c.box('iron',0,-.102,.72+H-.062,.044,.014,.089,True)
            nav['obstacles'].append(['T',cab-.915,cab-.705,side*X-W/2,side*X+W/2])
        # Signal lamp body and cage only.
        lamp=item('Signal',side*13.22,cab)
        for r,a,b,m in [(.142,2.465,2.55,'iron'),(.038,2.54,2.91,'iron'),(.155,2.9,2.96,'iron'),
                        (.127,2.96,3.18,'glass'),(.152,3.18,3.24,'iron'),(.068,3.24,3.31,'iron')]:
            lamp.rod(m,(0,0,a),(0,0,b),r,n=12)
        for k in range(4):
            x,y=.127*cos(k*pi/2),.127*sin(k*pi/2)
            lamp.rod('iron',(x,y,2.96),(x,y,3.18),.013,True)
        d=item('Pelorus',side*5.02,20.92)
        for a,b,r,m in [(0,.103,.196,'iron'),(.1,1.12,.081,'chalk'),(1.1,1.18,.178,'deck'),
                        (1.18,1.215,.153,'buff')]:
            d.rod(m,(0,0,a),(0,0,b),r,n=16)
        d.box('iron',0,0,1.22,.276,.025,.03,True)
        for j in [-1,1]:d.box('iron',.127*j,0,1.24,.022,.025,.097,True)
        nav['obstacles'].append(['T',20.7,21.14,side*5.02-.21,side*5.02+.21])
        ring=Parts(batches,'Buoy','bridge',(side*6.45,25.02,deck(6.45,25.02,'T')+.61),(0,side))
        for m,r,t in [('chalk',.31,.078),('deck',.432,.013)]:
            ring.pipe(m,[(r*cos(j*pi/16),-.142,r*sin(j*pi/16)) for j in range(33)],t,n=8)
        for i in range(4):
            a=i*pi/2+pi/4
            ring.rod('deck',(.245*cos(a),-.142,.245*sin(a)),(.44*cos(a),-.142,.44*sin(a)),.024,True)
        for j in [-1,1]:
            ring.pipe('iron',[(j*.22,0,-.16),(j*.22,-.146,-.332),(j*.22,-.248,-.226)],.019,True)
        ring.box('iron',0,-.105,.43,.38,.052,.054,True)
        ring.box('iron',0,-.054,.43,.113,.123,.052,True)
        t=item('Table',side*4.16,21.95)
        t.box('deck',-side*.242,0,.81,.48,.656,.039,True)
        for j in [-1,1]:
            t.girder('iron',(0,j*.233,.44),(-side*.396,j*.233,.811),.037,.04,True)
        nav['obstacles'].append(['T',21.61,22.29,*sorted([side*3.66,side*4.2])])
    f=item('Detail.Instruments',0,19.82)
    for i in [-4,-3,-2,-1,2,3,4]:
        x=i*.925
        f.rod('deck',(x,-.07,.635),(x,-.117,.635),.153,True,16)
        f.rod('chalk',(x,-.108,.635),(x,-.131,.635),.132,True,16)
        for j in [-1,1]:f.box('iron',x+j*.091,-.128,.51,.028,.044,.091,True)
    for h in [.88,1.145]:
        f.rod('deck',(-.463,-.06,h),(-.463,-.132,h),.084,True,12)
        f.rod('iron',(-.463,-.156,h),(-.463,-.156,h+.075),.018,True)
    f.box('deck',.91,-.126,.948,.372,.115,.273,True)
    f.box('iron',.463,-.127,.942,.184,.126,.273,True)
    f.box('deck',.463,-.108,1.395,.3,.087,.125,True)
    f.rod('deck',(.463,-.06,2.23),(.463,-.165,2.23),.151,True,16)
    f.rod('chalk',(.463,-.161,2.23),(.463,-.179,2.23),.124,True,16)
    grate=item('Grating',0,21.43)
    for k in range(11):
        grate.box('deck',.077*(k-5),0,.013,.046,.42,.029,True)
    for j in [-1,1]:grate.box('deck',0,.146*j,0,.84,.054,.023,True)
