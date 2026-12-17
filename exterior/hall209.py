"""Port refrigeration stack, fitted to the wing. Coordinates in study 209."""
from math import sin,cos,tau
from fittings import Parts

def engine(d):
    # Fig 72. Two independently driven half sets and a divided central wheel.
    d.box('port',0,0,0,2.12,4.44,.12,True)
    for m,w,h,z,t in [('iron',1.01,2.17,.12,.53),('port',1.05,2.20,.65,.063)]:
        d.box(m,0,(h-.50)/2,z,2*w,h+.50,t,True)
        for j in [-1,1]:
            d.box(m,j*(w+.22)/2,-(h+.50)/2,z,w-.22,h-.50,t,True)
    d.rod('port',(-1,-1.35,1.19),(1,-1.35,1.19),.084,True,16)
    for j in (-1,1):
        x=j*.56
        def barrel(y,Y,r,m):
            d.rod(m,(x,y,1.19),(x,Y,1.19),r,True,20)
        for y,Y,r in [(-.27,.52,.342),(.89,1.88,.202)]:
            barrel(y,Y,r,'port')
            for v in [y,Y]:
                barrel(v-.038,v+.038,r+.049,'iron')
                for i in range(10):
                    a=i*tau/10
                    u=x+(r+.025)*cos(a)
                    h=1.19+(r+.025)*sin(a)
                    d.rod('buff',(u,v-.055,h),(u,v+.055,h),.015,True,6)
            d.box('iron',x,(y+Y)/2,.713,.44,Y-y,.37,True)
        barrel(-.79,2.04,.05,'buff')
        for k in [-1,1]:
            d.rod('iron',(x+k*.145,.55,1.19),(x+k*.145,.86,1.19),.018,True)
            d.rod('port',(x+k*.148,-.33,1.12),(x+k*.148,-1.06,1.12),.027,True)
        d.box('iron',x,-.78,1.075,.32,.22,.20,True)
        d.rod('iron',(x,-.78,1.19),(x,-1.35,1.19+j*.191),.054,True,12)
        for sign in (-1,1):
            u=x+sign*.107
            d.rod('port',(u,-1.35,1.19),(u,-1.35,1.19+j*.191),.077,True)
            d.rod('iron',(u,-1.35,1.19+j*.191),(x,-1.35,1.19+j*.191),.068,True)
        d.box('port',j*.906,-1.35,.713,.16,.32,.53,True)
        d.rod('iron',(j*.80,-1.35,1.19),(j*1.01,-1.35,1.19),.155,True,14)
        d.rod('buff',(j*.908,1.62,.73),(j*.908,1.62,1.34),.083,True,12)
        d.pipe('iron',[(j*.908,1.62,1.325),(j*.908,2.04,1.325),(x,2.04,1.325),(x,2.04,1.19)],.041,True)
        d.pipe('iron',[(x,.12,1.45),(x,.12,1.73),(x,.19,1.8),(x,.51,1.8)],.087,True)
        d.rod('port',(x,.51,1.8),(x,.59,1.8),.124,True,14)
        d.rod('buff',(x,.59,1.8),(x,.70,1.8),.021,True)
        wheel=[(x+.114*cos(i*tau/12),.70,1.8+.114*sin(i*tau/12)) for i in range(13)]
        d.pipe('buff',wheel,.014,True,6)
        for i in range(0,12,4):d.rod('buff',(x,.70,1.8),wheel[i],.01,True,6)
        # Relief covers on the long faces of the condenser base.
        for v in [-1.58,1.58]:
            d.rod('port',(j*1.01,v,.375),(j*1.048,v,.375),.148,True,14)
        for i in range(15):
            v=(i-7)*.286
            d.rod('buff',(j*.99,v,.71),(j*.99,v,.747),.017,True,6)
        # Two distinct rims. Keep the 760 mm radius clear of the bed.
        u=j*.105
        d.rod('iron',(u-.079,-1.35,1.19),(u+.079,-1.35,1.19),.76,True,32)
        d.rod('port',(u-.081,-1.35,1.19),(u+.081,-1.35,1.19),.62,True,32)
        for i in range(16):
            a=i*tau/16
            v,h=-1.35+.702*cos(a),1.19+.702*sin(a)
            d.rod('buff',(u-.086,v,h),(u+.086,v,h),.018,True,6)

def upper(q,batches):
    # Four units and three interchangeable pump bodies in the orlop recess.
    # The roof of the engine flat is at 7.29 m above keel, 100 mm thick.
    base=q.keel+7.39
    for s in [136.52,138.64]:
        d=Parts(batches,'HallRecess','after',(-11.93,s,base))
        d.box('chalk',0,0,0,2.38,2.09,.105,True)
        for side in [-1,1]:
            d.box('chalk',side*1.15,0,.105,.08,2.09,1.29,True)
        d.box('chalk',0,0,1.395,2.38,2.09,.058,True)
        for u in [-.53,.53]:
            d.rod('port',(u,-.78,.685),(u,.86,.685),.418,True,24)
            for y in [-.78,0,.84]:
                d.rod('iron',(u,y-.035,.685),(u,y+.035,.685),.459,True,24)
                d.box('iron',u,y,.105,.56,.07,.224,True)
            d.pipe('buff',[(u,-.79,.685),(u,-.94,.685),(u,-.94,1.16),(u,-.86,1.24),(u,.96,1.24)],.042,True)
    b=Parts(batches,'BrineHeader64','after',(-11.93,134.83,base))
    for u in [-.53,.53]:
        b.rod('iron',(u,-.73,1.24),(u,-.419,1.24),.047,True,12)
        b.rod('port',(u,-.635,1.24),(u,-.60,1.24),.079,True,12)
        b.rod('buff',(u,-.57,1.24),(u,-.54,1.24),.072,True,12)
        # Pick up the second pair at the next station.
        b.rod('iron',(u,-2.85,1.24),(u,-2.63,1.24),.042,True,12)
    for u in [-1.04,1.04]:
        b.rod('iron',(u,.34,.49),(u,.34,1.29),.054,True)
        b.rod('port',(u,.34,1.29),(u,.34,1.34),.092,True,16)
    rack=Parts(batches,'BrineRack','after',b.origin)
    rack.box('port',0,0,0,2.11,.91,.11,True)
    for j,h in [(-1,1.24),(1,.49)]:
        rack.rod('iron',(-1.04,j*.34,h),(1.04,j*.34,h),.067,True,16)
        for u in [-1.04,-.65,0,.65,1.04]:
            rack.rod('port',(u-.03,j*.34,h),(u+.03,j*.34,h),.095,True,12)
    for i in range(3):
        d=Parts(batches,'BrinePump','after',(-11.28-i*.65,134.83,base+.11))
        d.box('port',0,0,0,.64,.86,.15,True)
        for h,r,H in [(.15,.22,.45),(.6,.055,.32),(.92,.171,.42)]:
            d.rod('iron',(0,0,h),(0,0,h+H),r,True,16)
        for j,h in [(-1,1.13),(1,.38)]:
            d.rod('iron',(0,0,h),(0,j*.34,h),.049,True)
            d.rod('port',(0,j*.23,h),(0,j*.275,h),.078,True,12)

def tanks(w):
    # Keep the gate swing free and leave access to both open tanks from aft.
    for s in (136.85,138.19):
        x=-13.055
        z=w.deck(x,s,w.k)
        d=Parts(w.batches,'BrineReturn','after',(x,s,z))
        w.nav['obstacles'].append([w.k,s-.65,s+.65,x-.46,x+.46])
        for u in [-.32,.32]:
            for v in [-.49,.49]:
                low=w.deck(x+u,s-v,w.k)-z
                d.box('port',u,v,low-.002,.134,.134,.026,True)
                d.box('iron',u,v,low+.024,.08,.08,.146-low,True)
        d.box('port',0,0,.17,.86,1.25,.072,True)
        d.box('iron',0,0,.242,.84,1.24,.064,True)
        for j in [-1,1]:
            d.box('iron',j*.40,0,.306,.04,1.24,.86,True)
            d.box('iron',0,j*.60,.306,.76,.04,.86,True)
            d.box('port',0,j*.60,1.166,.91,.09,.055,True)
            d.box('port',j*.40,0,1.166,.09,1.11,.055,True)
            u=j*.177
            d.pipe('iron',[(u,-.31,.00),(u,-.31,.126),(u,-.23,.19),(u,-.23,.403)],.045,True)
            d.rod('port',(u,-.23,.332),(u,-.23,.369),.076,True,12)
