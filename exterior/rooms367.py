"""D Deck immediately forward of the first side passage. See study 367."""
from math import sin,cos,tau
from branches308 import BRANCHES
from rooms365 import title

# Retain the current hatch projection. Neither a movable hatch door nor an
# occupied room goes inside the disputed envelope. All units are metres.
FRONT=176.03
HEAD=FRONT+.06
INNER=6.12
OUTER=INNER+9*.3048
STOP=175.90+6.5*.3048
W=.08
RETURN=STOP+W
END=next(p.a for p in BRANCHES if p.key=='P1')
LINING=12.75
PORT=177.95

def cells(k):
    yield title(k,'1A'),[(RETURN,END,4.30,OUTER),(HEAD,RETURN,4.30,INNER-W)]
    yield title(k,'1B'),[(HEAD,END,OUTER+W,LINING)]

def doors():
    for k in (-1,1):
        for (name,_),x in zip(cells(k),(8.30,10.43)):
            yield name,k,k*x,END+.05,'aft',-k

def build(q,nav,area,solid,box):
    assert q.hatchStations[3]==175.90 and q.secondClass['saloon'][1]==FRONT
    assert abs(END-next(p.a for p in BRANCHES if p.key=='S1'))<.0001
    z=q.levels['j']
    for key in ('rooms','fit','starts','routes'):nav[key+'367']=[]
    for k in (-1,1):
        def span(l,r):return sorted((k*l,k*r))
        def slab(l,r,a,b):box('shell','deck',k*(l+r)/2,(a+b)/2,z-.12,r-l,b-a,.12)
        def wall(l,r,a,b):solid('j',a,b,*span(l,r),2.68)
        # A strip of E's existing passage overhead carries this floor on
        # each side. Leave its faces alone, even under the closed trunk.
        l,r=(4.86,6.70) if k<0 else (6.18,7.52)
        for X,Y in ((4.25,l),(r,LINING)):
            if X<INNER:slab(X,min(Y,INNER),FRONT,STOP)
            if Y>OUTER:slab(max(X,OUTER),Y,FRONT,STOP)
            slab(X,Y,STOP,END)
        for X,Y in ((4.25,INNER),(OUTER,LINING),(INNER,OUTER)):
            a=STOP if X==INNER else FRONT
            box('shell','chalk',k*(X+Y)/2,(a+END)/2,z+2.68,Y-X,END-a,.09)
        wall(INNER-W,INNER,HEAD,RETURN)
        wall(INNER,OUTER,STOP,RETURN)
        wall(OUTER,OUTER+W,HEAD,END)
        nav['obstacles'].append(['j',HEAD,END,*span(LINING-.018,LINING+.02)])
        for name,rects in cells(k):
            for a,b,X,Y in rects:
                nav['rooms367'].append([name,a,b,*span(X,Y)])
                area('j',a,b,*span(X,Y))
            def fit(kind,x,s,w,d):
                assert any(X<x-w/2<x+w/2<Y and a<s-d/2<s+d/2<b for a,b,X,Y in rects),(name,kind)
                nav['fit367'].append([name,kind,k*x,s,w,d])
                nav['obstacles'].append(['j',s-d/2,s+d/2,*span(x-w/2,x+w/2)])
            if name.endswith('1A'):
                fit('Transverse pair',6.81,RETURN+.353,1.944,.654)
                fit('Basin',5.59,176.35,.726,.43)
                fit('Wardrobe',4.74,176.38,.72,.51)
            else:
                fit('Pair',9.32,177.22,.654,1.944)
                fit('Transverse pair',10.89,176.47,1.944,.654)
                fit('Basin',12.29,179.04,.726,.43)
                fit('Wardrobe',12.30,176.42,.72,.51)
    for name,k,x,s,_,_ in doors():
        inside=name.endswith('1A')
        code='SC367'+('P' if k<0 else 'S')+('1' if inside else '2')
        t=178.955 if inside else PORT
        path=[[3.65*k,179.80,'j'],[x,179.80,'j'],[x,t,'j']]
        if inside:path.extend([[5.16*k,t,'j'],[5.16*k,177.47,'j']])
        else:path.append([11.66*k,t,'j'])
        nav['starts367'].append([code,name,5.16*k if inside else x,177.47 if inside else PORT,0 if inside else k*tau/4])
        nav['routes367'].append(path)

def outfit(q,nav,batches,deck):
    from fittings import Parts
    from skin import zone
    from rooms364 import washstand
    from rooms365 import berth
    for name,kind,x,s,w,d in nav['fit367']:
        axis=(1 if s>178 else -1,0)
        if kind=='Transverse pair':axis=(0,1)
        if kind=='Pair':axis=(1 if x>0 else -1,0)
        p=Parts(batches,'Second367'+kind.replace(' ',''),zone(s),(x,s,deck(x,s,'j')),axis)
        if kind=='Basin':washstand(p,w,d)
        elif kind=='Pair':berth(p,w,d)
        elif kind=='Transverse pair':berth(p,d,w)
        else:
            # Beesley's account establishes a wardrobe, not the precise
            # proportions or the hands of its two paneled doors.
            p.box('deck',0,-.021,-.014,w,d-.042,1.923,True)
            p.box('deck',0,0,1.909,w,d,.045,True)
            p.box('deck',0,0,0,w,d,.078,True)
            for hand in (-1,1):
                for y in (.13,1.776):
                    p.box('deck',hand*.173,.225,y,.336,.024,.085,True)
                for X in (.024,.322):
                    p.box('deck',hand*X,.225,.215,.038,.024,1.561,True)
                p.rod('buff',(hand*.066,.218,1),(hand*.066,.254,1),.016,True,8)

def reveals(skin,register,sheer,deck,absolute):
    from rooms365 import reveal
    for k in (-1,1):
        reveal(skin,register,sheer,deck,absolute,k,PORT,FRONT,END,LINING)
