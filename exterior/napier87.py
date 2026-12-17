"""Forward windlass engines. Comparative dimensions and limits in Study 87."""
from math import sin,cos,tau
from detail33 import turn
from fittings import Parts

BORE=18*.0254
THROW=14*.0254/2

def engine(d,hand):
    d.box('iron',0,0,0,1.28,.82,.109)
    for sign in [-1,1]:
        d.box('iron',0,sign*.39,.109,1.28,.04,.062,True)
        d.box('iron',sign*.62,0,.109,.04,.74,.062,True)
        d.box('iron',0,sign*.26,.109,1.18,.125,.06,True)
    radius=BORE/2+.021
    flange=radius+.021
    for x in [-.56,0,.56]:
        d.box('iron',x,0,.11,.105,.23,.27,True)
        d.rod('iron',(x-.063,0,.38),(x+.063,0,.38),.103,True,16)
        d.rod('port',(x-.14,0,.38),(x+.14,0,.38),.061,True,12)
    for i,x in enumerate([-.28,.28]):
        # Crankpins a quarter turn apart. Rods terminate on the guide axis.
        a=hand*(i*tau/4+tau/16)
        y,z=THROW*sin(a),.38+THROW*cos(a)
        cross=z+(.50**2-y*y)**.5
        for k in [-1,1]:
            u=x+k*.106
            d.rod('iron',(u,0,.38),(u,y,z),.068,True,12)
            d.girder('iron',(x+k*.102,k*.26,.154),(x+k*.102,k*.164,1.4),.086,.092,True)
            d.rod('iron',(x+k*.11,0,.68),(x+k*.11,0,1.42),.023,True)
        d.rod('port',(x-.131,y,z),(x+.131,y,z),.053,True,12)
        d.rod('port',(x,y,z),(x,0,cross),.043,True,12)
        d.box('iron',x,0,cross-.055,.253,.119,.11,True)
        d.rod('port',(x,0,cross),(x,0,1.42),.045,True)
        turn(d,'iron',x,0,[(1.39,flange),(1.45,flange),(1.47,radius),
             (2,radius),(2.01,flange),(2.09,flange),(2.12,.16)])
        for j in range(10):
            t=j*tau/10
            u,v=x+.229*cos(t),.229*sin(t)
            d.rod('port',(u,v,2.09),(u,v,2.124),.018,True,6)
        d.pipe('port',[(x,0,1.76),(x,.32,1.76),(x,.32,1.56)],.047,True)
    d.rod('port',(-.28,.32,1.56),(.28,.32,1.56),.061,True)
    d.rod('iron',(0,.32,1.42),(0,.32,1.79),.095,True,12)
    d.rod('iron',(0,.32,1.68),(hand*.606,.32,1.68),.022,True)
    u=hand*.61
    d.pipe('buff',[(u,.32+.121*cos(j*tau/24),1.68+.121*sin(j*tau/24))
                   for j in range(25)],.012,True,8)
    for j in range(4):
        t=j*tau/4
        d.rod('iron',(u,.32,1.68),(u,.32+.121*cos(t),1.68+.121*sin(t)),.009,True)

def bearings(d,x,z,lead):
    """Pillow at the drive side and axial restraint at the free end."""
    p=Parts(d.batches,'Thrust87',d.section,d.origin)
    sign=1 if lead>0 else -1
    p.box('iron',x,0,-.06,.31,1.09,.113,True)
    for side in [-1,1]:
        y=side*sign*.43
        p.box('iron',x,y,.05,.15,.117,z-.05,True)
        p.box('iron',x,y,z-.119,.304,.144,.063,True)
        for u in [x-.127,x+.127]:
            p.rod('port',(u,y,z-.058),(u,y,z-.027),.019,True,6)
        if side>0:
            p.rod('iron',(x,y-.063,z),(x,y+.063,z),.103,True,16)
            p.rod('buff',(x,y,z+.098),(x,y,z+.134),.021,True)
        else:
            p.rod('iron',(x,y-.097,z),(x,y+.097,z),.109,True,16)
            for dv in [-.058,0,.058]:
                p.rod('port',(x,y+dv-.014,z),(x,y+dv+.014,z),.128,True,16)
