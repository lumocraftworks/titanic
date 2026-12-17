"""Auxiliary condensing and fresh-water plant. See study 50."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

IN=.0254

def build(q,nav,batches):
    regs=nav['aux50']=[]
    K,L,M=q.plant['limits']
    centre=q.plant['turbine']
    def unit(name,x,s,w,length,z=0,**spec):
        if name in ('Quiggin','EvaporatorFeed','OilCooler','CoolerPump'):z=1.36
        regs.append([name,x,s,w,length,z,spec])
        if z<2.1:nav['obstacles'].append(['ER',s-length/2,s+length/2,x-w/2,x+w/2])
        return Parts(batches,name,zone(s),(x,s,q.levels['ER']+z))
    def cover(d,x,y,h,r,side=1):
        # Inspection flange in a vertical plane.
        for u,v,R,m in [(0,.075,r,'iron'),(.075,.13,r*.84,'port')]:
            d.rod(m,(x+u*side,y,h),(x+v*side,y,h),R,True,24)
        for i in range(12):
            t=i*tau/12
            Y=y+.91*r*cos(t)
            H=h+.91*r*sin(t)
            d.rod('buff',(x+side*.074,Y,H),(x+side*.106,Y,H),.018,True,6)
    def cylinder(d,x,y,z,r,h):
        d.rod('iron',(x,y,z),(x,y,z+h),r,True,24)
        for v in (z,z+h*.5,z+h-.055):
            d.rod('port',(x,y,v),(x,y,v+.055),r+.031,True,24)
    def drive(d,x,y,r,stroke):
        cylinder(d,x,y,.09,r,.52)
        for j in [-1,1]:
            d.rod('iron',(x+j*r*.84,y,.6),(x+j*r*.84,y,.79+stroke),.023,True)
        d.rod('buff',(x,y,.6),(x,y,.8+stroke),.045,True,12)
        cylinder(d,x,y,.79+stroke,.154,.17+stroke)
    # Starboard forward wing, beside the auxiliary condenser.
    d=unit('AuxCondenser',7.42,121.58,3.08,2.26,surface_ft2=3600)
    d.box('iron',0,0,0,3.05,2.16,.16,True)
    profile=[(.24,.23),(.65,.52),(1.5,.89),(2.16,1.02),(2.82,.86),(3.2,.43),(3.25,.08)]
    contour=profile+[(h,-r) for h,r in reversed(profile)]
    d.sweep('port',[[(x,y,h) for h,y in contour] for x in [-1.36,1.36]],True)
    for x in [-1.36,-.68,0,.68,1.36]:
        d.pipe('iron',[(x,y,h) for h,y in contour+contour[:1]],.047,True)
    for x in [-1.04,1.04]:
        d.box('iron',x,0,.16,.14,1.54,1.16,True)
    for h in [1.33,2.49]:cover(d,-1.36,0,h,.48,-1)
    d=unit('AuxAir',5.17,122.38,1.19,1.12,bore=17,stroke=15,steam=10)
    d.box('port',0,0,0,1.13,1.08,.1,True)
    for x in [-.29,.29]:
        cylinder(d,x,0,.1,17*IN/2+.025,.59)
        d.rod('buff',(x,0,.69),(x,0,1.16),.032,True,12)
    d.box('iron',0,0,1.16,.74,.13,.09,True)
    cylinder(d,0,0,1.25,10*IN/2+.03,.58)
    d.pipe('buff',[(0,0,1.83),(0,0,2.16),(.98,0,2.16)],.047,True,12)
    d=unit('AuxCirculator',5.445,120.91,.86,1.27,inlet=12,steam=8,stroke=9)
    d.box('port',0,0,0,.83,1.23,.11,True)
    d.rod('buff',(-.25,.12,.62),(.25,.12,.62),.454,True,24)
    cover(d,-.25,.12,.62,.465,-1)
    d.pipe('iron',[(0,.12,.82),(0,.12,1.5),(.81,.12,1.5)],.17,True,16)
    drive(d,0,-.4,.162,9*IN)
    # The two heating stages are high enough to clear the existing K route.
    d=unit('SurfaceHeater',-6.89,K+1.36,4.06,1.62,2.53)
    d.rod('iron',(-1.85,0,1),(1.85,0,1),.69,True,32)
    for j in (-1,1):
        cover(d,j*1.85,0,1,.77,j)
        for x in [j*1.14,j*1.63]:
            d.rod('port',(x-.06,0,1),(x+.06,0,1),.73,True,24)
            d.box('port',x,.44,.25,.13,1.32,.18,True)
    d=unit('ContactHeater',0,K+1.26,2.44,1.76,5.46)
    cylinder(d,0,0,0,.81,2.17)
    for j in [-1,1]:
        d.box('iron',j*.57,.58,-.11,.18,1.21,.17,True)
        d.pipe('iron',[(j*.58,0,.64),(j*1.14,0,.64),(j*1.14,0,-.47),
                       (j*2.52,0,-.47),(j*2.52,0,-2.22)],.124,True,14)
    # Three independent evaporators, with removable heater fronts, common
    # feed and separate vapour branches. Local lines stop at the manifold.
    for i in range(3):
        x=5.43+1.43*i
        d=unit('Quiggin',x,157.29,1.42,1.79,tons_per_day=60)
        d.box('port',0,0,0,1.38,1.46,.16,True)
        cylinder(d,0,0,.16,.649,2.34)
        cylinder(d,0,0,2.5,.342,.29)
        for j in [-1,1]:
            h=1.24+j*.45
            d.box('iron',0,.6,h-.32,.9,.17,.64,True)
            d.box('port',0,.703,h-.257,.79,.076,.514,True)
            for k in [-1,1]:
                for m in range(-2,3):
                    d.rod('buff',(m*.164,.741,h+k*.22),(m*.164,.786,h+k*.22),.026,True,6)
        d.rod('iron',(0,0,2.79),(0,0,3.32),.118,True,16)
        d.rod('buff',(0,0,2.9),(0,0,2.988),.169,True,16)
        d.pipe('buff',[(0,-.51,.48),(0,-.79,.48),(0,-.79,1.86)],.052,True)
        if i==0:cover(d,-.55,0,1.29,.38,-1)
    # Study 118. Keep the full cylinder envelopes inside the frame toes.
    # The two feed drives are in tandem on one narrow soleplate.
    def anchors(d,u,v):
        for i in (-1,1):
            for j in (-1,1):
                x,y=i*u,j*v
                d.rod('port',(x,y,.12),(x,y,.128),.029,True,12)
                d.rod('buff',(x,y,.128),(x,y,.153),.021,True,6)
    feed=9.27
    d=unit('EvaporatorFeed',feed,157.29,.52,1.58)
    d.box('iron',0,0,0,.52,1.54,.12,True)
    anchors(d,.204,.691)
    for j in [-1,1]:drive(d,0,j*.34,.18,.41)
    d.pipe('buff',[(0,-.34,1.62),(0,-.79,1.62),(0,-.79,1.86),(5.43-feed,-.79,1.86)],.058,True,12)
    d.rod('iron',(5.43-feed,0,3.32),(8.29-feed,0,3.32),.179,True,16)
    # Two coolers on the opposite wing with a small water pump.
    for x in [-6.57,-8.17]:
        d=unit('OilCooler',x,157.29,1.31,1.66)
        d.box('port',0,0,0,1.27,1.62,.14,True)
        cylinder(d,0,0,.14,.54,2.06)
        for j in [-1,1]:
            h=1.18+j*.68
            d.pipe('buff',[(0,.42,h),(0,.7,h),(-.8,.7,h)],.085,True,12)
            d.pipe('buff',[(0,.7,h),(.8,.7,h)],.085,True,12)
        cover(d,.48,0,1.2,.31)
    d=unit('CoolerPump',-9.18,157.29,.63,1.41)
    d.box('port',0,0,0,.63,1.38,.12,True)
    anchors(d,.242,.607)
    drive(d,0,0,.223,.47)
    # Land the bend on the low cooler manifold at x -8.97.
    d.pipe('iron',[(0,0,.46),(0,.59,.5),(.08,.7,.5),(.21,.7,.5)],.085,True,12)
    d.rod('port',(.18,.7,.5),(.24,.7,.5),.119,True,16)
    # Bridge the wing shaft bearings. Keep the inspection aisle inboard.
    for hand in (-1,1):
        d=Parts(batches,'PumpFlat',zone(centre),(hand*7.34,centre,q.levels['ER']))
        for a,b,width in [(142.92,146.18,4.875),(146.18,153.86,1.31),(153.86,158.16,4.875)]:
            x=hand*(4.67+width/2-7.34)
            d.box('iron',x,centre-(a+b)/2,1.24,width,b-a,.12,True)

        # Study 114. Paired stanchions carry each transverse beam over the
        # wing shaft. Keep rows off the bearing stools and inlet branches.
        frame=Parts(batches,'FlatSeat114',zone(centre),(0,0,q.levels['ER']))
        tank=q.keel+q.plant['tank']-q.levels['ER']
        for station in (143.32,145.8,146.65,148.39,150.01,151.63,153.48,154.45,156.17,157.48):
            wide=station<146.18 or station>153.86
            outer=9.50 if wide else 5.97
            y=-station
            for z,w,h in [(1.07,.16,.023),(1.093,.044,.124),(1.217,.16,.023)]:
                frame.box('iron',hand*(4.68+outer)/2,y,z,outer-4.68,w,h,True)
            # Study 128. Keep the first post clear of the wider line shaft.
            inner=4.79 if station==143.32 else 4.81
            for offset in ((inner,5.86,7.32,9.12) if wide else (inner,5.86)):
                x=hand*offset
                frame.box('port',x,y,tank,.21,.31,.055,True)
                frame.box('port',x,y,tank+.055,.094,.115,1.03-tank-.055,True)
                frame.box('port',x,y,1.03,.19,.155,.04,True)
                for i in (-1,1):
                    for j in (-1,1):
                        U,V=x+i*.069,y+j*.112
                        frame.rod('iron',(U,V,tank+.055),(U,V,tank+.084),.018,True,6)
