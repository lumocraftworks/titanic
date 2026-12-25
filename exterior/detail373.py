"""Olympic G10779 and G10780 fittings. Coordinates remain local to each article."""
from math import cos,sin,tau
from fittings import Parts

def nearby(part,kind):
    return Parts(part.batches,'Detail.Second373'+kind,part.section,part.origin,part.axis[:2])

def urn(p,m,x,y,profile,n=6):
    p.sweep(m,[[(x+r*cos(tau*j/n),y+r*sin(tau*j/n),z) for j in range(n)]
               for z,r in profile],True)

def curtain(part,w,d,head=1,post=1.875):
    # X faces the aisle. Tie the gathered curtain towards the pillow, inside
    # the berth footprint. The five folds taper into a short woven band.
    p=nearby(part,'Berth')
    edge=w/2-.027
    for j in (-1,1):
        y=j*(d/2-.027)
        urn(p,'deck',edge,y,[(post-.005,.024),(post+.051,.015),
                             (post+.089,.026),(post+.11,.011)])
        p.rod('buff',(edge,y,2.625),(edge,y,2.715),.026,True,6)
    # Counter-rotate both local axes for the opposite pillow direction.
    def pleat(y,z,span,depth):
        points=[(i/4,1 if i%2==0 else -.45) for i in range(-4,5)]
        points.extend([(1,-1),(-1,-1)])
        return [(edge+head*u*depth,head*(y+span*t),z) for t,u in points]
    p.sweep('chalk',[pleat(*row) for row in [
        (.69,.664,.146,.021),(.79,1.194,.046,.011),(.716,1.60,.105,.020),
        (.562,2.386,.292,.022)]],True)
    p.box('deck',edge,.79*head,1.17,.034,.108,.046,True)
    # Bent hangers wrap the longitudinal rod at the tops of the folds.
    for j in (-2,-1,0,1,2):
        y=head*(.562+.138*j)
        p.pipe('buff',[(edge-.017,y,2.378),(edge-.017,y,2.434),
                       (edge+.017,y,2.434),(edge+.017,y,2.378)],.004,True,4)
    # Low retaining lip on upper tier, stopped short at the foot.
    h=1.648 if post>1.9 else 1.553
    # Shorten the lip beside the 2C trial stack to keep a view of the light.
    run=.72 if abs(part.origin.x+10.62)<.001 and abs(part.origin.y-189.917)<.001 else 1.36
    centre=head*(.901-run/2)
    p.box('deck',w/2-.012,centre,h,.024,run,.106,True)
    p.box('deck',w/2-.014,centre,h+.106,.028,run+.016,.016,True)

def basin(part,w,d):
    # G10780 has a hand basin on the right and a dry tray on the left.
    # Leave the working reflective plate at its registered centre.
    # Looking down local -Y from the aisle, the viewer’s right is -X.
    x=-.231*w
    y=.045
    a=.229*w
    b=min(.136,d*.303)
    part.sweep('chalk',[[(x+a*f*cos(tau*i/12),y+b*f*sin(tau*i/12),z) for i in range(12)]
                     for f,z in ((.67,.826),(1,.914),(.91,.914),(.54,.836))],True)
    part.box('deck',x,-.118,.827,2*a+.017,.046,.206,True)
    part.box('deck',0,.037,.827,.015,.325,.08,True)
    part.pipe('buff',[(x,-.12,.972),(x,-.023,.972),(x,-.023,.95)],.011,True,6)
    p=nearby(part,'Stand')
    for j in (-1,1):
        p.rod('buff',(x+j*.063,-.10,.97),(x+j*.063,-.072,.97),.011,True,5)
        p.box('buff',x+j*.063,-.072,.964,.05,.012,.012,True)
        p.box('deck',j*.170,-.136,1.168,.016,.056,.72,True)
        X=j*(w/4+.083)
        W=w/2-.188
        for z in (1.312,1.539):
            p.box('deck',X,-.102,z,W,.144,.024,True)
            p.box('deck',X,-.035,z+.024,W,.014,.038,True)
        r=min(.042,W*.40)
        urn(p,'chalk',X,-.091,[(1.563,r),(1.645,r),(1.68,.013),(1.723,.017)])
        urn(p,'chalk',X,-.091,[(1.336,r*.68),(1.41,r*.82)])
    for z in (1.16,1.875):
        p.box('deck',0,-.136,z,.356,.056,.018,True)
    urn(p,'chalk',-x,.074,[(.827,.066),(.838,.073),(.839,.031),(.895,.042),(.895,.035),(.848,.027)],8)
    p.pipe('chalk',[(-x-.034,.074,.884),(-x-.057,.074,.883),
                    (-x-.056,.074,.855),(-x-.029,.074,.85)],.005,True,4)

def escutcheons(leaf):
    # Part of the moving assembly. Both faces share the spindle axis.
    for j in (-1,1):
        leaf.box('buff',.26,j*.035,.87,.05,.008,.159,True)
        leaf.rod('iron',(.26,j*.038,.921),(.26,j*.041,.921),.008,True,6)
        leaf.box('iron',.26,j*.040,.902,.007,.003,.018,True)
