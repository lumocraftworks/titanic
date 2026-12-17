"""Return feed controls and turbine exhaust. Offsets fitted in study 100."""
from math import cos,sin,tau
from fittings import Parts
from services68 import rim
from skin import zone


def valves(q,nav,batches):
    low=q.levels['ER']
    for name,x,s,*_ in nav['aux49']:
        if name not in ('MainFeed','Hotwell'):continue
        # The main feed branches in study 64 face positive X on both
        # sides. Mount the service cover on the aisle side of the barrel.
        inward=-1 if x>0 else 1
        d=Parts(batches,'Chest100',zone(s),(x,s,low))
        if name=='MainFeed':
            d.box('iron',inward*.246,0,.286,.193,.38,.352,True)
            d.box('port',inward*.35,0,.29,.028,.37,.344,True)
            d.box('iron',inward*.371,0,.331,.018,.272,.26,True)
            for j in [-1,0,1]:
                for k in [-1,0,1]:
                    if not j and not k:continue
                    y,h=j*.156,.462+k*.145
                    d.rod('buff',(inward*.36,y,h),(inward*.392,y,h),.019,True,6)
        # Local steam admission. Stand clear of pump rod and upper guides.
        h=1.992 if name=='MainFeed' else 1.862
        d.pipe('iron',[(inward*.115,0,h),(inward*.26,0,h),
                       (inward*.287,0,h-.052),(inward*.287,0,h-.274)],.045,True,12)
        for a in [.102,.246]:
            d.rod('port',(inward*.287,0,h-a),(inward*.287,0,h-a-.028),.071,True,12)
        d.rod('port',(inward*.287,0,h-.13),(inward*.287,0,h-.246),.063,True,12)
        d.rod('buff',(inward*.287,0,h-.187),(inward*.384,0,h-.187),.021,True)
        rim(d,inward*.381,0,h-.187,.115)
        # Take the steam lead aft of the control to the paired header.
        d.pipe('iron',[(inward*.287,0,h-.274),(inward*.287,-.152,h-.274),
                       (inward*.287,-.209,h-.216),(inward*.287,-.209,h+.278)],.034,True)
        d.rod('port',(inward*.287,-.209,h+.25),(inward*.287,-.209,h+.295),.061,True,12)

    # The earlier port-side discharge main projects inboard beyond the
    # nominal pump bases. Protect the pipe and the four wheel rims.
    nav['obstacles'].append(['ER',126.57,132.38,-1.43,-1.14])
    for hand in (-1,1):
        for a,b in [(127.27,128.25),(131,131.98),(135.16,136.17)]:
            x=hand*1.84
            d=Parts(batches,'SteamPair100',zone(a),(x,a,low))
            if a<135:
                from feed177 import pair
                pair(d,-hand,b-a)
            H=2.14 if a>135 else 2.27
            X=-hand*.287
            d.rod('iron',(X,-.209,H),(X,a-b-.209,H),.047,True,12)
            for y in [-.341,a-b-.077]:
                d.rod('port',(X,y-.027,H),(X,y+.027,H),.071,True,12)
            if a>135:
                u=hand*.319
                for h in [.295,.69]:
                    # Hotwell suction and delivery, local to the paired pumps.
                    d.rod('iron',(u,0,h),(u,a-b,h),.054,True,12)
                    for y in [-.16,a-b+.16]:
                        d.rod('port',(u,y-.026,h),(u,y+.026,h),.074,True,12)
            nav['plantWalks'].append([[.45,a,'ER'],[hand*.86,a,'ER'],
                                      [hand*.86,b,'ER'],[.45,b,'ER']])


def exhaust(q,batches,hand):
    # Two rectangular eduction pipes per side. Vertical sections are
    # perpendicular to the transverse run. No shared circuit with air ducts.
    s=q.plant['turbine']
    d=Parts(batches,'Eduction100','after',(0,s,q.keel))
    x=hand*7.31
    # Long neck to spread exhaust across the full length of the tube nest.
    d.box('port',x,0,9.58,1.98,7.32,.85,True)
    for h in [9.66,10.36]:
        d.box('iron',x,0,h,2.096,7.391,.074,True)
    for i in range(-4,5):
        y=i*.876
        d.box('iron',x,y,9.747,2.031,.055,.619,True)
        for k in [-1,1]:
            d.rod('buff',(x+k*1.018,y,10.43),(x+k*1.018,y,10.475),.026,True,6)
    for k in [-1,1]:
        y=k*1.67
        def ring(X,H,a,b):
            return [(hand*X,y+hand*i*a,H+j*b) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        d.sweep('port',[ring(X,H,a,b) for X,H,a,b in
                        [(1.76,6,.672,.622),(3.11,7.18,.704,.72),
                         (3.87,9.38,.739,.73),(4.44,9.66,.768,.61),
                         (6.4,9.66,.794,.61)]],True)
        for X in [4.65,4.748,6.23]:
            d.box('iron',hand*X,y,8.967,.077,1.714,1.386,True)
            for j in range(-3,4):
                for edge in [-1,1]:
                    Y=y+j*.246
                    H=9.66+edge*.651
                    d.rod('buff',(hand*(X-.059),Y,H),(hand*(X+.059),Y,H),.021,True,6)
    # The four cooling-water branches turn into the two water boxes.
    # Each collar encircles the existing discharge at the casing face.
    h=q.levels['ER']-q.keel+1.36+2.94
    for k in [-1,1]:
        for y in [3.701,3.79]:
            d.rod('port',(x,k*y,h),(x,k*(y+.069),h),.476,True,20)
        for i in range(16):
            a=tau*i/16
            X,H=x+.439*cos(a),h+.439*sin(a)
            d.rod('buff',(X,k*3.687,H),(X,k*3.881,H),.021,True,6)
