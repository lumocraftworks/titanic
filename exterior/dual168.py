"""Weir wet and dry pump linkage. Photographic comparison in study 168."""
from math import sin,cos,tau
from fittings import Parts

def drive(base,hand):
    d=Parts(base.batches,'Beam168',base.section,base.origin)
    def axle(y,h,r,a,b,m='iron',n=20):
        d.rod(m,(a,y,h),(b,y,h),r,True,n)
    # Inboard extension of the flat only beside each shifted soleplate.
    d.box('iron',-hand*.395,0,-.12,.33,2.31,.12,True)
    # One steam engine directly above the wet barrel. Its two end
    # columns stand on the pump head and leave room for the beam.
    z=2.58
    y=.568
    d.rod('iron',(0,y,z),(0,y,z+.704),.291,True,28)
    for H in [z,z+.656]:
        d.rod('port',(0,y,H),(0,y,H+.048),.311,True,28)
    for i in range(12):
        a=i*tau/12
        u,v=.264*cos(a),y+.264*sin(a)
        d.rod('buff',(u,v,z+.704),(u,v,z+.73),.015,True,6)
    for side in [-1,1]:
        x=side*.227
        d.rod('iron',(x,.736,1.06),(x,.736,z),.027,True,12)
        d.box('port',x,.119,z,.085,.937,.072,True)
        d.rod('iron',(x,-.288,1.06),(x,-.288,z),.032,True,12)
        # Central fixed bearing stands independent of the moving rods.
        d.girder('iron',(x,-.23,1.06),(x,0,1.875),.095,.084,True)
        d.girder('iron',(x,.23,1.06),(x,0,1.875),.095,.084,True)
        d.box('port',side*.136,0,1.806,.046,1.136,.138,True)
        for v in [-y,0,y]:
            axle(v,1.875,.103,side*.108,side*.171,'port')
    for v in [-y,y]:
        d.rod('buff',(0,v,1.06),(0,v,1.875),.069,True,16)
        axle(v,1.875,.074,-.191,.191,'buff')
        # Inspection covers face inboard, flush on the aisle side.
        axle(v,.603,.214,-hand*.405,-hand*.509,'port',24)
        axle(v,.603,.16,-hand*.509,-hand*.533,'iron',24)
        for j in range(10):
            a=j*tau/10
            axle(v+.19*cos(a),.603+.19*sin(a),.014,-hand*.509,-hand*.542,'buff',6)
    axle(0,1.875,.086,-.277,.277,'buff')
    d.rod('iron',(0,y,1.875),(0,y,z),.064,True,16)
    # Inverted transfer elbow on the photographed face.
    x=-hand*.422
    d.pipe('iron',[(x,-.368,.794),(x,-.368,1.162),(x,-.316,1.241),
                   (x,-.226,1.277),(x,-.138,1.24),(x,-.089,1.162),
                   (x,-.089,1.012),(x,.141,.978)],.064,True,12)
    # Steam chest on the inner side of the upper barrel.
    d.box('port',0,.192,2.784,.282,.244,.318,True)
    axle(.167,2.943,.124,0,-hand*.208,'iron')
    for v in [.108,.267]:
        d.rod('buff',(0,v,3.102),(0,v,3.225),.022,True,10)
        d.rod('port',(0,v,3.19),(0,v,3.217),.068,True,16)
