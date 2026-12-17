"""Quiggin feed control. Comparative valve arrangement in study 156."""
from math import sin,cos,tau
from fittings import Parts

def regulator(base):
    p=Parts(base.batches,'Regulator156',base.section,base.origin)
    x,y=-.588,.602
    def stem(m,z,h,r,n=20):
        p.rod(m,(x,y,z),(x,y,h),r,True,n)
    # Side vessel with lower and upper equalising connections. Keep the
    # plate removal area clear in front of both rectangular heater covers.
    for h in [1.12,1.49]:
        p.rod('iron',(x,y,h),(-.472,.404,h),.032,True,12)
        p.rod('buff',(-.507,.464,h),(-.52,.486,h),.049,True,16)
    stem('iron',1.053,1.563,.092)
    for z in [1.026,1.563]:
        stem('port',z,z+.027,.113)
        for i in range(8):
            a=i*tau/8
            u,v=x+.099*cos(a),y+.099*sin(a)
            p.rod('buff',(u,v,z+.027),(u,v,z+.042),.009,True,6)
    # Pilot above the chamber, local control valve and pressure connection.
    stem('buff',1.59,1.695,.034)
    stem('port',1.642,1.707,.05)
    stem('iron',1.707,1.884,.029)
    stem('buff',1.809,1.911,.066)
    stem('iron',1.911,2.03,.056)
    stem('port',2.03,2.058,.075)
    stem('buff',2.058,2.092,.021,8)
    p.pipe('buff',[(x,y,1.676),(x-.09,y,1.676),(x-.09,y,1.98),(x,y,1.98)],.011,True)
    # Branch from the common header, round the shell to the control
    # valve, then down to the lower inlet. No hidden mains or wall cuts.
    path=[(0,-.79,1.86),(0,-.719,1.86)]
    for i in range(13):
        a=-tau/4+(tau/4+.53)*i/12
        path.append((-.688*cos(a),.688*sin(a),1.86))
    path.extend([(x,.49,1.86),(x,y,1.86)])
    p.pipe('buff',path,.021,True,12)
    p.pipe('buff',[(x,y,1.86),(x,.765,1.86),(x,.79,1.823),(x,.79,.562),
                   (x,.749,.48),(x,.398,.48),(-.496,.363,.48)],.024,True,12)
    for h in [.78,1.44]:
        p.rod('port',(x,.79,h-.022),(x,.79,h+.022),.038,True,12)
        p.rod('iron',(x,.79,h),(x,.25 if h<1 else .66,h),.012,True,8)
