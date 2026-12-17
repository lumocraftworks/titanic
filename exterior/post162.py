"""Sea post. One sorting case and a separate bag stand, see study 162."""
from fittings import Parts
from skin import zone

def fit(w):
    def unit(name,x,s,width,length):
        w.nav.setdefault('post162',[]).append(['g',x,s,width,length,name])
        w.nav['obstacles'].append(['g',s-length/2,s+length/2,x-width/2,x+width/2])
        t=Parts(w.batches,name+'162',zone(s),(x,s,w.deck(x,s,'g')))
        def foot(u,v):
            return w.deck(x+u,s-v,'g')-t.origin.z
        return t,foot

    # Walk up to the inboard edge. Case backs against the outboard lining.
    t,z=unit('Sorting',9.60,20,.86,2.88)
    for v in (-1.33,0,1.33):
        for u in (-.34,.34):
            h=z(u,v)
            t.box('deck',u,v,h-.002,.072,.072,.883-h,True)
            t.box('iron',u,v,h,.085,.085,.07,True)
        t.box('deck',0,v,.155,.66,.055,.079,True)
    for u in (-.34,.34):
        t.box('deck',u,0,.752,.054,2.71,.13,True)
    t.box('deck',0,0,.88,.84,2.86,.056,True)
    t.box('buff',-.418,0,.92,.012,2.854,.012,True)
    t.box('deck',.383,0,.936,.024,2.8,.892,True)
    for i in range(6):
        t.box('deck',.21,0,.936+i*.174,.35,2.8,.022,True)
    for i in range(13):
        v=(i-6)*.231
        t.box('deck',.21,v,.936,.35,.018,.89,True)
        for j in range(5):
            t.box('buff',.029,v,.974+j*.174,.013,.028,.046,True)
    # Separate light frame with three open hoops for sacks.
    t,z=unit('BagStand',9.12,12.8,.67,1.87)
    for u in (-.27,.27):
        for v in (-.86,.86):
            t.rod('iron',(u,v,z(u,v)-.002),(u,v,.92),.021,True)
        for h in (.14,.9):
            t.rod('iron',(u,-.86,h),(u,.86,h),.019,True)
    for v in (-.86,.86):
        t.rod('iron',(-.27,v,.14),(.27,v,.14),.019,True)
    from math import cos,sin,tau
    for v in (-.57,0,.57):
        t.pipe('iron',[(.27*cos(tau*i/20),v+.25*sin(tau*i/20),.9) for i in range(21)],.016,True)
