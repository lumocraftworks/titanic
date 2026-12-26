"""G Deck beside the court. The brochure supports a type, not a cabin assignment."""
from fittings import Parts
from craft34 import cushion
from skin import zone
from third104 import fit

def mount(w,t):
    fit(w.nav,w.batches,w.deck,w.k,t.origin.x,t.origin.y,'WashMount131')

def berth(w,d,dx,ds,head,L,D,floor,edge=None):
    group=edge or ('Edge134' if w.k=='f' else 'Edge131')
    t=Parts(w.batches,group,zone(d.origin.y),d.origin,(dx,ds))
    # Work from each local floor. The transverse frames follow deck camber.
    for i in (-1,1):
        for j in (-1,1):
            x,y=i*(L/2-.032),j*(D/2-.032)
            z=floor(d.origin.x+dx*x+ds*y,d.origin.y+ds*x-dx*y)-d.origin.z
            d.rod('iron',(x,y,z-.008),(x,y,1.78),.022,True,10)
            d.rod('iron',(x,y,1.77),(x,y,1.81),.03,True,10)
    for z in (.33,1.23):
        d.box('iron',0,0,z,L-.02,D-.03,.06,True)
        cushion(d,'chalk',0,0,z+.06,L-.052,D-.072,.118)
        cushion(d,'chalk',head*(L/2-.26),0,z+.178,.36,D-.14,.097)
        d.box('iron',head*(L/2-.033),0,z+.06,.04,D-.045,.32,True)
        d.box('deck',0,D/2-.024,z+.02,L-.055,.038,.205,True)
        t.box('deck',0,D/2-.024,z+.219,L-.055,.046,.019,True)
        # Keep the raised rail toward the pillow even where the stack reverses.
        end=L/2-.075
        d.rod('buff',(head*.14,D/2-.01,z+.27),(head*end,D/2-.01,z+.27),.01,True,8)
        for u in (.14,end):
            d.rod('buff',(head*u,D/2-.01,z+.18),(head*u,D/2-.01,z+.27),.01,True,8)
        for i in (-1,1):
            for j in (-1,1):
                X,Y=i*(L/2-.032),j*(D/2-.032)
                t.rod('iron',(X,Y,z+.056),(X,Y,z+.092),.028,True,12)
            for h in (z+.051,z+.186):
                X=i*(L/2-.08)
                t.rod('buff',(X,D/2-.006,h),(X,D/2,h),.013,True)
