"""E Deck casing-room trials. See study 180 for disagreements with the plate."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone
from berths59 import stack
from third104 import edge,hardware

def level(w,x,s):
    return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]

def guards(d):
    # Keep the landing open. Fit toe plates and cast shoes only on
    # the existing horizontal return, clear of the ladder throat.
    t=Parts(d.batches,'Landing180',d.section,d.origin)
    for side in [-1,1]:
        y=side*.55
        t.box('iron',-2.325,y,.016,1.63,.032,.098,True)
        for x in [-3.14,-1.51]:
            t.rod('port',(x,y,-.012),(x,y,.044),.063,True,12)
            t.rod('iron',(x,y,.044),(x,y,.139),.042,True,12)

def cooks(w,base,dx):
    # Both pillows inboard, exposed boards facing the aisle.
    x,s,z=base.origin
    def foot(u,v):
        return level(w,x+dx*u,s-dx*v)-z
    t=Parts(w.batches,'Cooks180',base.section,base.origin,(dx,0))
    stack(t,foot,dx)
    edge(w.batches,base.origin,(dx,0),'CookEdge180')

def passenger(w,a,b,l):
    # Retain the reverse study 63 stacks, aligning cap and post collars
    # with the existing frames. Mirrored stands back against the casing.
    for j in [-1,1]:
        x,s=l+1.10,(a+b)/2+j*((b-a)/2-.364)
        t=Parts(w.batches,'CabinEdge180',zone(s),(x,s,level(w,x,s)),(j,0))
        for z in [.33,1.23]:
            t.box('deck',0,.296,z+.219,1.895,.046,.019,True)
            for i in [-1,1]:
                for v in [-.288,.288]:
                    u=i*.943
                    t.rod('iron',(u,v,z+.056),(u,v,z+.092),.028,True,12)
                for h in (z+.051,z+.186):
                    t.rod('buff',(i*.895,.314,h),(i*.895,.32,h),.013,True)
    s=(a+b)/2
    t=Parts(w.batches,'CasingMount180',zone(s),(l+.16,s,level(w,l+.31,s)),(0,1))
    hardware(t,.16-.037)

def basin(base):
    # Backing runs to the inboard E lining. Set the bowl and rim out
    # from it so the taps discharge over the actual recessed surface.
    t=Parts(base.batches,'CasingBasin180',base.section,base.origin,(0,-1))
    t.box('chalk',0,-.418,.44,.72,.05,.681,True)
    t.box('chalk',0,-.081,.775,.72,.624,.045,True)
    t.sweep('chalk',[[(r*cos(i*tau/24),-.018+.90*r*sin(i*tau/24),z)
                      for i in range(24)] for r,z in
                     [(.14,.82),(.225,.908),(.231,.929),(.209,.934),(.172,.891),(.094,.845),(.025,.835)]],True)
    t.rod('buff',(0,-.018,.833),(0,-.018,.843),.024,True,12)
    t.pipe('iron',[(0,-.018,.78),(0,-.018,.517),(0,-.412,.517)],.026,True)
    for side in [-1,1]:
        u=side*.261
        t.girder('iron',(u,-.407,.47),(u,.147,.76),.034,.037,True)
        t.box('iron',u,-.091,.754,.039,.517,.042,True)
        u=side*.122
        t.pipe('buff',[(u,-.297,.82),(u,-.297,1.025),(u,-.127,1.025),(u,-.127,.99)],.014,True)
        t.rod('buff',(u,-.297,1.025),(u,-.297,1.086),.012,True)
        t.rod('buff',(u-.048,-.297,1.086),(u+.048,-.297,1.086),.009,True)

def rack(w,d,length,pantry):
    x,s,z=d.origin
    # Inside the earlier shelf obstacle, facing aft. Land the feet on
    # local camber and support both ends of the retaining rail.
    n=3 if pantry else 5
    for i in range(n+1):
        u=(i/n-.5)*(length-.066)
        toe=level(w,x+u,s)-z
        d.box('deck',u,0,toe-.009,.056,.441,2.10-toe,True)
        d.box('iron',u,0,toe-.009,.065,.444,.046,True)
    for h in [.12,.68,1.24,1.8]:
        d.box('deck',0,0,h,length,.44,.045,True)
        d.box('iron',0,-.208,h+.045,length,.022,.063,True)
        d.rod('buff',(-length/2+.03,-.205,h+.171),(length/2-.03,-.205,h+.171),.011,True,8)
    d.box('deck',0,.208,.053,length,.024,2.02,True)
    if pantry:
        # A trial plate rack within one existing shelf division.
        for j in range(-4,5):
            u=j*.093
            for v in [-.124,.122]:
                d.rod('deck',(u,v,.725),(u,v,.996),.011,True,8)
        for i in range(-4,4):
            u=(i+.5)*.093
            d.rod('chalk',(u-.012,0,.85),(u+.012,0,.85),.125,True,24)
