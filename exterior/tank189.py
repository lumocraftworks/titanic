"""Feed and control tank seats. Dimensions in study 189 are trial values."""
from fittings import Parts

def fit(q,base,hand):
    d=Parts(base.batches,'Seat189',base.section,base.origin)
    bottom=q.keel+q.plant['tank']-q.levels['ER']
    assert bottom<-.5
    # Carry each existing circumferential strap on a short built-up beam.
    for x in (-1.16,0,1.16):
        for z in (-.019,-.184):
            d.box('iron',x,0,z,.166,1.21,.019,True)
        d.box('port',x,0,-.165,.019,1.19,.146,True)
        for k in (-1,1):
            y=k*.452
            d.box('iron',x,y,bottom,.232,.232,.033,True)
            d.box('iron',x,y,-.208,.171,.17,.024,True)
            d.rod('port',(x,y,bottom+.033),(x,y,-.208),.061,True,12)
            for z in [bottom+.033,-.245]:
                d.rod('iron',(x,y,z),(x,y,z+.037),.079,True,12)
            for i in [-1,1]:
                for j in [-1,1]:
                    u,v=x+.084*i,y+.084*j
                    d.rod('buff',(u,v,bottom+.033),(u,v,bottom+.061),.016,True,6)
    # Corner angles stay inside the existing 2640 by 1250 mm reservation.
    body=Parts(base.batches,'Tank189',base.section,base.origin)
    for side in [-1,1]:
        for k in [-1,1]:
            body.box('port',side*1.309,k*.558,0,.018,.111,1.86,True)
            body.box('port',side*1.254,k*.614,0,.128,.018,1.86,True)
        for h in [.017,1.768]:
            body.box('port',side*1.308,0,h,.016,1.01,.075,True)
    # Rivet rows along the exposed inboard corner angles. Pitch illustrative.
    for sign in [-1,1]:
        for j in range(16):
            z=.068+j*.115
            y=sign*.554
            body.rod('iron',(-hand*1.318,y,z),(-hand*1.32,y,z),.017,True,8)
    # Keep the crown hatch and its existing bolt circle clear of the centre band.
    for k in [-1,1]:
        u=k*.16
        body.pipe('iron',[(u,-.112,1.95),(u,-.112,2.006),(u,-.091,2.027),
                          (u,.091,2.027),(u,.112,2.006),(u,.112,1.95)],.013,True)
