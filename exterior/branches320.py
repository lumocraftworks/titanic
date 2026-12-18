"""Love 006, study 291. Register the three pairs of forward side passages to casing centres."""
from math import sin,cos,tau
from forward299 import height,PORT,STBD

# Station, inner lining, passage width between the wall centre planes.
# Study 353 treats the continuous fourth crossway separately.
# Study 345. Branch and after room widths. The forward rooms open
# towards these limits from narrower linings at the next bulkhead.
STATIONS=((44.55,13.45,.85),(36.35,13.29,.83),(28.10,12.90,.83))
FORWARD=(13.45,13.145,12.72)
W=.05

def lanes():
    for hand,wall in [(-1,PORT[0]),(1,STBD[1])]:
        for n,(s,x,width) in enumerate(STATIONS,1):
            key=('P' if hand<0 else 'S')+str(n)
            yield key,hand,wall,hand*x,s,s-width/2,s+width/2

def lining(key,side,t):
    from tandem331 import LIMITS
    if key in ("P4","S4"):return side
    i=int(key[1])-1
    s,edge,width=STATIONS[i]
    limit=LIMITS[i][0]
    at=(t-limit)/(s-width/2-limit)
    return (1 if side>0 else -1)*(FORWARD[i]+(edge-FORWARD[i])*min(1,max(0,at)))

def spans(start,stop):
    # Clear breaks for the passage mouths including the casing returns.
    from cross353 import AFT
    start=max(start,AFT)
    for s,_,width in reversed(STATIONS):
        yield start,s-width/2+W
        start=s+width/2-W
    yield start,stop

def build(q,nav,area,wall,floor,cover,header):
    import tandem331
    nav['tandem331']=list(tandem331.rooms())
    nav['forward320']=[]
    for key,k,entry,end,s,a,b in lanes():
        if key.endswith('1'):
            for start,stop in spans(19.44,tandem331.RETURN):wall(entry-.04,entry+.04,start,stop)
        if k<0:shared=q.passage['centre']-q.passage['width']/2
        else:
            x,w,_=q.passage['starboard']
            shared=x+w/2
        inner,outer=sorted((entry,end))
        # Join the existing E passage deckhead exactly at its outboard edge.
        floor(*sorted((shared,end)),a,b)
        cover(inner,outer,a,b)
        tandem331.layout(nav,area,wall,floor,cover,header,shared,key,k,entry,end,s,a,b)
        area('d',a,b,inner,outer)
        nav['obstacles'].append(['d',a,b,end-.02,end+.02])
        nav['forward320'].append([key,entry,s,end-k*.98])

def reveals(q,skin,register,sheer,deck,absolute):
    from tandem331 import lights
    from bank360 import lights as extra
    from fore361 import lights as fore
    from cross353 import ends
    for key,k,entry,end,s,a,b in [*lanes(),*lights(),*ends(),*extra(),*fore()]:
        def edge_at(t):return lining(key,end,t)
        def level(t):return deck(edge_at(t),t,'d')+height(q,t)-q.levels['d']
        datum=level(s)-sheer(s)
        ports=register['port' if k<0 else 'starboard']['ports']
        [(h,D)]=[(h,D) for u,h,D in ports if u==s and 1.40<h-datum<1.9]
        assert .68<D<.71
        z=sheer(s)+h
        lip=1.14*.31*D
        rows=[]
        for i in range(24):
            u,v=cos(i*tau/24),sin(i*tau/24)
            m=max(abs(u),abs(v))
            # Cabin lights are rarely centred on the room. Splay the
            # outer ring to each actual lining end rather than shifting
            # the glass or shrinking the clear aperture.
            t=s+((b-s) if u>0 else (s-a))*u/m
            low=level(t)
            high=deck(edge_at(t),t,'C')-.11
            edge=(edge_at(t),t,low+(high-low)*(.5+.5*v/m))
            collar=(k*(skin.x(s+lip*u,z+lip*v)-.036),s+lip*u,z+lip*v)
            assert abs(collar[0])-abs(edge_at(s+lip*u))>.10
            def ring(r,depth):return (edge_at(s+r*u)-k*depth,s+r*u,z-.09+r*v)
            rows.append([collar,ring(.302,0),ring(.311,.018),ring(.337,0),edge])
        for prev,curr in zip(rows[-1:]+rows[:-1],rows):
            for j,material in enumerate(('chalk','deck','deck','chalk')):
                absolute(material,[prev[j],prev[j+1],curr[j+1],curr[j]][::k])
