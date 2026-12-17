"""Exterior attachments on the raked funnel shells."""
from math import sin,cos,tau,sqrt,pi,atan2,hypot,dist
from fittings import Parts

def attachments(batches,section,no,u,bottom,center,band,pt,q,deck,nav):
    d=Parts(batches,'Funnel.%d'%no,section,(0,u,bottom))
    def ring(theta,z,f):
        x,s,h=pt(theta,z,f)
        return x,u-s,h-bottom
    for z,r in [(center-.087,.091),(band,.068),(bottom+.27,.095)]:
        d.pipe('iron' if z>bottom+1 else 'buff',[ring(tau*i/48,z,1.01) for i in range(49)],r,n=6)
    for side in [-1,1]:
        for (end,half,*roof),angle in zip(q.shroudFeet[no-1],[2.84,2.38,1.92,1.45,.98,.52],strict=True):
            x=side*half
            eye=ring(side*angle,band,1.065)
            d.rod('iron',ring(side*angle,band,1),eye,.092)
            base=deck(x,end,'T')+sum(roof)-bottom
            lower=(x,u-end,base+.155)
            def line(t):return tuple(a+t*(b-a) for a,b in zip(lower,eye))
            d.rod('iron',eye,line(.46/(dist(eye,lower))),.016129,n=5)
            d.box('iron',x,u-end,base-.03,.22,.38,.105,True)
            d.rod('iron',(x,u-end,base),lower,.055,True)
            fit=Parts(batches,'Detail.StayPins.%d'%no,section,d.origin)
            fit.rod('iron',(x-.097,u-end,base+.155),(x+.097,u-end,base+.155),.024,True,8)
            for j in [-1,1]:
                for k in [-1,1]:
                    X,Y=x+.074*j,u-end+.142*k
                    fit.rod('port',(X,Y,base+.069),(X,Y,base+.101),.018,True,6)
            # Read fig 19, hemp lanyard through deck eye and served thimble.
            from mathutils import Vector
            origin=Vector(lower)
            unit=(Vector(eye)-origin).normalized()
            across=unit.cross(Vector((0,0,1))).normalized()
            def pos(t,v=0):return origin+t*unit+v*across
            for j in (-1,1):
                for v in (.018,.041):
                    fit.rod('deck',pos(.008,j*v),pos(.335,j*v),.011,True,6)
                fit.rod('iron',pos(.322,j*.056),pos(.47),.018,True,6)
            fit.rod('port',pos(.32,-.062),pos(.32,.062),.034,True)
            for a,b,r in [(.46,.59,.034),(.59,.81,.024),(.8,.85,.031)]:
                fit.rod('iron',pos(a),pos(b),r,True)
            d.rod('port',line(.952),line(.98),.024,True)
            d.rod('iron',line(.978),line(.984),.064,True,6)
            if not roof:nav['obstacles'].append(['T',end-.205,end+.205,x-.135,x+.135])
    if no==1:
        # Fig 18 shows a sagging centreline utility line, with no lower screw.
        jack=Parts(batches,'ForeJackstay',section,d.origin)
        z=6.76
        start=(0,3.785+1.39-z/6,z)
        end=(0,u-(q.foremast+23*q.mastRake)-.35,23-bottom)
        jack.rod('iron',(0,start[1]-1.45,z),start,.036,True)
        jack.pipe('iron',[(0,start[1]+t*(end[1]-start[1]),z+t*(end[2]-z)-3.2*t*(1-t))
                          for t in [j/24 for j in range(25)]],.95*.0254/2,n=6)
    seams(batches,section,no,ring,bottom,center,band,d.origin)
    for side in [-1,1]:
        for i in range(5):
            a=side*(.45+.56*i)
            d.rod('iron',ring(a,center-.09,1),ring(a,center-.09,1.105),.049,True)
            d.rod('iron',ring(a-.03,center-.13,1.09),ring(a+.03,center-.13,1.09),.092,True,10)
    for face in [-1,1]:
        def pos(x,z,gap=.34):
            return x,face*(3.785*sqrt(1-(x/2.896)**2)+gap)-z/6,z
        # The smoke band is inclined with the rim.
        z0=band-bottom+face*.614
        r=(17 if face>0 else 15)*.0127
        end=z0+3.01
        for m,a,b in [('buff',-.15,z0),('iron',z0,end)]:
            d.rod(m,pos(0,a),pos(0,b),r,n=18)
        for z in [1,4.2,7.4,z0,end-.69]:
            d.rod('iron',pos(0,z-.052),pos(0,z+.052),r+.033,True,14)
            d.rod('port',pos(0,z,-.065),pos(0,z),.066,True)
        if face>0:
            top=z0+1.58
            for x in [-.245,.245]:
                d.pipe('iron',[pos(x,-.11,1.27),pos(x,top-.42,1.27),pos(x,top-.15,1.17),
                               pos(x,top,1),pos(x,top,.34)],.034,n=6)
                for z in [1,4.4,7.8,z0-.1]:
                    d.rod('iron',pos(x,z,-.04),pos(x,z,1.27),.027,True)
            for k in range(int(top/.31)):
                z=.18+k*.31
                d.rod('iron',pos(-.25,z,1.27),pos(.25,z,1.27),.018,True,6)
            d.pipe('buff',[pos(.37,-.15,.56),pos(.37,2,.56),pos(.37,2.6,.88),pos(.37,z0,.88)],.054)
            d.rod('iron',pos(-.39,z0,.88),pos(.39,z0,.88),.085)
            valve=Parts(batches,'Detail.Whistle.%d'%no,section,d.origin)
            for X in [-.37,.37]:
                valve.rod('iron',pos(X,z0-.21,.88),pos(X,z0+.04,.88),.076,True)
                valve.rod('iron',pos(X,z0-.21,.96),pos(X,z0-.21,-.03),.029,True)
            for x,h in [(-.29,.63),(0,.85),(.29,.74)]:
                for H in (.19,.33,h-.04):
                    valve.rod('iron',pos(x,z0+H,.88),pos(x,z0+H+.023,.88),.137,True,18)
                valve.rod('buff',pos(x,z0+h,.88),pos(x,z0+h+.096,.88),.033,True,6)
                for a,b,radius,m in [(0,.21,.07,'iron'),(.18,.27,.14,'buff'),(.31,h,.128,'buff'),(h,h+.04,.145,'iron'),(.24,.32,.044,'iron')]:
                    d.rod(m,pos(x,z0+a,.88),pos(x,z0+b,.88),radius,n=12)
        if no==1:
            d.pipe('buff',[pos(1.15,-.15,.2)]+[pos(1.51-.36*cos(pi*i/14),8+.36*sin(pi*i/14),.2)
                    for i in range(15)]+[pos(1.87,-.15,.2)],.084,n=10)
        if no==1 or (no in (2,3) and face>0) or (no==4 and face<0):
            side=-1 if no==1 else 1
            for j in range(2 if no==1 else 1):
                x=side*(.64+j*.42)
                h=8.2-j*.8
                d.pipe('buff',[pos(x,-.12,.21),pos(x,h,.21),pos(x,h+.105,.31),
                               pos(x,h+.105,.45),pos(x,h,.55),pos(x,h-.08,.55)],.045,n=8)
                d.rod('buff',pos(x,-.1,.55),pos(x,h-.26,.55),.056)
                d.rod('iron',pos(x,h-.36,.55),pos(x,h-.19,.55),.115,True,12)
                for z in [2,5,h-.44]:
                    d.rod('port',pos(x,z,-.035),pos(x,z,.57),.025,True)

def seams(batches,section,no,ring,bottom,center,band,origin):
    # Equal radial sectors in plan. Parametric ellipse angles are unequal.
    pitch=.0762
    def at(a,z,f=1):
        # Rest the head against the actual 48-sided shell.
        step=tau/48
        return ring(a,z,f*cos(step/2)/cos(a%step-step/2))
    d=Parts(batches,'Courses.%d'%no,section,origin)
    def head(a,z):
        m='iron' if z>=band else 'buff'
        v,faces=batches.setdefault((section,m,'FunnelStuds.%d'%no),([],[]))
        n=len(v)
        for da,h,f in [(0,0,1.005),(-.0055,0,.9996),(0,.017,.9996),(.0055,0,.9996),(0,-.017,.9996)]:
            x,y,H=at(a+da,z+h,f)
            v.append((x,y-origin.y,H+origin.z))
        faces.extend((n,n+i,n+i%4+1) for i in range(1,5))
    levels=[center-(center-bottom)*j/5 for j in range(1,6)]
    for i in range(15):
        t=tau*i/15
        a=atan2(24.5*sin(t),19*cos(t))
        for lo,hi,m in [(bottom,band,'buff'),(band,center,'iron')]:
            d.rod(m,at(a,lo),at(a,hi),.008,True,5)
        for k in range(int((center-bottom)/pitch)):
            z=bottom+pitch*k
            if all(abs(z-h)>.063 for h in levels) and abs(z-band)>.095:head(a,z)
    # Arc-length stepping around each elliptical band.
    for z in levels:
        m='iron' if z>=band else 'buff'
        d.pipe(m,[at(tau*i/48,z) for i in range(49)],.013,True,5)
        a=0
        while a<tau-.01:
            for h in [-.034,.034]:head(a,z+h)
            a+=pitch/hypot(2.8956*cos(a),3.7338*sin(a))
