"""E Deck engineers' mess. Study 151 registers the single trial in R36-111."""
from fittings import Parts
from skin import zone

def fit(w,a,b,l,r):
    # Keep the passage frontage and the cross aisle opposite the open leaf free.
    def piece(kind,x,s,width,length):
        assert a+.05<s-length/2 and s+length/2<b-.05
        assert l+.05<x-width/2 and x+width/2<r-.05
        x=w.x(x)
        w.nav.setdefault('mess147',[]).append([w.k,x,s,width,length,kind])
        w.nav['obstacles'].append([w.k,s-length/2,s+length/2,x-width/2,x+width/2])
        def base(u,v):
            return w.deck(x+u,s-v,w.k)+w.z(s-v)-w.q.levels[w.k]
        z=base(0,0)
        t=Parts(w.batches,'Mess'+kind+'147',zone(s),(x,s,z),(1,0))
        table=kind=='Table'
        h=.77 if table else .45
        thick=.042 if table else .036
        # Width includes the easing at the edge of the top.
        t.box('deck',0,0,h-thick,width-.008,length-.008,thick-.006,True)
        t.box('deck',0,0,h-.009,width-.018,length-.018,.009,True)
        dx,dy=width/2-.062,length/2-.095
        for i in (-1,1):
            u=i*dx
            t.box('deck',u,0,h-thick-.071,.033,2*dy,.074,True)
            t.rod('deck',(i*(width/2-.009),-length/2+.009,h-.012),
                          (i*(width/2-.009), length/2-.009,h-.012),.009,True,8)
            v=i*dy
            t.box('deck',0,v,h-thick-.071,2*dx,.033,.074,True)
            t.box('deck',0,v,.155,2*dx,.042,.046,True)
            for j in (-1,1):
                foot=j*dx
                floor=base(foot,v)-z
                t.box('deck',foot,v,floor-.003,.055,.055,h-thick-floor+.004,True)
                t.box('iron',foot,v,floor,.069,.069,.028,True)
                t.box('deck',foot,v,h-thick-.099,.062,.062,.033,True)
                t.rod('buff',(foot,v+i*.026,h-thick-.05),
                             (foot,v+i*.032,h-thick-.05),.009,True,8)
        t.box('deck',0,0,.161,.044,2*dy,.04,True)
    # Keep the trial within the intersection of the comparative room and
    # this modeled bay. The modeled door still needs a clear cross aisle.
    assert abs(a-129.04)<.001 and abs(b-135.94)<.001
    for sign in (-1,1):
        station=(a+b)/2-.19+sign*1.52
        piece('Table',11.98,station,.83,1.63)
        for seat in (-1,1):
            piece('Bench',11.98+seat*.78,station,.33,1.53)
