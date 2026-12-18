"""C075. Mechanical docking lead, steering receivers and standby tiller."""
from math import sin, cos, tau
from fittings import Parts

def controls(part,nav,deck,stock):
    station=217.60
    p=part('DockLead75',0,station)
    rise=deck(0,station,'D')-p.origin.z
    poop=deck(0,station,'P')-p.origin.z
    # Illustrative enclosed mechanical transmission, aft of the jackstay.
    p.rod('iron',(0,0,2.30),(0,0,rise+.48),.064,n=16)
    nav['obstacles'].append(['P',station-.15,station+.15,-.15,.15])
    for h in [poop,rise]:
        p.rod('iron',(0,0,h-.084),(0,0,h+.048),.15,True,16)
        p.rod('port',(0,0,h+.048),(0,0,h+.128),.095,True,16)
        for j in range(8):
            a=tau*j/8
            x,y=.122*cos(a),.122*sin(a)
            p.rod('port',(x,y,h+.048),(x,y,h+.067),.012,True,6)
    d=Parts(p.batches,'Detail.Control75','stern',p.origin)
    d.box('iron',0,0,2.21,.32,.30,.27,True)
    d.rod('port',(0,0,2.45),(0,0,poop),.094,True)
    # A selector housing and transverse shaft above the reductions.
    d.rod('port',(-2.59,0,2.33),(2.59,0,2.33),.032,True,12)
    for hand in [-1,1]:
        def at(x,y,z):return hand*x,y,z
        for X in [.57,2.33]:
            d.rod('iron',at(X-.073,0,2.33),at(X+.073,0,2.33),.084,True,12)
            d.box('iron',hand*X,0,2.37,.097,.1,poop-2.37,True)
        # Short receiver at the engine front. The long bridge lines are unresolved.
        h=1.04
        Y=.79
        for X in [2.21,2.95]:
            d.girder('iron',at(X,.49,.17),at(X,Y,h),.074,.092,True)
            d.box('iron',hand*X,Y,h-.14,.115,.24,.075,True)
        d.rod('iron',at(2.10,Y,h),at(3.06,Y,h),.112,True,18)
        for X in [2.11,3.05]:
            d.rod('buff',at(X-.026,Y,h),at(X+.026,Y,h),.146,True,16)
            for j in range(8):
                a=tau*j/8
                def bolt(t):return at(t,Y+.126*cos(a),h+.126*sin(a))
                d.rod('iron',bolt(X-.045),bolt(X+.045),.012,True,6)
        d.rod('port',at(1.74,Y,h),at(2.10,Y,h),.029,True,10)
        # Rock shaft joins the receiver bell crank, steam valve and upper rod.
        X=1.89
        d.rod('iron',at(X,.56,1.34),at(X,Y+.05,1.34),.044,True)
        d.girder('buff',at(1.74,Y,h),at(X,Y,1.34),.061,.04,True)
        d.girder('buff',at(X,Y,1.34),at(2.18,Y,1.34),.061,.04,True)
        d.rod('port',at(2.18,Y,1.34),at(2.18,Y,1.56),.022,True)
        d.pipe('iron',[at(2.18,Y,1.56),at(2.18,.63,1.56),at(2.66,.63,1.56)],.058,True)
        # Economic shutoff body on the steam control chest.
        d.rod('iron',at(2.18,Y,1.46),at(2.18,Y,1.68),.108,True,14)
        for z in [1.47,1.66]:
            d.rod('buff',at(2.18,Y,z),at(2.18,Y,z+.03),.128,True,16)
        d.girder('iron',at(2.55,0,2.33),at(2.55,.74,2.33),.054,.045,True)
        d.rod('port',at(2.55,.74,2.33),at(X,.74,1.34),.022,True)
        nav['obstacles'].append(['C',216.65,216.90,*sorted([1.70*hand,3.16*hand])])
    # Stowed standby tiller with two hauling eyes, no deployed purchases.
    t=part('SpareTiller75',0,stock)
    t.rod('iron',(0,0,1.96),(0,0,2.24),.411,True,24)
    t.girder('iron',(0,.25,2.09),(0,3.09,2.09),.22,.19,True)
    for hand in [-1,1]:
        t.girder('iron',(0,2.99,2.09),(hand*.29,3.12,2.09),.106,.115,True)
        t.pipe('port',[(hand*(.388+.112*cos(j*tau/16)),3.12+.112*sin(j*tau/16),2.09)
                       for j in range(17)],.034,True,8)
