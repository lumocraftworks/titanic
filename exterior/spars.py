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
    def stay(high,x,u,level,section,radius=.022):
        attach=Parts(batches,'StayFeet',section,(x,u,deck(x,u,level)))
        nav['obstacles'].append(['W' if u<0 else level,u-.14,u+.14,x-.098,x+.098])
        attach.box('iron',0,0,-.015,.196,.282,.083)
        attach.rod('iron',(0,0,.043),(0,0,.229),.048,n=6)
        low=(x,-u,attach.origin.z+.207)
        d.rod('iron',high,low,radius,n=5)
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
        return low
    # Read, Standing Rigging figs 11-16. Three lower shrouds per side.
    for (x,first,pitch),s,level,section in zip(q.shrouds62,(start,q.mainmast),('W','C'),('well','stern')):
        for sign in (-1,1):
            upper=axis(s,23)
            feet=[]
            ladder=Parts(batches,'Ratlines',section,(0,0,0))
            for i in range(3):
                st=first+i*pitch
                eye=(sign*.46,upper[1]-(i-1)*.084,23)
                d.rod('iron',upper,eye,.052)
                feet.append((stay(eye,sign*x,st,level,section),eye))
            for j in range(1,77):
                t=j/77
                if t>.93:break
                a,b=[tuple(u+t*(v-u) for u,v in zip(low,high)) for low,high in feet[1:]]
                ladder.rod('iron',a,b,.012,True,5)
            # Pin rail between the two after chainplates. Return the hoist
            # to the same side of the mast as its lead block, clear of the shaft.
            low=feet[1][0]
            rail=Parts(batches,'BelayingRail',section,(low[0],-low[1],low[2]))
            for j in (0,1):
                rail.rod('iron',(0,-pitch*j,0),(0,-pitch*j,.83),.028)
            rail.box('deck',0,-pitch/2,.79,.15,pitch+.12,.06)
            for i in range(5):
                Y=-pitch*(i+.5)/5
                rail.rod('buff',(0,Y,.67),(0,Y,.98),.017,True)
                rail.rod('deck',(0,Y,.9),(0,Y,1),.029,True)
            p=(low[0],low[1]-pitch*.5,low[2]+.89)
            if sign==1:d.rod('iron',(.14,axis(s,top-4)[1],top-4),p,.011,n=5)
            # Give the existing starboard hoist a sheave and a return fall.
            if sign==1:
                head=(.256,axis(s,top-4)[1],top-4)
                runner=Parts(batches,'Halyard',section,(0,0,0))
                runner.rod('iron',(.14,head[1],head[2]),(.256,head[1],head[2]),.028,True)
                runner.rod('port',(head[0],head[1]-.025,head[2]),(head[0],head[1]+.025,head[2]),.116,True,14)
                runner.rod('iron',(.372,head[1],head[2]),(p[0],p[1]-.12,p[2]),.011,n=5)
                runner.pipe('iron',[(.256+.116*cos(j*tau/16),head[1],head[2]+.116*sin(j*tau/16)) for j in range(9)],.011,True,6)
                for j in (-1,1):
                    y=head[1]+.038*j
                    runner.box('deck',head[0],y,head[2]-.104,.159,.023,.217,True)
                    runner.rod('iron',head,(head[0],y+.026*j,head[2]),.028,True)
                # Finish the two falls on the central pin of the existing rail.
                knot=Parts(batches,'Detail.Belay79',section,(0,0,0))
                X,Y,H=p
                knot.pipe('deck',[(X,Y,H),(X+.047,Y,H-.06),
                   (X,Y+.046,H-.012),(X-.047,Y,H+.045),(X,Y-.046,H+.071),
                   (X+.047,Y,H+.044),(X+.047,Y-.12,H-.36)],.01,True,6)
                knot.pipe('deck',[(X,Y-.12,H),(X-.048,Y-.12,H+.063)],.01,True,6)
                for j in range(3):
                    runner.pipe('deck',[(p[0]+.048*cos(i*tau/18),p[1]-.12+.13*sin(i*tau/18),p[2]-.15+j*.021-.213*cos(i*tau/18)) for i in range(19)],.01,True,5)
            # Paired lower forestays, then separate middle and upper backstays.
            if s==start:
                stay(upper,sign*.09,-18.16,'B','bow')
                for z,u in [(33,12.23),(43,10.87)]:
                    stay(axis(s,z),sign*12.54,u,'W','well',.016)
            else:
                stay(upper,sign*.38,165.07,'T','after')
                for z,u in [(33,188.12),(43,189.41)]:
                    stay(axis(s,z),sign*13.12,u,'C','stern',.016)
    for z,u,r in [(33,-36.98,.017),(43,-37.54,.012)]:
        stay(axis(start,z),0,u,'B','bow',r)
    for z,u in [(33,153.1),(43,137.1)]:
        d.rod('iron',axis(q.mainmast,z),(0,-u,deck(0,u,'T')+2.95),.016 if z==33 else .012,n=5)
    # Read fig 17, mainmast upper collar to the poop under the docking bridge.
    from mathutils import Vector
    foot=217.25
    lower=Vector((0,-foot,deck(0,foot,'P')+.176))
    high=Vector(axis(q.mainmast,43))
    jack=Parts(batches,'AftJackstay','stern',(0,0,0))
    jack.rod('iron',lower,high,.95*.0254/2)
    unit=(high-lower).normalized()
    jack.box('iron',0,-foot,lower.z-.19,.28,.36,.062,True)
    jack.rod('iron',lower-Vector((0,0,.14)),lower,.061,True)
    jack.rod('port',lower-Vector((.12,0,0)),lower+Vector((.12,0,0)),.038,True)
    for hand in (-1,1):
        jack.rod('iron',lower+Vector((.079*hand,0,0)),lower+.18*unit,.023,True)
        for offset in (-.12,.12):
            jack.rod('port',(.097*hand,offset-foot,lower.z-.132),(.097*hand,offset-foot,lower.z-.102),.018,True,6)
    for a,b,r in [(.16,.31,.029),(.31,.39,.048),(.39,.79,.039),(.79,.87,.048),(.87,.98,.025)]:
        jack.rod('port',lower+unit*a,lower+unit*b,r,True)
    nav['obstacles'].append(['P',215.61,foot+.18,-.14,.14])
    from wireless62 import antenna
    antenna(q,batches,deck,axis)
