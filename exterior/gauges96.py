"""Firing-floor pressure and level fittings. Seated dimensions in study 96."""
from math import sin,cos,tau


def instruments(face,receiver):
    d=face('Pressure96')
    x=-1.992
    z=2.173
    # Bracket against the boiler plate. Keep the cleaning doors accessible.
    d.box('iron',x,.062,z-.108,.105,.146,.216,True)
    for mat,a,b,r in [('port',.108,.166,.171),('buff',.166,.186,.182),('chalk',.186,.19,.154)]:
        d.rod(mat,(x,a,z),(x,b,z),r,True,28)
    for i in range(-10,11):
        angle=i*.228
        def point(r):return (x+r*sin(angle),.194,z+r*cos(angle))
        d.rod('iron',point(.101 if i%5==0 else .119),point(.138),.0045,True,5)
    d.rod('iron',(x,.191,z),(x,.208,z),.018,True,10)
    d.rod('port',(x,.202,z),(x-.08,.202,z-.07),.007,True)
    d.pipe('buff',[(x,.134,2.016),(x,.134,1.816),(x+.04,.134,1.776),
                   (x+.096,.134,1.776),(x+.096,-.016,1.776)],.014,True)
    d.rod('port',(x,.134,1.873),(x,.134,1.938),.034,True,6)
    d.rod('iron',(x,.134,1.908),(x-.105,.134,1.908),.013,True)

    # Standpipe and protected gauge tube outside the cleaning panels.
    d=face('Level96')
    u=1.943
    d.rod('iron',(u,.067,2.427),(u,.067,3.509),.037,True,12)
    d.rod('buff',(u,-.02,2.46),(u,.071,2.46),.024,True)
    d.pipe('buff',[(u,.067,3.477),(u,.122,3.477),(u-.05,.16,3.477),
                   (1.19,.16,3.477),(1.13,.099,3.477),(1.13,-.02,3.477)],.019,True)
    for h in [2.627,3.289]:
        d.rod('port',(u,.054,h),(u,.205,h),.047,True,12)
        d.rod('buff',(u,.146,h-.063),(u,.146,h+.063),.042,True,6)
        d.rod('iron',(u,.204,h),(u+.142,.204,h),.014,True)
    d.rod('chalk',(u,.146,2.685),(u,.146,3.23),.019,True,10)
    for i in [-1,1]:
        d.rod('iron',(u+i*.031,.16,2.66),(u+i*.031,.16,3.258),.007,True,6)
    d.rod('buff',(u,.146,2.334),(u,.146,2.584),.014,True)
    d.rod('port',(u,.146,2.47),(u+.094,.146,2.47),.014,True)

    if not receiver:return
    # One unlit order receiver per firing aisle, distinct from firing timers.
    d=face('Order96')
    h=3.406
    d.box('iron',0,.107,h-.145,.144,.142,.29,True)
    for m,r,a,b in [('port',.238,.132,.195),('buff',.247,.195,.216),('iron',.227,.216,.22)]:
        d.rod(m,(0,a,h),(0,b,h),r,True,28)
    for i in [-1,0,1]:
        d.rod('port',(.127*i,.219,h),(.127*i,.228,h),.059,True,16)
        d.rod('chalk',(.127*i,.228,h),(.127*i,.232,h),.047,True,16)
    for i in range(8):
        X=.201*sin(i*tau/8)
        H=h+.201*cos(i*tau/8)
        d.rod('buff',(X,.22,H),(X,.231,H),.009,True,6)
