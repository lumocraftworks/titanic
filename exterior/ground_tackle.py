"""Bow fittings. Drawing controls and confidence in docs/foredeck.md."""
from math import sin,cos,tau
from fittings import Parts

def ground_tackle(batches,nav,deck,q,skin):
    station,reach,post,head,hook=q.anchorCrane
    z=deck(0,-station,'B')
    d=Parts(batches,'AnchorCrane','bow',(0,-station,z))
    for low,high,r in [(-.06,.12,.55),(.12,.24,.42),(.24,post,.212),(.28,.44,.29),
                       (post-.23,post+.04,.246),(post+.04,post+.105,.156)]:
        d.rod('iron',(0,0,low),(0,0,high),r,n=20)
    for i in range(12):
        x,y=.478*cos(i*tau/12),.478*sin(i*tau/12)
        d.rod('port',(x,y,.12),(x,y,.176),.034,True,6)
    nav['obstacles'].append(['W',-station-.55,-station+.55,-.55,.55])
    # Reserve the low end of the sloping member for a standing visitor.
    low=reach*(1.97-.34)/(head-.34)
    nav["obstacles"].append(["W",-station,-station+low,-.145,.145])
    # Aft-set jib with a pair of ties. The block is shown without a load.
    end=(0,-reach,head)
    d.girder('iron',(0,0,.34),end,.21,.215)
    for side in [-1,1]:
        x=side*.122
        d.rod('port',(x,0,post-.105),(x,-reach,head),.036)
        d.girder('iron',(x,-reach+.31,head-.27),(x,-reach-.08,head),.052,.204,True)
    for h in [head,head-.48,hook+.31]:
        d.rod('iron',(-.16,-reach,h),(.16,-reach,h),.14,n=16)
        for i in [-1,1]:
            d.rod('port',(i*.16,-reach,h),(i*.19,-reach,h),.055,True)
        # Side plates, trunnion retainers and rim around each sheave.
        detail=Parts(batches,'Detail.JibBlock','bow',d.origin)
        for sign in [-1,1]:
            X=sign*.151
            detail.box('port',X,-reach,h-.155,.023,.177,.31,True)
            detail.rod('iron',(X,-reach,h),(X+sign*.05,-reach,h),.043,True,6)
            detail.pipe('iron',[(sign*.094,-reach+.14*cos(tau*j/16),h+.14*sin(tau*j/16))
                              for j in range(17)],.016,True,6)
    d.rod('iron',end,(0,-reach,head-.48),.032)
    for side in [-1,1]:
        for k in [-1,0,1]:
            y=-reach+side*.122
            d.rod('iron',(k*.073,y,head-.48),(k*.073,y,hook+.31),.015,n=6)
    for h in [head-.48,hook+.31]:
        for x in [-.09,0,.09]:
            d.rod('port',(x-.036,-reach,h),(x+.036,-reach,h),.153,True,18)
    for side in [-1,1]:
        x=.24*side
        for H in (.58,post-.31):
            d.rod('iron',(0,0,H),(x*1.38,0,H),.035,True)
            d.rod('port',(x,0,H),(x*1.32,0,H),.128,True,14)
    d.pipe('iron',[(0,-reach,hook+.29),(0,-reach,hook+.14),(0,-reach+.085,hook+.05),
                   (0,-reach+.036,hook-.03),(0,-reach-.07,hook),(0,-reach-.09,hook+.093)],.033)
    y=station-reach
    if z+hook-deck(0,-y,'B')<1.95:
        nav['obstacles'].append(['W',-y-.145,-y+.145,-.15,.15])
    # Centre anchor well coaming follows the converging sides.
    lip=Parts(batches,'AnchorWell','bow',(0,0,0))
    rim=[(-1.86,32.62),(-1.86,34.12),(-.44,36.91),(.44,36.91),(1.86,34.12),(1.86,32.62),(-1.86,32.62)]
    for (x,a),(X,b) in zip(rim,rim[1:]):
        lip.girder('iron',(x,a,deck(x,-a,'B')+.072),(X,b,deck(X,-b,'B')+.072),.092,.19)
    nav['obstacles'].append(['W',-34.15,-32.6,-1.88,1.88])
    # Locate the cheek of each hawse against the actual fairing surface.
    # Cast-steel centre hawse. The cheeks wrap aft into the converging
    # sides. Keep a blind throat pending a section through the internal run.
    h,w,r,lip=q.stemCasting
    cast=Parts(batches,'StemHawse','bow',(0,q.paint56['edgeDepth'][0][0],h))
    def oval(a,b,d,wrap):
        return [(a*cos(tau*i/48),d-wrap*abs(cos(tau*i/48))+.09*b*sin(tau*i/48),
                 b*sin(tau*i/48)) for i in range(48)]
    rings=[oval(w*1.12,r,-.16,.98),oval(w,r,lip*.6,.36),
           oval(w*.82,r*.89,lip,.17),oval(w*.54,r*.65,lip,.07),
           oval(w*.45,r*.59,-.13,0)]
    for a,b in zip(rings,rings[1:]):
        cast.add('iron',a+b,[(i,(i+1)%48,(i+1)%48+48,i+48) for i in range(48)])
    # Closed cover as stowed. Behind it the liner changes from an oval
    # bellmouth to a round barrel, terminating behind the forepeak lining.
    cast.add('hull',rings[-1],[tuple(range(48))])
    sleeve=Parts(batches,'HawseLiner','bow',cast.origin)
    run=[rings[-1],oval(.13,.23,-.76,0),oval(.125,.125,-1.35,0),oval(.125,.125,-5.04,0)]
    for a,b in zip(run,run[1:]):
        sleeve.add('iron',a+b,[(i,i+48,(i+1)%48+48,(i+1)%48) for i in range(48)],True)
    for i in range(12):
        x=.189*cos(tau*i/12)
        z=.744*sin(tau*i/12)
        y=lip-.06*abs(cos(tau*i/12))+.09*z
        sleeve.rod('port',(x,y-.05,z),(x,y+.014,z),.018,True,6)
    y,h=q.bower
    for side in [-1,1]:
        d=Parts(batches,'Bower','bow',(side*skin.x(-y,h),-y,h))
        def point(a,b,r):
            # Tangential axis runs forward. The hull narrows below the hawse.
            return side*(r-.37*a+.26*b),a+.41*r,b-.31*r
        d.rod('iron',point(0,0,-.32),point(0,0,.19),.62,n=28)
        d.rod('port',point(0,0,.18),point(0,0,.205),.45,n=28)
        d.pipe('iron',[point(.53*cos(tau*i/32),.53*sin(tau*i/32),.21) for i in range(33)],.089,n=10)
        crown=point(.28,-.63,.52)
        d.girder('iron',point(0,0,-.18),crown,.29,.305)
        d.rod('iron',point(-.32,-.83,.52),point(.88,-.43,.52),.18,n=14)
        for sign in [-1,1]:
            def fluke(a,b):
                return point(.28+sign*a-.32*b,-.63+sign*a*.32+b,.52)
            d.pipe('iron',[crown,fluke(.58,0),fluke(.79,.17),fluke(.83,.53),fluke(.71,.89)],.147,n=10)
            d.girder('iron',fluke(.83,.41),fluke(.67,1.09),.35,.24)
