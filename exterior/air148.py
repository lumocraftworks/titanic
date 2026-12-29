"""Independent auxiliary twin air pump. Assembly allowances in study 148."""
from math import cos, sin, tau
from fittings import Parts

def twin(base,spec):
    t=Parts(base.batches,'Twin148',base.section,base.origin,(base.axis.x,base.axis.y))
    inch=.0254
    stroke=spec['stroke']*inch
    pump=spec['bore']*inch/2+.025
    steam=spec['steam']*inch/2+.030
    lower=.10+stroke+.209
    gap=.64
    cross=lower+gap/2
    upper=lower+gap
    top=upper+stroke+.199
    # Two 61 mm gland projections and the moving 90 mm crosshead.
    assert (gap-stroke)/2>.061+.045
    def turn(m,x,a,b,r,y=0,n=24):
        t.rod(m,(x,y,a),(x,y,b),r,True,n)
    def barrel(x,a,b,r):
        turn('iron',x,a,b,r)
        for h in [a,(a+b)/2-.022,b-.044]:
            turn('port',x,h,h+.044,r+.031)
        for i in range(12):
            u=i*tau/12
            turn('buff',x+(r+.012)*cos(u),b,b+.021,.011,(r+.012)*sin(u),6)
    def gland(x,z,side):
        turn('iron',x,z,z+side*.024,.108)
        turn('buff',x,z+side*.024,z+side*.061,.064)
        for i in range(6):
            u=i*tau/6
            turn('port',x+.086*cos(u),z+side*.024,z+side*.042,.011,.086*sin(u),6)
    base.box('port',0,0,0,1.13,1.08,.1,True)
    for x in [-.29,.29]:
        barrel(x,.1,lower,pump)
        gland(x,lower,1)
        turn('buff',x,lower+.061,cross-.045,.032,n=14)
        # Standing frame either side of the moving beam. The two bridges
        # tie its heads to the stationary bottom flange of the steam end.
        for y in [-.335,.335]:
            turn('port',x,.1,.147,.058,y)
            turn('iron',x,.147,upper,.031,y,12)
            turn('buff',x,upper+.055,upper+.084,.026,y,6)
        t.box('port',x,0,upper,.105,.777,.055,True)
        t.box('iron',x,0,cross-.045,.104,.171,.09,True)
        for y in [-.062,.062]:
            turn('buff',x,cross+.045,cross+.066,.014,y,6)
    # Split the bridge around the piston opening, leaving an unobstructed
    # passage for the central rod and its packing gland.
    for x in [-.188,.188]:
        t.box('iron',x,0,upper,.19,.207,.044,True)
    t.box('iron',0,0,cross-.045,.58,.103,.09,True)
    turn('port',0,cross-.045,cross+.045,.084)
    turn('iron',0,cross+.045,upper-.061,.036,n=16)
    gland(0,upper,-1)
    barrel(0,upper,top,steam)
    base.pipe('buff',[(0,0,top),(0,0,2.16),(0,.70,2.16)],.047,True,12)
