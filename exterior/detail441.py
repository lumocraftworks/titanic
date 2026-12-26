"""E Deck tandem fittings. White Star 004 marks, comparative D332 sections."""
from math import cos, sin, tau
from fittings import Parts
from mirrors220 import plate
from passage import height


def place(ctx,study,number,kind,left,right,u,v,face,*,split=None):
    """Measure both banks from their own entrance, positive into the cabin."""
    q,nav,_,batches,deck,_=ctx
    name=f'E-{number}'
    _,a,b,l,r,_=next(row for row in nav['lowerRooms'] if row[5]=='E Deck · '+name)
    j=-1 if number in (1,2,5,6,9,10,18,19) else 1
    wall=a if j>0 else b
    assert l<left<right<r and 0<u<v<b-a,(name,kind,u,v)
    x,s=(left+right)/2,wall+j*(u+v)/2
    w,d=right-left,v-u
    # Two W marks can share a carcass. Record each fixed front separately.
    spans=((u,v),) if split is None else ((u,split),(split,v))
    for start,end in spans:
        nav[f'fit{study}'].append([name,kind,x,wall+j*(start+end)/2,w,end-start,face])
    nav['obstacles'].append(['E',s-d/2,s+d/2,left,right])
    fx,fs={'out':(1,0),'in':(-1,0),'door':(0,-j),'back':(0,j)}[face]
    def base(X,S):return deck(X,S,'E')+height(q,S)-q.levels['E']
    p=Parts(batches,f'E{study}'+kind.split()[0],'bridge',(x,s,base(x,s)),(-fs,fx))
    span,depth=(d,w) if fx else (w,d)
    U,V=span/2,depth/2
    def floor(u,v):return base(x-fs*u+fx*v,s+fx*u+fs*v)-p.origin.z-.002
    def box(u,v,z,width,deep,h,m='deck'):
        p.box(m,u,v,z,width,deep,h,True)
    def plinth():
        outline=[(-U+.018,-V+.018),(U-.018,-V+.018),(U-.018,V-.047),(-U+.018,V-.047)]
        p.sweep('deck',[[(u,v,floor(u,v) if z==0 else z) for u,v in outline] for z in (0,.087)],True)
    if kind=='Wardrobe':
        # Comparative fixed front. Keep its stepped moulding and pull
        # inside the collision envelope, including the shallow corner cases.
        plinth()
        box(0,-.019,.087,span-.024,depth-.062,1.756)
        box(0,-.008,1.843,span-.012,depth-.024,.026)
        box(0,0,1.869,span,depth,.031)
        for i,(start,end) in enumerate(spans):
            width=span if split is None else end-start
            centre=0 if split is None else j*((start+end)/2-(u+v)/2)
            box(centre,V-.043,.117,width-.055,.016,1.693)
            for sign in (-1,1):
                box(centre+sign*(width/2-.051),V-.030,.117,.047,.012,1.693)
            for z,h in ((.117,.058),(.644,.053),(1.753,.057)):
                box(centre,V-.030,z,width-.149,.012,h)
            side=j*(1-2*i) if split is not None else (j if face=='in' and u>2 else 1)
            box(centre+side*(width/2-.051),V-.014,.937,.031,.024,.047,'buff')
    elif kind=='Dressing table':
        for u in (-U+.042,U-.042):
            for v in (-V+.048,V-.048):
                z=floor(u,v)
                p.sweep('deck',[[(u+i*half,v+j*half,h) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
                                for h,half in ((z,.016),(.558,.024),(.634,.024))],True)
        box(0,-.015,.630,span-.038,depth-.06,.114)
        box(0,V-.038,.646,span-.080,.016,.082)
        box(0,V-.017,.677,.112,.030,.019,'buff')
        box(0,0,.744,span,depth,.035)
    else:
        assert kind=='Washstand'
        plinth()
        box(0,-.017,.087,span-.04,depth-.05,.71)
        for sign in (-1,1):
            box(sign*.168,V-.033,.151,.297,.022,.553)
            box(sign*.053,V-.013,.64,.026,.026,.049,'buff')
        box(0,0,.797,span,depth,.041,'chalk')
        # No assumed pair of supply taps. The index stops at D Deck.
        ring=[(cos(i*tau/16),sin(i*tau/16)) for i in range(16)]
        p.sweep('chalk',[[(i*r,.04+j*r*.722,z) for i,j in ring]
                         for r,z in ((.182,.838),(.254,.925),(.233,.928),(.131,.844),(.036,.841))],True)
        p.rod('iron',(0,.04,.84),(0,.04,.847),.022,True,8)
        box(0,-V+.021,.838,span-.044,.042,1.05)
        box(0,-V+.05,1.112,.454,.016,.688,'iron')
        plate(p,-V+.058,1.112,.454,.688,'E tandem washstand')
        for u in (-.291,.291):
            for z in (1.237,1.536):box(u,-V+.102,z,.109,.124,.024)


def install(ctx):
    ctx[1]['fit441']=[]
    for n in (4,6,8,10,17,19,21):
        # The pair beside berth 1 faces the aisle, as in compact D-36/37.
        # Bring both catches forward of the adjacent basin or table.
        # The offset seam is a working fit. No sliding mechanism is assumed.
        place(ctx,441,n,'Wardrobe',10.050,10.585,2.055,2.893,'out',split=2.315)
        # W beside no. 3 and D.T./W.B. are independent choices on the print.
        right=11.94 if n==4 else 12.22
        u=.11 if n in (6,10,21) else 2.31
        place(ctx,441,n,'Wardrobe',right-.540,right,u,u+.560,'in')
        if n in (10,19):
            place(ctx,441,n,'Dressing table',10.69,11.404,2.47,2.91,'door')
        else:
            left,right=(10.616,11.364) if n==4 else (10.65,11.462)
            place(ctx,441,n,'Washstand',left,right,2.425,2.91,'door')
    from detail446 import install as first_pair
    first_pair(ctx)
