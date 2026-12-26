"""Study 372. Auxiliary generating flat, no assumed landing or pantry door."""

FORE, AFT, HALF = 144.06, 146.95, 3.10
# Shipbuilder fig. 51. Circular ends at columns 442 and 570 about CL 506.
PITCH = 1.85
BORES = (.2286, .3048)
STROKE = .127

def install(q,nav,box,batches,deck):
    from fittings import Parts
    from dining_profile import height
    # Keep both foundations rigid on one flat. The existing pantry wall
    # closes its aft side. The forward access arrangement remains open to study.
    s=(FORE+AFT)/2
    z=deck(0,s,'d')+height(vars(q),s)-q.levels['d']
    t=Parts(batches,'AuxFlat372','after',(0,s,z))
    length=AFT-FORE
    t.box('deck',0,0,-.115,2*HALF,length,.115,True)
    for side in (-1,1):
        t.box('chalk',side*(HALF-.04),0,0,.08,length,2.23,True)
        t.box('iron',side*PITCH,0,-.26,.14,2.56,.145,True)
    # Temporary open inspection gap at the forward edge, no invented leaf.
    for side in (-1,1):
        t.box('chalk',side*1.76,length/2-.04,0,2.52,.08,2.23,True)
    nav['aux372']=dict(flat=[FORE,AFT,-HALF,HALF],z=z,sets=[],bores=BORES,stroke=STROKE)
    # Two transverse pipes shown at different heights on the section.
    # The identities and longitudinal offsets of these lines are provisional.
    for u,h,r in [(.18,2.06,.041),(.75,2.31,.058)]:
        t.rod('iron',(-PITCH,-u,h),(2.86,-u,h),r,True)
        t.rod('iron',(2.86,-u,h),(2.86,-u,0),r,True)
        t.rod('port',(2.86,-u,0),(2.86,-u,.055),r+.045,True)
        for side in (-1,1):
            v=side*PITCH
            t.rod('port',(v-.070,-u,h),(v+.070,-u,h),r+.021,True)
            t.rod('iron',(v,-u,h),(v,-u,1.5),r,True)
            for zf in (1.51,h-.113):
                t.rod('port',(v,-u,zf),(v,-u,zf+.032),r+.039,True)
    for x in (-PITCH,PITCH):
        nav['aux372']['sets'].append([x,s])
        p=Parts(batches,'AuxSet372','after',(x,s,z),(0,1))
        p.box('port',0,0,0,2.34,1,.14,True)
        p.box('iron',.48,0,.14,1.22,.70,.90,True)
        p.box('port',.48,0,1.04,1.30,.76,.06,True)
        for i,bore in enumerate(BORES):
            u=.18+.57*i
            r=bore/2+.044
            p.rod('iron',(u,0,1.10),(u,0,1.10+STROKE+.24),r,True,12)
            p.rod('port',(u,0,1.467),(u,0,1.51),r+.025,True,12)
            p.rod('port',(u,.35,.66),(u,.378,.66),.157,True,10)
        # Continuous axis and flanged coupling. No pole count implied.
        for a,b,r,m in [(-1.11,-.12,.068,'iron'),(-1.02,-.49,.48,'iron'),
                        (-1.06,-1.02,.50,'port'),(-.49,-.45,.50,'port'),
                        (-.318,-.25,.16,'buff')]:
            p.rod(m,(a,0,.66),(b,0,.66),r,True,16)
        p.box('iron',-.755,0,.14,.60,.66,.18,True)
        # The two shafts run fore and aft. Local positive v is starboard.
        side=1 if x>0 else -1
        from math import cos,sin,tau
        # Drive-end bearing pedestals, shaft flange and two rows of lugs.
        p.box('iron',-1.100,0,.14,.105,.29,.50,True)
        p.rod('port',(-1.162,0,.66),(-1.057,0,.66),.121,True,12)
        p.rod('buff',(-1.174,0,.66),(-1.158,0,.66),.064,True,10)
        for i in range(6):
            a=i*tau/6
            p.rod('port',(-.33,.119*cos(a),.66+.119*sin(a)),(-.24,.119*cos(a),.66+.119*sin(a)),.017,True,6)
        for i in (-1,1):
            for u in (-.97,-.47,.03,.53,1.03):
                p.rod('iron',(u,i*.446,.14),(u,i*.446,.17),.034,True,6)
        # Fitted short steam branches and enclosed control. No internal linkage.
        p.rod('port',(.18,0,1.648),(.18,0,1.818),.087,True,10)
        p.rod('iron',(.18,0,1.735),(.18,-side*.24,1.735),.044,True)
        p.rod('buff',(.18,-side*.24,1.735),(.18,-side*.34,1.735),.016,True)
        wheel=[(.18+.119*cos(i*tau/12),-side*.34,1.735+.119*sin(i*tau/12)) for i in range(12)]
        p.pipe('port',wheel+[wheel[0]],.014,True,6)
        for i in (0,3):p.rod('port',wheel[i],wheel[i+6],.010,True,6)
        p.rod('iron',(.18,.03*side,1.735),(.18,.31*side,1.735),.041,True)
        p.rod('iron',(.18,.31*side,1.085),(.18,.31*side,1.735),.043,True)
        p.rod('port',(.18,.31*side,1.435),(.18,.31*side,1.782),.095,True,10)
        # Short drain cocks and bearing oil cups at the inspection face.
        for u in (.18,.75):
            p.rod('buff',(u,0,1.141),(u,-side*.29,1.141),.016,True,6)
            p.rod('buff',(u,-side*.29,1.141),(u,-side*.29,1.108),.018,True,6)
            for a,b,r in [(.86,.91,.018),(.91,.998,.044),(.998,1.01,.050)]:
                p.rod('buff',(u,-side*.37,a),(u,-side*.37,b),r,True,8)
            p.box('iron',u,-side*.366,.83,.09,.056,.04,True)
        from machinery381 import heads
        heads(p,side,BORES)
    from machinery381 import exhaust
    exhaust(q,batches)
