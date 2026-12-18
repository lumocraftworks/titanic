"""After end of the covered third-class promenade. See study 362."""
from math import cos, sin, tau
from fore361 import FRONT
from forward299 import HALF, height

JOIN=14.72
FACE=11.22-.085/2
LIGHT=15.30
PANEL=12.39

def extension(q,nav,floor):
    # Retain the E landing stop. Its port passage and the racquets
    # landing already provide part of the pitched deck above them.
    start=q.lower['afterPair'][2]
    c,w=q.passage['centre'],q.passage['width']
    floor(-11.22,c-w/2,start,FRONT)
    floor(c+w/2,3.32,start,FRONT)
    floor(3.32,5.95,start,15.4)
    floor(5.95,11.22,start,FRONT)
    nav['shelter362']=[start,FRONT,FACE,LIGHT]

def reveals(q,skin,register,sheer,deck,absolute):
    # Terminate against the existing 24-sided Port244 lip. The D shell
    # marks have different diameters. Do not duplicate the hull cut or pane.
    for k,key in [(-1,'port'),(1,'starboard')]:
        [(h,d)]=[(h,d) for s,h,d in register[key]['ports']
                 if s==LIGHT and -4.7<sheer(s)+h<-4.6]
        z=sheer(LIGHT)+h
        lip=1.14*.383*d
        x=k*FACE
        rows=[]
        for i in range(24):
            u,v=cos(i*tau/24),sin(i*tau/24)
            m=max(abs(u),abs(v))
            s=LIGHT+u/m*((FRONT-HALF-LIGHT) if u>0 else (LIGHT-JOIN))
            bottom=deck(x,s,'U')
            if s>q.lower['afterPair'][2]:bottom+=height(q,s)-q.levels['U']
            top=deck(x,s,'C')-.11
            edge=(x,s,bottom-.004+(top-bottom+.008)*(.5+.5*v/m))
            collar=(k*(skin.x(LIGHT+lip*u,z+lip*v)-.036),LIGHT+lip*u,z+lip*v)
            # Keep a short circular throat near the steel. A long cone
            # to the old promenade lining exaggerated the diameter.
            def ring(r,depth):
                return (k*(PANEL-depth),LIGHT+r*u,z+r*v)
            def reveal(at,width,high):
                point=(k*at,LIGHT+width*u/m,z+high*v/m)
                assert at+.055<skin.x(point[1],point[2]),point
                return point
            rows.append([collar,ring(.185,0),ring(.193,.015),ring(.22,.015),
                         ring(.225,0),reveal(PANEL,.291,.315),
                         reveal(FACE+.025,.377,.385),reveal(FACE,.395,.403),edge])
        materials=('chalk','iron','buff','iron','chalk','chalk','chalk','chalk')
        for a,b in zip(rows[-1:]+rows[:-1],rows):
            for j,material in enumerate(materials):
                absolute(material,[a[j],a[j+1],b[j+1],b[j]][::k])
