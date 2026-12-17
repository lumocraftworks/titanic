"""C075. Wilson-Pirrie gear. All centres relative to the fitted rudder head."""
from math import sin,cos,tau,hypot,sqrt
from fittings import Parts

def train(part,nav,hand):
    inch=.0254
    # Pitch radii, with the back shaft set high enough to clear the bed.
    small,large,cone,ring=[x*inch/2 for x in (14.25,69.75,24.5,70.5)]
    span=.88
    z=.38+sqrt((small+large)**2-span**2)
    pin=.96
    station=218.17
    crank=station-span
    out=3.87
    p=part('SteeringTrain',0,station)
    d=Parts(p.batches,'Detail.Steering71','stern',p.origin)
    def wheel(label,axis,x,y,h,r,count,width,taper=0):
        # Chevrons across the face. Taper follows the two pitch cones
        # from the outer pitch diameter toward the common apex.
        teeth=Parts(p.batches,'Detail.'+label,'stern',p.origin)
        pitch=tau/count
        def pt(t,f,dr):
            R=(r+dr)*(1+f*taper/r)
            a,b=R*cos(t),R*sin(t)
            return (hand*(x+f),y+a,h+b) if axis else (hand*(x+a),y+b,h+f)
        lo,hi=(-width,0) if taper else (-width/2,width/2)
        if taper:
            # Extend the pitch cone equally either side of the cut face.
            rim=Parts(p.batches,'Detail.Shroud95','stern',p.origin)
            extra=(14.5-11)*inch/(2*hypot(1,taper))
            for start,end in [(lo-extra,lo),(hi,hi+extra)]:
                for i in range(count):
                    rim.sweep('iron',[[pt(t,f,v) for f,v in
                              [(start,-.068),(end,-.068),(end,0),(start,0)]]
                              for t in [i*pitch,(i+1)*pitch]],True)
        for j in range(count):
            rows=[]
            for u,offset in [(lo,0),((lo+hi)/2,.43),(hi,0)]:
                rows.append([pt((j+offset+da)*pitch,u,dr) for da,dr in
                             [(-.29,-.022),(-.16,.017),(.16,.017),(.29,-.022)]])
            teeth.sweep('port',rows,True)
        for j in range(count):
            a=j*pitch;b=a+pitch
            p.sweep('iron',[[pt(t,f,v) for f,v in
                     [(lo,-.092),(hi,-.092),(hi,-.018),(lo,-.018)]] for t in (a,b)],True)
        if r<.4:
            p.sweep('iron',[[pt(j*tau/24,f,-.08) for j in range(24)] for f in (lo,hi)],True)
        else:
            for j in range(8):
                def hub(rad):
                    return pt(j*tau/8,(lo+hi)/2,rad-r)
                p.girder('iron',hub(.07),hub(r-.06),.095,.12,True)
    p.rod('port',(hand*3.48,span,.38),(hand*4.05,span,.38),.073,True)
    p.rod('port',(hand*1.55,0,z),(hand*4.05,0,z),.092,True,16)
    for x in (2.14,3.24):
        d.box('iron',hand*x,0,.125,.21,.25,z-.125,True)
        d.rod('iron',(hand*(x-.14),0,z),(hand*(x+.14),0,z),.15,True,16)
        d.girder('iron',(hand*x,0,z),(hand*x,span-.2,1.43),.12,.13,True)
    wheel('SpurPinion',True,out,span,.38,small,18,9.5*inch)
    wheel('SpurWheel',True,out,0,z,large,87,9.5*inch)
    # Nominal conical face is 11 inches measured along its slope.
    width=11*inch/hypot(ring,cone)
    wheel('BevelPinion',True,pin+ring,0,z,cone,19,width*ring,cone/ring)
    # Local positive axial direction here is down. Reverse the pitch
    # cone by using the top face and increasing the radius below it.
    wheel('BevelWheel',False,pin,0,z-cone*(1-width),ring*(1-width),55,width*cone,-ring/cone)
    u=hand*pin
    p.rod('iron',(u,0,0),(u,0,1.62),.121,True,20)
    p.rod('iron',(u,0,0),(u,0,.37),.245,True,20)
    p.rod('buff',(u,0,1.21),(u,0,1.51),.284,True,32)
    # Final bronze pinion. Match the existing fitted sector pitch.
    for j in range(27):
        a=j*tau/27
        d.rod('buff',(u+.302*cos(a),.302*sin(a),1.22),
              (u+.302*cos(a),.302*sin(a),1.5),.025,True,6)
    nav['obstacles'].extend([['C',216.86,219.10,*sorted([hand*.04,hand*1.91])],
        ['C',216.83,219.1,*sorted([hand*1.91,hand*4.06])]])
    return crank

def tiller(d):
    def arm(a,r,z):return (sin(a)*r,cos(a)*r,z)
    for sign in (-1,1):
        a=sign*18*.019
        d.girder('iron',arm(a,.22,1.69),arm(a,3.34,1.69),.17,.19,True)
        # Heavy spring links, with rods, compression plates and keepers.
        for side in (-1,1):
            def pos(t,h=0,y=0):
                r=2.84+y
                return (sin(a)*r+side*t*cos(a),cos(a)*r-side*t*sin(a),1.69+h)
            d.rod('port',pos(0),pos(.84),.032,True)
            for t in [.16,.74]:
                d.rod('buff',pos(t-.02),pos(t+.02),.135,True,12)
            d.pipe('iron',[pos(.18+.54*j/96,.093*sin(j*tau/12),.093*cos(j*tau/12))
                           for j in range(97)],.023,True,6)
            d.rod('iron',pos(.82),pos(.82,-.34),.07,True)
            d.girder('iron',pos(.82,-.34),arm(a,2.84,1.36),.11,.11,True)
    d.rod('port',arm(-.342,3.17,1.8),arm(.342,3.17,1.8),.065,True,12)
