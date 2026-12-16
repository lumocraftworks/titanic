"""Profile intercepts and truck elevations use the fixed B datum, independent of loading."""
from math import cos,sin,tau
from fittings import Parts

def spars(q,batches,deck,nav):
    top=q.masthead
    start=q.foremast
    def axis(s,h):
        return (0,-s-h*q.mastRake,h)
    for s,sec,base in [(start,'bow',0),(q.mainmast,'after',-3.9)]:
        d=Parts(batches,'Spar',sec,(0,0,0))
        d.sweep('buff', [[(r*cos(i*tau/24),axis(s,h)[1]+r*sin(i*tau/24),h)
                          for i in range(24)] for h,r in [(base,.48),(20,.36),(33,.23),(top,.105)]])
        for h,r in [(base+.3,.56),(12,.45),(23,.38),(33,.31),(43,.22),(top-.14,.145)]:
            d.rod('iron',axis(s,h-.068),axis(s,h+.068),r,n=16)
        # Narrow ladder along the upper heel of the mast.
        for x in [-.207,.207]:
            d.rod('iron',(x,axis(s,24)[1]+.36,24),(x,axis(s,33)[1]+.25,33),.023,True)
        for k in range(30):
            h=24+k*.30
            y=axis(s,h)[1]+.36-.11*k/30
            d.rod('iron',(-.21,y,h),(.21,y,h),.017,True,5)
    d=Parts(batches,'ForeRig','bow',(0,0,0))
    d.rod('iron',axis(start,.05),axis(start,.45),.598,n=20)
    # Single heavy boom shipped upright on the aft face. Heel and mast bands.
    def boom(z):
        return (0,axis(start,z)[1]-.79,z)
    heel=q.derrickHeel
    # The heel pin stands on a tapered stool between the two steam winches.
    foot=boom(heel)[1]
    bed=deck(0,-foot,'B')
    d.sweep('iron',[[(r*cos(i*tau/16),foot+r*sin(i*tau/16),h)
                     for i in range(16)] for h,r in [(bed-.02,.145),(heel-.55,.145),(heel-.2,.09)]])
    d.rod('iron',(0,foot,heel-.24),(0,foot,heel),.072)
    d.rod('buff',boom(heel),boom(22.61),.151,n=16)
    for h in [heel+.15,5.4,13.85,22.3]:
        d.rod('iron',axis(start,h),boom(h),.091)
        d.rod('iron',boom(h-.115),boom(h+.115),.192,n=14)
    for h in [heel,22.63]:
        y=boom(h)[1]
        d.rod('iron',(-.236,y,h),(.236,y,h),.175,n=16)
    for x in [-.18,.18]:
        d.rod('iron',(x,boom(heel)[1]-.18,heel),(x,boom(22.63)[1]-.18,22.63),.019)
        d.rod('iron',(x,boom(22.63)[1]-.18,22.63),axis(start,33),.022)
    # Pin and cheek at each upright boom sheave.
    for j in [-1,1]:
        for h in [heel,22.63]:
            b=boom(h)
            d.rod('port',(j*.181,b[1],h),(j*.242,b[1],h),.069,True,10)
            d.rod('iron',(j*.242,b[1],h),(j*.261,b[1],h),.047,True,6)
    # Open lookout station with a forward bulwark, knees and bell.
    z=q.water+90*.3048
    Y=axis(start,z)[1]+.72
    d.rod('deck',(0,Y,z-.105),(0,Y,z),.908,n=28)
    for x in [-.57,.57]:
        d.rod('iron',axis(start,z-1.13),(x,Y+.42,z-.06),.052)
    def arc(h,r):
        return [(r*cos(i*tau/32),Y+r*sin(i*tau/32),z+h) for i in range(-6,23)]
    lower=arc(-.08,.91)
    upper=arc(1.12,.99)
    n=len(lower)
    d.add('chalk',lower+upper,[(i,i+1,i+n+1,i+n) for i in range(n-1)])
    d.pipe('deck',upper,.042)
    for i in range(0,n,4):
        d.rod('iron',lower[i],upper[i],.024,True)
    d.rod('iron',axis(start,z+1.92),(0,Y+.5,z+1.92),.037)
    d.sweep('buff',[[(r*cos(i*tau/18),Y+.45+r*sin(i*tau/18),z+h) for i in range(18)]
                    for h,r in [(1.56,.19),(1.6,.18),(1.73,.12),(1.84,.115),(1.9,.042)]])
    d.rod('iron',(0,Y+.45,z+1.32),(0,Y+.45,z+1.58),.016,True)
    def stay(high,x,u,level,section):
        attach=Parts(batches,'StayFeet',section,(x,u,deck(x,u,level)))
        nav['obstacles'].append(['W' if u<0 else level,u-.14,u+.14,x-.098,x+.098])
        attach.box('iron',0,0,-.015,.196,.282,.083)
        attach.rod('iron',(0,0,.043),(0,0,.229),.048,n=6)
        low=(x,-u,attach.origin.z+.207)
        d.rod('iron',high,low,.022,n=5)
        def point(t):return tuple((a-b)*t for a,b in zip(high,low))
        def collar(t):
            a,b,c=point(t)
            return a,b,c+.207
        # Fork and pin align with the actual stay, independent of stay length.
        from mathutils import Vector
        direction=Vector(point(1)).normalized()
        sideways=direction.cross(Vector((0,0,1))).normalized()
        pin=Vector(collar(0))
        attach.rod('port',pin-sideways*.086,pin+sideways*.086,.033,True)
        for j in [-1,1]:
            attach.rod('iron',pin+sideways*.058*j,pin+direction*.19,.022,True)
            tip=pin+sideways*.086*j
            attach.rod('iron',tip,tip+sideways*.016*j,.048,True,8)
            attach.rod('port',tip+sideways*.016*j,tip+sideways*.035*j,.041,True,6)
            for k in [-1,1]:
                attach.rod('port',(.065*j,.103*k,.061),(.065*j,.103*k,.09),.021,True,6)
        for a,b,r in [(.16,.33,.031),(.33,.42,.055),(.42,.83,.043),(.83,.91,.055)]:
            attach.rod('port',pin+a*direction,pin+b*direction,r,True,6)
    for x,s in [(-9.9,-2),(9.9,-2),(0,-35),(-11.4,14),(11.4,14)]:
        if s==-35:
            # Take the forestay beyond the centre well.
            s=-37.22
        stay(axis(start,23),x,s,'B' if s<0 else 'W','bow' if s<0 else 'well')
    for sign in [-1,1]:
        for s,x,u,level,section in [(start,9.42,25.55,'T','bridge'),(q.mainmast,8,208,'P','stern'),(q.mainmast,9.7,167,'T','after')]:
            stay(axis(s,33),x*sign,u,level,section)
    # Four suspended aerial conductors. Spreader centres and sag are provisional.
    a,b=axis(start,top-4)[1]-4,axis(q.mainmast,top-4)[1]+4
    for y,s in [(a,start),(b,q.mainmast)]:
        d.rod('deck',(-3.048,y,top-4.5),(3.048,y,top-4.5),.059)
        for x in [-2.95,2.95]:
            d.rod('iron',axis(s,top-4),(x,y,top-4.5),.021,n=5)
        # Halyard block and cheeks at the mast attachment.
        P=axis(s,top-4)
        d.rod('iron',(-.12,P[1],P[2]),(.12,P[1],P[2]),.17,n=12)
        for sign in [-1,1]:
            d.rod('iron',(sign*.11,P[1],P[2]),(sign*.145,P[1],P[2]),.203,n=12)
    end,feed,sag=q.aerial
    def height(y):
        t=(y-a)/(b-a)
        return top-4.5-4*sag*t*(1-t)
    tap=(a-1.524-end)/2
    feed_z=deck(0,feed,'T')+3.07
    lead=Parts(batches,'Wireless','bridge',(0,0,0))
    lead.rod('iron',(0,-feed,feed_z-.05),(0,-feed,feed_z+.47),.108,n=12)
    for i in range(4):
        h=feed_z+.14+.079*i
        lead.rod('chalk',(0,-feed,h),(0,-feed,h+.042),.152,True,12)
    for x in [-3.048,-1.2192,1.2192,3.048]:
        # Split at the actual T and the after insulator, with a supporting tail.
        for u,v in [(a-1.524,tap),(tap,-end),(-end-1.524,b)]:
            d.pipe('iron',[(x,y,height(y)) for y in [u+(v-u)*i/12 for i in range(13)]],.015,n=4)
        for y in [a,-end]:
            d.rod('iron',(x,y,height(y)),(x,y-1.524,height(y-1.524)),.034,n=6)
            for shift in [.09,1.43]:
                u=y-shift
                d.rod('port',(x,u,height(u)),(x,u-.105,height(u-.105)),.069,n=8)
        d.rod('iron',(x,tap,height(tap)),(0,-feed,feed_z+.46),.013,n=5)
