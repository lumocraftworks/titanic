"""Main station direct-coupled engines. Comparative dimensions in study 123."""
from math import sin,cos,tau
from fittings import Parts

def engine(dynamo):
    # Positive local X aft on both sides. The generator axis is fixed by
    # the existing main yoke, 1.36 above the inspection floor.
    t=Parts(dynamo.batches,'Allen123',dynamo.section,dynamo.origin,(0,1))
    shaft=1.36
    def axle(a,b,r,m='iron',dy=0,dz=0,n=24):
        t.rod(m,(a,dy,shaft+dz),(b,dy,shaft+dz),r,True,n)
    # Shaft emerges from the dynamo hub at -.175. Two flange halves.
    axle(-2.49,2.49,.123)
    for a in [-.13,-.062]:
        axle(a,a+.062,.296,'buff')
    for i in range(10):
        a=i*tau/10
        axle(-.152,.022,.022,'iron',.244*cos(a),.244*sin(a),6)
    # Raised crankcase with twin bed rails, bearing bosses and access covers.
    for side in [-1,1]:
        t.box('port',1.28,side*.479,.20,2.45,.21,.128,True)
        for i in range(6):
            x=.19+i*.43
            t.rod('buff',(x,side*.535,.328),(x,side*.535,.36),.025,True,6)
    t.box('iron',1.28,0,.328,2.32,.946,1.51,True)
    axle(.07,.125,.212,'port')
    axle(2.434,2.49,.212,'port')
    t.box('port',1.28,0,1.838,2.41,1.006,.092,True)
    # Static ironwork around the enclosed running gear. Each outer shell
    # carries a wall allowance around the nominal bore, not an exposed bore.
    stroke=13*.0254
    for x,bore in ((.49,20),(1.28,17),(2.07,20)):
        r=bore*.0254/2+.046
        for side in [-1,1]:
            def cover(m,u,z,y,Y,R,n=16):
                t.rod(m,(x+u,side*y,z),(x+u,side*Y,z),R,True,n)
            cover('port',0,shaft,.47,.516,.329,24)
            cover('iron',0,shaft,.516,.55,.245,24)
            for i in range(8):
                angle=i*tau/8
                cover('buff',.287*cos(angle),shaft+.287*sin(angle),.516,.541,.018,6)
            t.pipe('buff',[(x+u,side*y,shaft) for u,y in
                           [(-.115,.55),(-.115,.606),(.115,.606),(.115,.55)]],.014,True)
            t.girder('iron',(x,side*.413,1.93),(x,side*.209,2.43),.102,.146,True)
        def turn(m,z,Z,R,n=24):
            t.rod(m,(x,0,z),(x,0,Z),R,True,n)
        turn('buff',1.93,2.43,.061)
        turn('iron',2.29,2.43,.119)
        turn('port',2.37,2.44,r+.043)
        top=2.44+stroke+.173
        turn('iron',2.44,top,r)
        turn('port',top,top+.067,r+.043)
        turn('iron',top+.067,top+.091,r-.049)
        for i in range(12):
            a=i*tau/12
            u,v=x+r*cos(a),r*sin(a)
            t.rod('buff',(u,v,top+.067),(u,v,top+.101),.019,True,6)
