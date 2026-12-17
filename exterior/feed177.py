"""Paired vertical direct-acting feed pumps. Study 177 after figure 67."""
from math import sin,cos,tau
from fittings import Parts

def engine(base,inward,spec,hotwell=False):
    d=Parts(base.batches,'Weir185' if hotwell else 'Feed177',base.section,base.origin)
    def turn(m,z,Z,r,x=0,y=0,n=24):
        d.rod(m,(x,y,z),(x,y,Z),r,True,n)
    stroke=spec['stroke']*.0254
    water=spec['bore']*.0254/2+.035
    steam=spec['steam']*.0254/2+.04
    low=.13+stroke+.14
    # Equal bore hotwell set has 4 inches less travel (study 185).
    opening=.81 if hotwell else .91
    high=low+opening
    top=high+stroke+.14
    mid=(low+high)/2
    assert opening>stroke+2*(.041+.029)
    # Flared foot, water end and steam jacket.
    d.sweep('port',[[(r*cos(i*tau/24),r*sin(i*tau/24),z) for i in range(24)]
                    for z,r in [(.13,.288),(.166,.288),(.259,water)]],True)
    for z,Z,r in [(.259,low,water),(high,top,steam)]:
        turn('iron',z,Z,r)
        for h in [z,Z-.043]:
            turn('port',h,h+.043,r+.034)
        for i in range(12):
            a=i*tau/12
            turn('buff',Z,Z+.022,.013,(r+.013)*cos(a),(r+.013)*sin(a),6)
    # Keep the two opposed standards clear of the moving beam collar.
    for k in [-1,1]:
        x,y=-inward*.127,k*.189
        turn('iron',low,high,.03,x,y,12)
        for z in [low,high-.054]:turn('port',z,z+.054,.047,x,y,12)
    turn('port',low,low+.041,.092)
    turn('port',high-.041,high,.092)
    turn('buff',low+.041,mid-.029,.042)
    turn('iron',mid+.029,high-.041,.039)
    turn('port',mid-.029,mid+.029,.089)
    # Visible trip linkage on the operating face.
    x=inward*.241
    turn('iron',low,high,.018,x,0,12)
    turn('port',low-.022,low+.036,.041,x,0,12)
    d.girder('iron',(0,0,mid),(x,0,mid-.076),.067,.049,True)
    d.rod('buff',(x,0,mid-.076),(inward*.298,0,mid-.076),.044,True,14)
    # Keep the hotwell inspection face above the valve wheel, with
    # enough height on the steam chest to support the whole cover.
    cover=high+.341 if hotwell else 2.035
    d.box('port',inward*.21,0,high,.177,.206,.47 if hotwell else .247,True)
    # Front steam chest cover and radial fasteners above the valve rim.
    for a,b,r,m in [(.298,.343,.115,'iron'),(.343,.371,.079,'port')]:
        d.rod(m,(inward*a,0,cover),(inward*b,0,cover),r,True,20)
    for i in range(8):
        a=i*tau/8
        y,h=.098*cos(a),cover+.098*sin(a)
        d.rod('buff',(inward*.343,y,h),(inward*.363,y,h),.01,True,6)
    # Branch from the existing local steam control to the lower jacket.
    if not hotwell:turn('iron',1.842,high+.069,.038,inward*.258,0,12)

def pair(base,inward,pitch):
    mid=base.origin.copy()
    mid.y+=pitch/2
    d=Parts(base.batches,'Pair177',base.section,mid)
    def across(m,a,b,y,h,r,n=16):
        d.rod(m,(inward*a,y,h),(inward*b,y,h),r,True,n)
    # Joined lower frontage, six visible dogs and central control block.
    d.box('iron',inward*.236,0,.649,.217,pitch+.419,.224,True)
    d.box('port',inward*.354,0,.663,.035,pitch+.427,.195,True)
    d.box('iron',inward*.261,0,.873,.125,pitch+.385,.031,True)
    for i in range(6):
        y=(i-2.5)*.224
        d.rod('iron',(inward*.334,y,.842),(inward*.334,y,.954),.016,True)
        across('buff',.288,.389,y,.924,.021,10)
        across('port',.371,.4,y,.768,.027,6)
    d.box('port',inward*.147,0,.904,.243,.398,.458,True)
    d.box('iron',inward*.275,0,.928,.032,.377,.407,True)
    for y in [-.093,.093]:
        for z in [1.035,1.231]:
            across('iron',.291,.331,y,z,.073)
            across('buff',.331,.372,y,z,.016)
            for k in [-1,1]:
                d.rod('buff',(inward*.364,y-.055,z+k*.055),
                      (inward*.364,y+.055,z-k*.055),.009,True,6)
        d.rod('buff',(inward*.143,y,1.362),(inward*.143,y,1.392),.023,True,6)
    # Two narrow horizontal ties between the steam-end control housings.
    for z in [1.988,2.071]:
        d.box('iron',inward*.252,0,z,.036,pitch,.023,True)
    # The high return and loop sit in the plane of the two cylinders.
    a=pitch/2
    lead=[(0,-a,2.72),(0,-a,2.92),(0,-a+.049,2.983),(0,-a+.107,3),
          (0,a-.122,3)]
    # Ease the return off the top run without overlapping the winding.
    for i in range(17):
        angle=tau*i/16
        lead.append((.083*i/16,a-.019+.092*sin(angle),2.908+.092*cos(angle)))
    lead.extend([(.121,a+.034,2.986),(.15,a+.063,2.951),(.15,a+.063,2.72)])
    d.pipe('iron',lead,.024,True,10)
    for y,x in [(-a,0),(a+.063,.15)]:
        d.rod('port',(x,y,2.738),(x,y,2.78),.051,True,16)
