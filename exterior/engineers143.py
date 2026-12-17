"""Trial berth and stowage against the outer partition. See study 143."""
from fittings import Parts
from craft34 import cushion
from skin import zone

def fit(w,a,b):
    # A single removable unit per model bay. No assigned occupants.
    side=w.hand
    def unit(kind,s,width,length):
        x=side*(13.44-.075-width/2)
        assert a+.05<s-length/2 and s+length/2<b-.05
        w.nav.setdefault('engineers143',[]).append([w.k,x,s,width,length,kind])
        w.nav['obstacles'].append([w.k,s-length/2,s+length/2,x-width/2,x+width/2])
        return Parts(w.batches,'Engineer'+kind+'143',zone(s),
                     (x,s,w.deck(x,s,w.k)),(0,-side))

    def foot(t,u,v):
        return w.deck(t.origin.x-side*v,t.origin.y-side*u,w.k)-t.origin.z

    # Local v always faces the visitor. The pillow end is forward on both sides.
    t=unit('Berth',(a+b)/2-.185,.64,1.95)
    for j in (-1,1):
        for i in (-1,1):
            u,v=j*.947,i*.283
            z=foot(t,u,v)
            t.box('deck',u,v,z-.006,.048,.048,.72-z,True)
            t.box('deck',u,v,.714,.054,.056,.023,True)
        t.box('deck',j*.947,0,.339,.04,.537,.31 if j==side else .193,True)
        t.box('deck',j*.947,0,.644 if j==side else .527,.043,.537,.028,True)
        u=j*.453
        t.box('deck',u,.278,.089,.876,.033,.225,True)
        t.box('deck',u,.296,.115,.817,.012,.172,True)
        t.rod('buff',(u-.063,.313,.205),(u+.063,.313,.205),.006,True)
        for i in (-1,1):
            t.rod('buff',(u+i*.061,.298,.205),(u+i*.061,.313,.205),.007,True)
    t.box('deck',0,0,.065,1.84,.55,.272,True)
    t.box('deck',0,0,.33,1.88,.599,.055,True)
    t.box('deck',0,.294,.363,1.86,.022,.092,True)
    t.box('deck',0,.294,.454,1.86,.035,.017,True)
    cushion(t,'chalk',0,0,.385,1.826,.554,.117)
    cushion(t,'chalk',side*.663,0,.502,.411,.436,.086)

    t=unit('Locker',b-.346,.51,.51)
    for i in (-1,1):
        for j in (-1,1):
            u,v=i*.201,j*.201
            z=foot(t,u,v)
            t.box('deck',u,v,z-.006,.044,.044,.117-z,True)
    t.box('deck',0,0,.096,.479,.441,.585,True)
    t.box('deck',0,.223,.119,.434,.019,.532,True)
    t.box('deck',0,.231,.158,.37,.015,.453,True)
    t.box('deck',0,0,.68,.506,.501,.027,True)
    t.rod('buff',(.157,.246,.387),(.157,.246,.463),.008,True)
    for z in (.39,.46):
        t.rod('buff',(.157,.231,z),(.157,.246,z),.007,True)
