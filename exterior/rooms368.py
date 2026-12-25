"""D Deck inner cabins, aligned to the projected No. 5 and 6 hatch faces."""
from math import pi
from returns306 import CROSS, BAND, INNER, LINING
from rooms364 import JAMB

# Existing projected edges. Check against cargo37 in the exported model.
H5=190.9476
H6=195.912
ENDS=.060
CASING=.90
WALL=.08
HALF=LINING/2

def bands():
    for sign,edge in [(-1,H5),(1,H6)]:
        wall=round(CROSS+sign*BAND/2,4)
        first,last=sorted((wall+sign*HALF,edge-sign*ENDS))
        yield sign,wall,edge,round(first,4),round(last,4)

def layout():
    # Port row, centre strip and starboard row on the comparative plate.
    # Keep the faint middle strips closed pending identification.
    for sign,wall,edge,a,b in bands():
        for k in (-1,1):
            n='Second-class cabin · '+('port' if k<0 else 'starboard')+' inner '+('forward' if sign<0 else 'after')
            code=('P' if k<0 else 'S')+('F' if sign<0 else 'A')+'368'
            l,r,x=(-INNER+.05,-WALL/2,-1.46) if k<0 else (CASING+WALL/2,INNER-.05,2.235)
            yield n,code,k,x,sign,wall,edge,a,b,l,r

def doors():
    # Shared through the 364 leaf generator. Fore/aft describe the
    # face of the room, i.e. a forward cabin opens from its aft face.
    for n,_,k,x,sign,wall,*rest in layout():
        yield n,k,x,wall,'aft' if sign<0 else 'fore',k

def build(q,nav,area,solid,box):
    z=q.levels['j']
    nav.update(rooms368=[],fit368=[],routes368=[],starts368=[])
    def plate(mat,l,r,a,b,h,H):
        box('shell',mat,(l+r)/2,(a+b)/2,z+h,r-l,b-a,H)
    def wall(a,b,l,r):
        solid('j',a,b,l,r,2.68)
    for sign,t,edge,a,b in bands():
        # C and E do not supply either surface here. No D slab in the hatch.
        u,v=sorted((t,edge))
        area('j',u,v,-INNER,INNER)
        plate('deck',-INNER,INNER,u,v,-.12,.12)
        for l,r in [(-INNER,0),(0,INNER)]:plate('chalk',l,r,u,v,2.68,.09)
        wall(*sorted((edge,edge-sign*ENDS)),-INNER+.05,INNER-.05)
        # No public route or functional assignment inside the centre casing.
        for x in [0,CASING]:wall(a,b,x-WALL/2,x+WALL/2)
        nav['obstacles'].append(['j',a,b,WALL/2,CASING-WALL/2])
        cursor=-INNER
        for x in sorted(d[2] for d in doors() if d[3]==t):
            wall(t-HALF,t+HALF,cursor,x-JAMB)
            plate('deck',cursor,x-JAMB,t-.06,t+.06,0,.105)
            plate('chalk',x-JAMB,x+JAMB,t-HALF,t+HALF,2.04,.64)
            cursor=x+JAMB
        wall(t-HALF,t+HALF,cursor,INNER)
        plate('deck',cursor,INNER,t-.06,t+.06,0,.105)
    for n,code,k,x,sign,t,edge,a,b,l,r in layout():
        nav['rooms368'].append([n,a,b,l,r])
        def fit(kind,X,S,w,d,face):
            assert l<X-w/2<X+w/2<r and a<S-d/2<S+d/2<b,(n,kind)
            nav['fit368'].append([n,kind,X,S,w,d,face])
            nav['obstacles'].append(['j',S-d/2,S+d/2,X-w/2,X+w/2])
        fit('Pair',l+.369,(a+b)/2,.654,1.944,1)
        if k<0:fit('Pair',r-.369,(a+b)/2,.654,1.944,-1)
        fit('Basin',x,edge-sign*(ENDS+.26),.726,.43,sign)
        s=t+sign*.97
        nav['starts368'].append([code,n,x,s,pi if sign>0 else 0])
        nav['routes368'].append([[k*3.65,CROSS,'j'],[x,CROSS,'j'],[x,s,'j']])

def outfit(q,nav,batches,deck):
    from rooms365 import berth
    from rooms364 import washstand
    from fittings import Parts
    # Shared Olympic comparison, with the stands facing the transverse passage.
    for _,kind,x,s,w,d,k in nav['fit368']:
        part=Parts(batches,'Inboard368','stern',(x,s,deck(x,s,'j')),(k,0))
        if kind=='Basin':washstand(part,w,d)
        else:berth(part,w,d)
