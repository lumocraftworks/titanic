"""Reversible F Deck range and work bench. See study 158 for placement limits."""
from fittings import Parts
from skin import zone

def fit(w):
    def unit(name,x,s,width,depth):
        w.nav.setdefault('galley158',[]).append(['m',x,s,width,depth,name])
        w.nav['obstacles'].append(['m',s-depth/2,s+depth/2,x-width/2,x+width/2])
        t=Parts(w.batches,name+'158',zone(s),(x,s,w.deck(x,s,'m')))
        def base(u,v):
            return w.deck(x+u,s-v,'m')-t.origin.z
        return t,base

    # Leave a continuous aisle along the working face and saloon approach.
    t,z=unit('Range',9.27,112.32,1.28,3.12)
    for i in (-1,1):
        for j in (-1,1):
            u,v=i*.47,j*1.39
            h=z(u,v)
            t.box('iron',u,v,h-.006,.15,.15,.026,True)
            t.rod('iron',(u,v,h+.015),(u,v,.154),.048,True,10)
    t.box('iron',0,0,.127,1.145,3.00,.721,True)
    t.box('iron',0,0,.848,1.26,3.112,.060,True)
    for side in (-1,1):
        t.rod('buff',(side*.621,-1.48,.79),(side*.621,1.48,.79),.016,True,10)
        for v in (-1.44,-.48,.48,1.44):
            t.rod('iron',(side*.55,v,.79),(side*.62,v,.79),.028,True,8)
        for v in (-.98,0,.98):
            t.rod('port',(side*.31,v,.908),(side*.31,v,.924),.237,True,20)
            t.rod('iron',(side*.31,v,.924),(side*.31,v,.935),.175,True,16)
            t.box('port',side*.58,v,.251,.023,.856,.438,True)
            t.box('iron',side*.595,v,.278,.014,.799,.384,True)
            for j in (-1,1):
                t.rod('buff',(side*.6,v+j*.163,.558),(side*.628,v+j*.163,.558),.018,True,8)
                t.box('iron',side*.609,v+j*.326,.244,.032,.074,.104,True)
            t.rod('buff',(side*.628,v-.166,.558),(side*.628,v+.166,.558),.013,True,10)

    t,z=unit('Worktop',11.62,112.32,.95,3.08)
    for i in (-1,1):
        for j in (-1,1):
            u,v=i*.392,j*1.452
            h=z(u,v)
            t.box('deck',u,v,h-.004,.08,.08,.85-h,True)
            t.box('iron',u,v,h,.094,.094,.052,True)
        t.box('deck',i*.391,0,.71,.065,2.842,.14,True)
        t.box('deck',0,i*1.45,.71,.716,.066,.14,True)
    for j in range(5):
        t.box('deck',(j-2)*.14,0,.18,.119,2.984,.043,True)
    for j in (-1,1):
        t.box('deck',0,j*1.45,.127,.81,.08,.053,True)
    t.box('chalk',0,0,.85,.94,3.07,.054,True)
