"""R36-197 and R36-207, paired after G Deck. See study 104 for comparative limits."""
from fittings import Parts
from skin import zone

def build(q,nav,batches,deck):
    for side in (-1,1):
        fit(nav,batches,deck,side)

def fit(nav,batches,deck,side):
    k,a,b,l,r,name=next(row for row in nav['lowerRooms']
        if row[0]=='n' and row[1]<190.1525<row[2] and row[3]<5*side<row[4])
    def inside(row):
        return row[0]==k and l<row[1]<r and a<row[2]<b
    (_,x,s),=filter(inside,nav['thirdWash59'])
    # Local X along ship, Y inboard. Land the backboard on the existing wall
    # face. The earlier stand has disconnected mirror, hooks and floor vent.
    t=Parts(batches,'WashMount104',zone(s),(x,s,deck(x,s,k)),(0,-side))
    back=side*((r if side>0 else l)-x)-.037
    assert .10<back<.12
    t.box('deck',0,-back/2-.010,.145,.496,back-.018,1.408,True)
    t.box('deck',0,-back/2-.008,1.501,.294,back-.014,.421,True)
    # A continuous rail ties both hooks and the looking glass into the panel.
    t.box('deck',0,-back/2+.0055,1.657,.654,back+.013,.086,True)
    for j in (-1,1):
        u=j*.307
        t.rod('iron',(u,.010,1.69),(u,.021,1.69),.027,True,12)
        t.rod('iron',(u,.079,1.717),(u,.085,1.744),.013,True)
        t.box('deck',j*.131,.026,1.581,.021,.022,.321,True)
        t.box('deck',0,.026,1.741+j*.158,.275,.022,.018,True)
        # Twin brackets support the bowl at its wide section.
        t.girder('iron',(j*.123,.021,.368),(j*.123,.230,.663),.024,.022,True)
        t.box('iron',j*.123,.134,.639,.026,.222,.023,True)
        t.box('iron',j*.202,.093,.029,.018,.019,.15,True)
        t.box('iron',0,.093,.104+j*.068,.403,.019,.017,True)
    t.rod('buff',(0,.205,1.026),(0,.205,1.083),.011,True)
    t.rod('buff',(-.052,.205,1.083),(.052,.205,1.083),.011,True)
    # Retain both tier heights and the original aisle. Edge caps, locating
    # collars and fixings stay inside the existing stack footprint.
    beds=list(filter(inside,nav['thirdBerths59']))
    assert len(beds)==2
    for _,u,v,w,d in beds:
        assert w==1.95 and d==.64
        hand=1 if v>s else -1
        t=Parts(batches,'BerthEdge104',zone(v),(u,v,deck(u,v,k)),(hand,0))
        for z in (.33,1.23):
            top=z-.021+(.237 if z>1 else .18)
            t.box('deck',0,.296,top-.005,1.935,.046,.019,True)
            for i in (-1,1):
                for j in (-1,1):
                    t.rod('iron',(i*.944,j*.288,z+.056),(i*.944,j*.288,z+.092),.028,True,12)
                for h in (z+.014,top-.032):
                    t.rod('buff',(i*.886,.311,h),(i*.886,.319,h),.013,True)
