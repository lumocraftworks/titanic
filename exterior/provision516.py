"""Port stores flight under the existing E–G return. Plate V comparison, study 516."""
from math import ceil
from fittings import Parts


def landing(w):
    # Reuse the outboard lane of the upper stair, one full deck below it.
    a,_,_,high,width=w.q.provisions37
    half=width/2
    mid=sum(w.q.provisions37[2:4])/2
    w.end(a,mid,high-half)
    w.end(a,high+half,11.71)


def edges(q):
    a,b,_,high,width=q.provisions37
    return a,b,high,width/2+.06


def roof(q,wall,pt,U,V,inner,B,C,H):
    """Cut only the port overhead. Preserve the original loft chord at both ends."""
    a,b,high,half=edges(q)
    def panel(u,v,l,r,t):
        wall([pt(l,u,H),pt(r,u,H),pt(t,v,H),pt(l,v,H)])
    def width(s):
        return B+(C-B)*(s-U)/(V-U)
    cuts=[U]+[s for s in (a,b) if U<s<V]+[V]
    for u,v in zip(cuts,cuts[1:]):
        if a<(u+v)/2<b:
            assert inner<high-half<high+half<min(width(u),width(v))
            panel(u,v,inner,high-half,high-half)
            panel(u,v,high+half,width(u),width(v))
        else:
            panel(u,v,inner,width(u),width(v))


def build(ctx,H,lane,midpoint):
    q,nav,_,batches,deck,_=ctx
    a,b,high,half=edges(q)
    x=-high
    width=q.provisions37[-1]
    bottom=q.levels['AftStore']
    rise=deck(x,a,'i')-bottom
    assert H<rise<H+1
    # Parts uses a rigid local datum. Lower cargo floors are level and G
    # includes sheer and camber. Interpolate between these two actual heights.
    t=Parts(batches,'StoreFlight516','after',(x,a,bottom))
    length=b-a
    steps=ceil(rise/q.maxRiser)
    run=length/steps
    h=rise/steps
    stock=q.stairStock
    for j in range(steps):
        z=h*(j+1)
        y=-length+j*run
        t.box('deck',0,y+run/2,z-stock['tread'],width,run,stock['tread'])
        t.box('iron',0,y+.007,z-h,width,.014,h-stock['tread'])
        t.box('buff',0,y+.024,z,width,.048,.003,True)
    # Leave no unguarded access beneath the stair on the lower flat.
    t.box('chalk',0,.022,0,2*half,.044,rise-.085)
    t.box('chalk',0,-length-.022,H,2*half,.044,rise+2.19-H)
    nav['obstacles'].append(['AftStore',a-.044,a,x-half,x+half])
    grip=stock['railHeight']
    for hand in (-1,1):
        l=hand*width/2
        r=hand*half
        c=(l+r)/2
        # An enclosed well with deck-edge coamings and wall-mounted handrails.
        t.box('chalk',c,-length/2,0,half-width/2,length,rise+2.19)
        nav['obstacles'].append(['AftStore',a,b,*sorted((x+l,x+r))])
        t.box('iron',r+hand*.028,-length/2,H-.254,.056,length,.254)
        t.girder('iron',(l,-length,0),(l,0,rise),.052,stock['stringer'])
        j=l-.078*hand
        t.rod('iron',(j,-length,grip),(j,0,grip+rise),.022,False,10)
        for f in (.08,.5,.92):
            y=-length+length*f
            z=grip+rise*f
            t.rod('iron',(l,y,z),(j,y,z),.012,True,8)
    t.box('chalk',0,-length/2,rise+2.19,2*half,length,.035)
    nav['stairs'].append(['Provisions orlop','AftStore','i',x,b,a,width])
    nav['lowerPaths'].append([[-3.95,159.1,'i'],[x,159.1,'i'],
        [x,b+.54,'AftStore'],[-lane,b+.54,'AftStore'],[-lane,midpoint,'AftStore']])
