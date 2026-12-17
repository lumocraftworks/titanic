"""Four fitted local bilge takeoffs. Keep the two compartment circuits separate."""
from math import sin,cos,tau
from fittings import Parts

def takeoff(base,hand,sign,spec):
    d=Parts(base.batches,'Suction197',base.section,base.origin)
    # The casting points towards the adjacent end of the room.
    x=-hand*2.13
    h=.558
    bore=spec['bilge']*.0254/2
    tube=bore+.019
    def ring(j,r):
        return [(x+r*cos(i*tau/20),-sign*j,h+r*sin(i*tau/20)) for i in range(20)]
    # Open-ended connector. Use a closed loop in section around the rim,
    # without the solid end covers that Parts.rod would introduce here.
    profile=[(.279,tube),(.402,tube),(.411,.298),(.478,.298),
             (.478,.266),(.557,.279),(.762,.279),(.853,tube),(.899,tube),
             (.923,.309),(.981,.309),(.981,bore),(.279,bore)]
    vertices=[p for j,r in profile for p in ring(j,r)]
    faces=[]
    for a in range(len(profile)):
        b=(a+1)%len(profile)
        for i in range(20):
            j=(i+1)%20
            indices=(a*20+i,a*20+j,b*20+j,b*20+i)
            faces.append(indices if sign>0 else indices[::-1])
    d.add('iron',vertices,faces,True)
    # Hold the test flange inside the old service footprint.
    for j in range(12):
        t=tau*(j+.5)/12
        u,z=x+.276*cos(t),h+.276*sin(t)
        d.rod('port',(u,-sign*.915,z),(u,-sign*.996,z),.015,True,6)
    # Valve casing and a horizontal handwheel above the elbow.
    y=-sign*.658
    for z,Z,r,m in [(.727,.879,.144,'iron'),(.879,.919,.174,'port'),
                     (.919,1.066,.096,'iron'),(1.066,1.093,.115,'port'),
                     (1.093,1.225,.025,'buff'),(1.207,1.251,.051,'port')]:
        d.rod(m,(x,y,z),(x,y,Z),r,True,14)
    for i in range(6):
        a=tau*i/6
        d.rod('iron',(x,y,1.224),(x+.184*cos(a),y+.184*sin(a),1.224),.011,True,6)
    d.pipe('buff',[(x+.184*cos(i*tau/20),y+.184*sin(i*tau/20),1.224)
                   for i in range(21)],.016,True,8)
