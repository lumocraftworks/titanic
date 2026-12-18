"""Forward entrance, Boat Deck. Read figures 7–11, fitted stations in controls."""
from math import cos,sin,pi,hypot
from fittings import Parts

R=.381
SILL=.66
HEAD=1.6256

def lights(q,hand):
    return q.entranceLights['port' if hand<0 else 'starboard']

def wall(q,box,routes,x,a,b,z,h):
    # Keep the original collision line intact, including below the sills.
    routes['obstacles'].append(['T',a,b,x-.064,x+.064])
    def panel(u,v,lo,hi):
        assert v>u and hi>lo
        box('shell','chalk',x,(u+v)/2,z+lo,.128,v-u,hi-lo)
    for s in lights(q,x):
        panel(a,s-R,0,h)
        panel(s-R,s+R,0,SILL)
        panel(s-R,s+R,SILL+HEAD,h)
        a=s+R
    panel(a,b,0,h)

def reveal(d):
    # The local origin is the outer face. Match joinery.frame's 12 facets.
    trim=Parts(d.batches,'Detail.Entrance241','bridge',d.origin,d.axis[:2])
    shoulder=HEAD-R
    for sign in [-1,1]:
        def pt(i):
            a=i*pi/12
            return sign*R*cos(a),shoulder+R*sin(a)
        for i in range(6):
            x,z=pt(i)
            u,h=pt(i+1)
            wedge=[(x,z),(x,HEAD),(u,HEAD)]
            if i<5:wedge.append((u,h))
            d.sweep('chalk',[[(v,y,w) for v,w in wedge] for y in [-.128,0]])
            for y,r in [(-.148,.032),(-.173,.009)]:
                trim.girder('deck',(x,y,z),(u,y,h),2*r,1.3*r,True)
        for y,r in [(-.148,.032),(-.173,.009)]:
            trim.box('deck',sign*R,y,-.016,2*r,1.3*r,shoulder+.016,True)
        trim.box('deck',sign*R,-.153,shoulder-.041,.094,.067,.074,True)
        trim.box('deck',sign*R,-.16,.018,.098,.078,.086,True)
    trim.box('deck',0,-.154,-.056,.926,.186,.07,True)
    trim.box('deck',0,-.174,-.087,.863,.082,.033,True)
    trim.rod('deck',(-.459,-.244,-.035),(.459,-.244,-.035),.018,True,8)

def inner(q,batches,deck,hand,x,panel):
    # The door jamb starts at 57.39 m. Stop the last field short of its trim.
    a=48.06
    for s in [*lights(q,hand),57.71]:
        b=s-R-.059
        if b-a>.25:
            n=max(1,round((b-a)/.94))
            pitch=(b-a)/n
            for i in range(n):
                u=a+(i+.5)*pitch
                d=Parts(batches,'Detail.Hall.T','bridge',(x,u,deck(x,u,'T')),(0,-hand))
                for z,h in [(.166,.535),(.903,1.084)]:panel(d,0,0,z,pitch-.10,h)
                for z in [.768,.84,2.01]:d.box('deck',0,.032,z,pitch,.064,.044,True)
        if s<57:
            d=Parts(batches,'Detail.Hall.T','bridge',(x,s,deck(x,s,'T')),(0,-hand))
            panel(d,0,0,.144,.787,.385)
        a=s+R+.059
    for z in [.03,2.453]:
        d=Parts(batches,'Detail.Hall.T','bridge',(x,52.69,deck(x,52.69,'T')),(0,-hand))
        d.box('deck',0,.027,z,9.26,.054,.059,True)

def hands(d):
    # Preserve the illustrative pose. A layered spindle and tapered points
    # replace blunt rods. No historical time is inferred.
    for x,z,y,r in [(.255,.144,.221,.016),(-.15,.104,.208,.021)]:
        length=hypot(x,z)
        def pt(t,w,v):
            return x*t-z*w/length,y+v,1.56+z*t+x*w/length
        d.sweep('iron',[[pt(t,u,v) for u,v in [(-w,0),(0,.005),(w,0),(0,-.005)]]
                for t,w in [(-.19,.008),(.18,r),(.60,.006),(.76,r),(.99,.001)]],True)
    d.rod('iron',(0,.19,1.56),(0,.231,1.56),.028,True,16)
    d.rod('buff',(0,.23,1.56),(0,.242,1.56),.016,True,12)

def ceiling(roof,w,a,b,start,end,centre):
    # Keep the springing of the dome. Step up the outer bays above the
    # arched frames. Side soffits span the full length of both vestibules.
    width=7.65
    edge=5.36
    for side in [-1,1]:
        outer=b if side<0 else 62
        roof.box('chalk',side*(edge+w)/2,centre-(a+outer)/2,2.11,edge-w,outer-a,.1,True)
        if side>0:roof.box('chalk',(3.3+w)/2,centre-(62+b)/2,2.11,3.3-w,b-62,.1,True)
        limit=end if side<0 else 62
        mid=centre-(start+limit)/2
        roof.box('chalk',side*edge,mid,2.11,.078,limit-start,.42,True)
        roof.box('chalk',side*(width+edge)/2,mid,2.53,width-edge,limit-start,.09,True)
        for x,z,span in [(edge+.029,2.114,.085),(edge+.054,2.156,.051),(edge+.069,2.475,.078)]:
            roof.box('deck',side*x,mid,z,span,limit-start,.034,True)
    for u,v,x in [(start,a,edge),(b,end,3.3)]:
        roof.box('chalk',(x-edge)/2,centre-(u+v)/2,2.11,edge+x,v-u,.1,True)

def collars(d,point,n):
    # Carry the turned necks of the flight castings round the landing.
    for k in range(n):
        for z in [.487,.604]:
            d.rod('buff',point(k/n,z-.008),point(k/n,z+.008),.041,True,8)
