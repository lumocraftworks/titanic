"""Firing-floor pressure and level fittings. Seated dimensions in study 96."""
from math import sin,cos,tau
from mathutils import Vector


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
    # Shipbuilder, June 1911, fig. 69 (right). Preserve the 3.653 m
    # upper limit below the feed header. Opening angles and scale fitted.
    d=face('Order96')
    # Below the central steam branch on forward firing faces. Keep
    # every lower gland above the lift-out smokebox cover.
    drop=.134 if d.axis.x>0 else 0
    d.origin+=Vector((0,0,-drop))
    # Seat the two rear edges against the inclined smokebox shoulder.
    shoe=[]
    for z in [3.342,3.566]:
        y=.158-(z-drop-3.1)*.091/.56-.0005
        shoe.append([(-.074,y,z),(.074,y,z),(.074,.161,z),(-.074,.161,z)])
    d.sweep('iron',shoe,True)
    shell=[(-.100,.161),(.100,.161),(.100,.170),(0,.220),(-.100,.170)]
    d.sweep('port',[[(x,y,z) for x,y in shell] for z in (3.318,3.653)],True)
    # Rectangular order glasses recessed in two angled banks. One
    # command appears on both sides. No order assumed for this visit.
    for hand in (-1,1):
        def panel(u,v,z):
            return (hand*.050+.894427*u+hand*.447214*v,.195-hand*.447214*u+.894427*v,z)
        for i in range(4):
            h=3.611-.080*i
            def corners(a,b,v):
                return [panel(u,v,h+t) for u,t in [(-a,b),(a,b),(a,-b),(-a,-b)]]
            p=corners(.046,.034,0)+corners(.046,.034,.009)+corners(.035,.020,.009)+corners(.035,.020,.006)
            # Open-backed bezel. Leave the actual face below the lip.
            rings=[]
            for j in (0,4,8):
                for k in range(4):
                    u=j+k
                    v=j+(k+1)%4
                    rings.append((u,v,v+4,u+4))
            d.add('iron',p,rings,True)
            d.add('chalk',p[12:],[(0,1,2,3)],True)
            for u in [-.029,.029]:
                for t in [-.027,.027]:
                    # Rounded heads merge into the rim without hidden backs.
                    cap=[panel(u+.0034*cos(k*tau/6),.009,h+t-.0034*sin(k*tau/6)) for k in range(6)]
                    d.add('buff',cap+[panel(u,.012,h+t)],[(k,(k+1)%6,6) for k in range(6)],True)
        for h in (3.398,3.555):
            d.rod('iron',(hand*.102,.161,h),(hand*.102,.174,h),.014,True,6)
            d.rod('buff',(hand*.102,.174,h),(hand*.102,.179,h),.005,True,5)
    d.box('iron',0,.159,3.315,.17,.042,.003,True)
    d.box('iron',0,.160,3.245,.178,.045,.070,True)
    d.box('port',0,.205,3.265,.114,.004,.033,True)
    for x in [-.078,0,.078]:
        for h in (3.254,3.306):
            d.rod('buff',(x,.205,h),(x,.210,h),.005,True,5)
    d.rod('port',(-.089,.187,3.280),(-.126,.187,3.280),.016,True,6)
    d.rod('iron',(0,.182,3.245),(0,.182,3.221),.021,True,6)
    d.rod('port',(0,.182,3.221),(0,.182,3.197),.015,True,8)
