"""Port G Deck tank groups, local K–L registration in study 166."""
from fittings import Parts
from skin import zone
from math import sin,cos,tau

def tanks(w):
    for column in (924,861,776):
        s=120.0172+(1208-column)*(141.0484-120.0172)/(1208-574)
        x=-11.72
        w.nav['stores166'].append(['i',x,s,.82,1.30,'Oil tank group'])
        w.nav['obstacles'].append(['i',s-.65,s+.65,x-.41,x+.41])
        d=Parts(w.batches,'OilBank166',zone(s),(x,s,w.deck(x,s,'i')))
        # Model the paired marks as two top covers on a shared frame.
        # Number of internal divisions, section and capacity remain unknown.
        for v in (-.51,.51):
            for u in (-.30,.30):
                foot=w.deck(x+u,s-v,'i')-d.origin.z
                d.box('iron',u,v,foot-.002,.12,.13,.17-foot,True)
            d.box('iron',0,v,.148,.76,.13,.081,True)
        d.box('port',0,0,.22,.71,1.22,1.06,True)
        for h in (.22,.72,1.26):
            d.box('iron',0,0,h,.748,1.256,.045,True)
        for u in (-.187,.187):
            d.rod('iron',(u,0,1.30),(u,0,1.345),.168,True,20)
            d.rod('port',(u,0,1.345),(u,0,1.361),.128,True,20)
            for i in range(8):
                a=tau*i/8
                p=u+.148*cos(a)
                v=.148*sin(a)
                d.rod('buff',(p,v,1.34),(p,v,1.356),.009,True,6)
            d.pipe('iron',[(u,-.061,1.357),(u,-.061,1.41),(u,.061,1.41),(u,.061,1.357)],.01,True)
