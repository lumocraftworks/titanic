"""Direct-contact heater visible fittings. Photographic proportions in study 164."""
from math import cos,sin,tau

def heater(d):
    def turn(m,x,y,a,b,r,n=20):
        d.rod(m,(x,y,a),(x,y,b),r,True,n)
    def facing(m,x,z,a,b,r,n=20):
        d.rod(m,(x,-a,z),(x,-b,z),r,True,n)
    # The retained diameter supplies scale, not the works photograph.
    # Rounded lower head, cylindrical shell, upper cap and jacket joint.
    def head(rows):
        d.sweep('port',[[(r*cos(i*tau/40),r*sin(i*tau/40),h)
                         for i in range(40)] for h,r in rows],True)
    turn('iron',0,0,0,.104,.656,40)
    head([(.104,.512),(.125,.623),(.181,.733),(.246,.789),(.318,.81)])
    turn('iron',0,0,.318,2.858,.81,40)
    for z in [.31,1.582,2.841]:
        turn('port',0,0,z,z+.024,.823,40)
    head([(2.865,.807),(2.963,.762),(3.078,.64),(3.17,.461),
          (3.239,.226),(3.252,.093)])
    # Aft-facing projecting box with two bosses and an external rod.
    d.box('iron',0,-.788,.444,.73,.153,.865,True)
    d.box('port',0,-.893,.487,.656,.105,.778,True)
    for z,r in [(.703,.157),(1.081,.201)]:
        facing('iron',0,z,.94,1.13,r)
        facing('buff',0,z,1.119,1.156,r+.034)
        facing('port',0,z,1.156,1.213,r)
        for i in range(8):
            a=i*tau/8
            facing('iron',(r+.013)*cos(a),z+(r+.013)*sin(a),1.156,1.18,.012,6)
    d.rod('buff',(-.327,-.988,1.106),(.328,-.988,1.106),.025,True)
    for x in [-.29,.29]:
        d.box('iron',x,-.966,1.035,.052,.131,.154,True)
    # Inclined top nozzle, small centre bonnet and side-mounted spring cage.
    d.pipe('iron',[(0,-.25,3.103),(0,-.48,3.26),(0,-.768,3.341),
                   (0,-.925,3.341)],.127,True,20)
    facing('port',0,3.341,.895,.961,.158)
    facing('iron',0,3.341,.961,.97,.101)
    turn('iron',0,.048,3.222,3.476,.093)
    turn('port',0,.048,3.362,3.399,.128)
    turn('buff',0,.048,3.476,3.582,.026)
    x=.749
    d.pipe('iron',[(.471,0,2.894),(.62,0,3.102),(x,0,3.154)],.107,True,16)
    turn('port',x,0,3.125,3.166,.261)
    turn('iron',x,0,3.166,3.288,.197)
    turn('port',x,0,3.288,3.319,.147)
    for sign in [-1,1]:
        turn('iron',x+.118*sign,0,3.319,3.858,.015,10)
        turn('buff',x+.118*sign,0,3.837,3.872,.024,6)
    d.box('iron',x,0,3.806,.292,.074,.032,True)
    turn('iron',x,0,3.319,3.883,.024)
    d.pipe('buff',[(x+.074*cos(i*tau/12),.074*sin(i*tau/12),3.332+i*.462/120)
                   for i in range(121)],.016,True,6)
