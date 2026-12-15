"""Exterior attachments on the raked funnel shells."""
from math import sin,cos,tau,sqrt,pi
from fittings import Parts

def attachments(batches,section,no,u,bottom,center,band,pt):
    d=Parts(batches,'Funnel.%d'%no,section,(0,u,bottom))
    def ring(theta,z,f):
        x,s,h=pt(theta,z,f)
        return x,u-s,h-bottom
    for z,r in [(center-.087,.091),(band,.068),(bottom+.27,.095)]:
        d.pipe('iron' if z>bottom+1 else 'buff',[ring(tau*i/48,z,1.01) for i in range(49)],r,n=6)
    # Use actual band coordinates for the upper ends of the trial stays.
    fore,aft,half=[(29,48,6.75),(63,79.85,3.12),(100.3,116.25,3),(136.7,150.4,2.98)][no-1]
    for side in [-1,1]:
        for end,angle in [(fore,2.12),(aft,1.02)]:
            a=side*angle
            eye=ring(a,band,1.065)
            d.rod('iron',ring(a,band,1),eye,.092)
            d.rod('iron',eye,(side*half,u-end,.12),.028,n=5)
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
            for x,h in [(-.29,.63),(0,.85),(.29,.74)]:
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
