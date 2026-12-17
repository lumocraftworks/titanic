"""Fitted C075 sliding steering beds and three-crank engines. Study 95."""
from math import cos,sin,tau,sqrt
from fittings import Parts
from detail33 import turn

def steering_engine(d,hand):
    bed=Parts(d.batches,'Slide95','stern',d.origin)
    d.box('iron',0,-.32,.079,1.83,1.47,.066)
    for sign in [-1,1]:
        # Fixed fore-and-aft ways, adjusting screws and lock nuts.
        u=sign*.69
        bed.box('iron',u,-.313,-.035,.247,1.51,.116,True)
        bed.box('iron',u,-.313,.08,.172,1.47,.065,True)
        # Place the screws abaft the crank sweep and inboard of the rear standards.
        u=sign*.32
        bed.box('iron',u,-.418,.145,.163,.077,.134,True)
        bed.box('iron',u,-.923,.145,.163,.077,.134,True)
        bed.rod('port',(u,-1.028,.218),(u,-.314,.218),.036,True,12)
        for y in [-1.003,-.884,-.50,-.378]:
            bed.rod('iron',(u,y,.218),(u,y+.04,.218),.062,True,6)
        bed.rod('port',(u,-.351,.218),(u,-.300,.218),.052,True,4)
        bed.pipe('buff',[(u+.037*cos(t),-.836+.332*i/180,.218+.037*sin(t))
                         for i in range(181) for t in [i*tau/12]],.006,True,5)
    # Two rear bearing standards are built with the intermediate shaft.
    d.girder('iron',(0,-.49,.138),(0,-.17,1.414),.125,.129,True)
    for x in [-.825,-.275,.275,.825]:
        d.box('iron',x,0,.144,.098,.153,.236,True)
        d.rod('iron',(x-.054,0,.38),(x+.054,0,.38),.084,True,12)
        d.rod('port',(x-.149,0,.38),(x+.149,0,.38),.06,True,12)
    throw=18*.0254/2
    wall=17*.0254/2+.022
    for i,x in enumerate([-.55,0,.55]):
        a=hand*tau*i/3
        y,z=throw*sin(a),.38+throw*cos(a)
        top=z+sqrt(.54**2-y*y)
        # A straight front column and piston guide.
        d.rod('iron',(x,.323,.14),(x,.181,1.42),.05,True,12)
        for k in [-1,1]:
            u=x+.115*k
            d.rod('iron',(u,0,.38),(u,y,z),.056,True,12)
            d.rod('iron',(u,0,.704),(u,0,1.41),.022,True)
        d.rod('port',(x-.135,y,z),(x+.135,y,z),.051,True,12)
        d.rod('port',(x,y,z),(x,0,top),.043,True,12)
        d.box('iron',x,0,top-.047,.263,.119,.094,True)
        d.rod('port',(x,0,top),(x,0,1.45),.044,True)
        turn(d,'iron',x,0,[(1.394,.26),(1.46,.26),(1.483,wall),(2,wall),
                            (2.02,.26),(2.09,.26),(2.12,.16)])
        for j in range(8):
            t=j*tau/8
            u,v=x+.222*cos(t),.222*sin(t)
            d.rod('port',(u,v,2.09),(u,v,2.13),.018,True,6)
        d.pipe('port',[(x,0,1.76),(x,.32,1.76),(x,.32,1.56)],.047,True)
    d.rod('port',(-.83,.32,1.56),(.83,.32,1.56),.061,True)
