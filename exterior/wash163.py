"""Forward E Deck sanitary trials. All mounting and supply geometry is inferred."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

def shell(t,y,aspect,profile):
    t.sweep('chalk',[[(r*cos(i*tau/24),y+aspect*r*sin(i*tau/24),z)
                       for i in range(24)] for r,z in profile],True)

def basin_fittings(t,*,single=False):
    t.box('chalk',0,-.25,.64,.68,.05,.43,True)
    t.box('chalk',0,0,.775,.68,.537,.045,True)
    shell(t,.044,.94,[(.14,.82),(.202,.902),(.207,.933),(.19,.938),(.164,.892),(.105,.846),(.025,.835)])
    t.rod('buff',(0,.044,.832),(0,.044,.841),.024,True,12)
    # The origin is 312 mm from the wall centre. Meet the 37 mm
    # half-lining, including the back edges of both mounting plates.
    back=.312-.037
    t.pipe('iron',[(0,.044,.78),(0,.044,.56),(0,-back,.56)],.026,True)
    for i in (-1,1):
        u=i*.225
        t.girder('iron',(u,-.236,.46),(u,.175,.756),.03,.03,True)
        t.box('iron',u,-.02,.75,.032,.46,.028,True)
        t.box('iron',u,-back+.026,.425,.065,.052,.35,True)
        if single and i<0:continue
        u=0 if single else i*.123
        t.pipe('buff',[(u,-.171,.82),(u,-.171,1.025),(u,-.067,1.025),(u,-.067,.993)],.013,True)
        t.rod('buff',(u,-.171,1.025),(u,-.171,1.083),.012,True)
        t.rod('buff',(u-.049,-.171,1.083),(u+.049,-.171,1.083),.009,True)

def closet_fittings(t,h,*,back=.391):
    shell(t,.05,1.21,[(.146,h-.01),(.152,.047),(.103,.145),(.192,.31),
                     (.203,.385),(.175,.398),(.146,.339),(.076,.16),(.051,.145)])
    t.pipe('deck',[(.193*cos(i*tau/24),.05+.235*sin(i*tau/24),.412)
                   for i in range(25)],.022,True)
    t.box('chalk',0,-.295,.10,.20,.182,.24,True)
    t.pipe('iron',[(0,-.326,1.50),(0,-.326,.266),(0,-.093,.266)],.027,True)
    t.box('chalk',0,-.283,1.47,.46,.216+2*(back-.391),.33,True)
    t.box('chalk',0,-.28,1.8,.476,.22,.028,True)
    for z in (.49,1.24):
        t.rod('iron',(0,-back,z),(0,-.316,z),.037,True)

def fit(w):
    def unit(kind,x,s,width,depth,dx,ds):
        X=w.x(x)
        W,L=(width,depth) if dx else (depth,width)
        w.nav.setdefault('wash163',[]).append([w.k,X,s,W,L,kind])
        w.nav['obstacles'].append([w.k,s-L/2,s+L/2,X-W/2,X+W/2])
        def floor(u,v):
            a,b=X+dx*u+ds*v,s+ds*u-dx*v
            return w.deck(a,b,w.k)+w.z(b)-w.q.levels[w.k]
        z=floor(0,0)
        return Parts(w.batches,'Forward'+kind+'163',zone(s),(X,s,z),(dx,ds)),floor(0,.05)-z

    def basin(x,s,dx,ds):
        t,_=unit('Basin',x,s,.70,.55,dx,ds)
        basin_fittings(t)

    def bank(wall,direction,first,count,pitch):
        # Screens mark a partial row. No unverified stall leaves or through routes.
        for j in range(count+1):
            t,_=unit('Screen',first+j*pitch,wall+direction*.525,.048,.974,-direction,0)
            t.box('deck',0,0,.11,.032,.974,1.69,True)
            t.box('deck',0,0,1.8,.048,.974,.034,True)
            t.box('deck',0,.46,.034,.048,.054,1.77,True)
            t.rod('iron',(0,.46,-.024),(0,.46,.164),.021,True)
        for j in range(count):
            t,h=unit('Closet',first+(j+.5)*pitch,wall+direction*.43,.48,.78,-direction,0)
            closet_fittings(t,h)

    # 462. First screen, fitted positions, pitch. Preserve the door aisle.
    bank(5.35,1,6.340,5,.700)
    for x in (6.65,7.74,8.83):basin(x,9.08-.312,1,0)
    if w.hand>0:
        bank(5.27,-1,5.045,4,.770)
        for s in (1.02,2.21,3.40):basin(8.68-.312,s,0,-1)
