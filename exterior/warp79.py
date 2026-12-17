"""Fitted lines and capstan transmission. Local y is forward."""
from math import cos,sin,tau
from fittings import Parts

def receiver_lines(part):
    # Header pair ends forward in the flat. No assumed bulkhead crossings.
    d=part('Telemotor79',0,217.6)
    for i in range(2):
        h=2.29+i*.112
        y=1.88+.16*i
        x=2.39+i*.49
        d.rod('buff',(-x+.08,y,h),(x-.08,y,h),.016,True,10)
        d.pipe('buff',[(0,y,h),(0,y+.08,h+.065),(0,2.86,h+.065)],.016,True)
        d.rod('iron',(0,2.78,h+.065),(0,2.89,h+.065),.032,True)
        for hand in [-1,1]:
            X=hand*x
            d.pipe('buff',[(X,.79,1.132),(X,.79,h-.08),(X,.87,h),
                           (X,y-.08,h),(X-.08*hand,y,h)],.016,True,10)
            for z in [1.14,1.22,1.88]:
                d.rod('iron',(X,.79,z),(X,.79,z+.054),.033,True,6)
            for Y in [1.14,1.65]:
                d.rod('iron',(X,Y-.025,h),(X,Y+.025,h),.031,True,10)
                d.rod('iron',(X,Y,h),(X,Y,2.62),.01,True)
            d.rod('port',(X,.79,1.315),(X,.79,1.415),.05,True)
            d.rod('iron',(X,.79,1.365),(X,.899,1.365),.01,True)
            d.pipe('buff',[(X+.065*cos(j*tau/16),.901,1.365+.065*sin(j*tau/16))
                           for j in range(17)],.008,True,6)
            for a in [0,tau/3,2*tau/3]:
                d.rod('iron',(X,.901,1.365),(X+.065*cos(a),.901,1.365+.065*sin(a)),.006,True,6)

def warp(part,deck,nav,hand,x,s):
    # Pinion drive clear of the surveyed inboard aisles.
    fore=s<0
    reach=2.20 if fore else 1.46
    level='L' if fore else 'C'
    shaft=hand*(x+(.66 if fore else .63))
    d=part('WarpDrive79',shaft,s)
    offset=deck(hand*(1.94 if fore else x),s+reach,level)-d.origin.z
    z=.91
    # Drive from the end of the crank to an enclosed vertical takeoff.
    lead=(1.94 if fore else x)-abs(shaft)
    d.rod('port',(hand*(lead+.54),-reach,.38+offset),(0,-reach,.38+offset),.064,True,12)
    d.box('iron',0,-reach,.20,.30,.285,.86,True)
    for h in [.34+offset,z]:
        d.rod('iron',(0,-reach-.18,h),(0,-reach+.17,h),.146,True,16)
        for j in range(8):
            a=tau*j/8
            u=.116*cos(a)
            v=h+.116*sin(a)
            d.rod('port',(u,-reach-.18,v),(u,-reach-.203,v),.014,True,6)
    d.rod('port',(0,-reach,z),(0,.48,z),.051,True,12)
    for y in [-.53,.4]:
        d.box('iron',0,y,.03,.162,.14,.86,True)
        d.box('iron',0,y,.014,.243,.239,.055,True)
        d.rod('iron',(0,y-.083,z),(0,y+.083,z),.104,True,12)
    d.rod('iron',(0,-.34,z),(0,.32,z),.076,True,16)
    # Approximate worm and coupling. Pitch and hand are fitted.
    d.pipe('buff',[(.085*cos(hand*tau*j/18),-.31+j*.62/144,
                    z+.085*sin(hand*tau*j/18)) for j in range(145)],.015,True,6)
    for y in [-.78,-.91]:
        d.rod('iron',(0,y-.05,z),(0,y+.05,z),.115,True,16)
    if fore:
        d.rod('buff',(0,-1.13,z),(0,-.96,z),.09,True,12)
        d.girder('iron',(0,-1.05,z),(hand*.056,-1.22,1.36),.036,.053,True)
        d.rod('port',(hand*.056,-1.22,1.36),(hand*.056,-1.26,1.47),.035,True)
    nav['obstacles'].append([level,s-.525,s+reach+.21,shaft-.16,shaft+.16])
    if fore:nav['obstacles'].append([level,s+reach-.12,s+reach+.12,*sorted((hand*2.5,shaft))])
