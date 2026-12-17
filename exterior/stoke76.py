"""Study 76. Local working faces. No inferred penetrations in bulkheads."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

def supplies(q,nav,batches):
    z=q.levels['ER']
    nav['stoke76']=[]
    for n,a,b,mid,length,xs in nav['boilerBanks']:
        # Outlet faces into the already surveyed firing aisle. Fan room
        # connections above this overhead still need a section.
        side=-1 if n==6 else 1
        wall=b if n==6 else a
        aisle=wall+side*(1.12 if n==6 else 1.06)
        for hand in [-1,1]:
            x=hand*4.83
            d=Parts(batches,'AirOutlet76',zone(wall),(x,wall,z),(-side,0))
            d.box('iron',0,.254,.58,.75,.38,5.05,True)
            d.box('port',0,.453,.65,.66,.026,.76,True)
            for h in [.61,1.44,3.45,5.42]:
                d.box('iron',0,.253,h,.814,.43,.052,True)
            for j in range(7):
                h=.708+j*.102
                d.girder('chalk',(-.32,.485,h),(.32,.485,h),.071,.026,True)
            # Local mechanical ventilation control. Guide bushes and
            # crank remain within a half metre of the boundary.
            u=.49
            d.rod('iron',(u,.26,1.16),(u,.26,5.63),.021,True)
            for h in [1.37,2.78,4.87]:
                d.box('port',u,.16,h,.099,.25,.068,True)
                d.rod('buff',(u,.26,h-.024),(u,.26,h+.081),.051,True)
            d.rod('iron',(u,.26,1.16),(u+.18,.26,1.16),.026,True)
            d.rod('buff',(u+.18,.26,1.16),(u+.18,.26,1.31),.029,True)
            nav['obstacles'].append(['ER',*sorted([wall,wall+side*.53]),x-.74,x+.74])
            nav['stoke76'].append([n,x,wall,aisle])
            # Two local steam ranges. Retain gradual growth towards K.
            radius=.135+.025*(6-n)
            X=hand*1.38
            d=Parts(batches,'SteamRange76',zone(mid),(X,mid,z))
            for j in [-1,1]:
                d.rod('iron',(0,0,4.32),(0,mid-(a+.11 if j>0 else b-.11),4.32),radius,True,16)
                v=mid-(a+.34 if j>0 else b-.34)
                d.rod('port',(0,v-.054,4.32),(0,v+.054,4.32),radius+.048,True,16)
            v=length/2+.38
            group=[u-X for u in xs if hand*u>0 or (u==0 and hand<0)]
            d.rod('iron',(min(0,*group),v,4.32),(max(0,*group),v,4.32),.107,True,12)
            for u in group:
                d.rod('port',(u,v,4.32),(u,v,3.64),.093,True)
                d.rod('iron',(u,v,3.64),(u,v-.65,3.64),.093,True)
                d.rod('iron',(u,v,4.08),(u,v,4.15),.143,True,12)
            if n==1:
                d=Parts(batches,'EmergencyStop76',zone(mid),(X,b-.56,z))
                d.rod('iron',(0,0,4.1),(0,0,4.82),.32,True,16)
                d.rod('port',(0,0,4.78),(0,0,4.86),.37,True,16)
                d.rod('buff',(0,0,4.86),(0,0,5.18),.043,True)
                for i in range(12):
                    t=i*tau/12
                    u,v=.327*cos(t),.327*sin(t)
                    d.rod('buff',(u,v,4.86),(u,v,4.91),.023,True,6)
