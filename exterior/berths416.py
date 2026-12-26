"""White Star 004. Fixed lower beds and folded no. 2 positions, E-1 to E-8."""
from berths332 import BED,SPAN
from fittings import Parts
from passage import height

# Cabin, printed lower, inboard edge, forward edge, facing, folded upper.
# E-1 shows position 2 but does not establish a folding mechanism.
FRAMES=((1,1,7.585,16.990,1,True),
        (2,1,9.330,16.990,1,False),(2,3,10.928,16.990,-1,False),
        (3,1,7.585,21.940,1,True),(3,3,8.820,20.350,-1,False),
        (4,1,9.680,20.350,1,True),(4,3,11.230,21.180,-1,False),
        (5,1,7.585,24.086,1,True),(5,3,8.820,25.676,-1,False),
        (6,1,9.680,25.676,1,True),(6,3,11.523,24.846,-1,False),
        (7,1,7.585,30.165,1,True),(7,3,8.820,28.550,-1,False),
        (8,1,9.680,28.550,1,True),(8,3,11.523,29.380,-1,False))

def furnish(q,nav,batches,deck,frames=FRAMES,study=416):
    rows=nav['fit'+str(study)]=[]
    def datum(x,s):return deck(x,s,'E')+height(q,s)-q.levels['E']
    U,V=BED/2,SPAN/2
    for room,no,left,front,k,upper in frames:
        x,s=left+V,front+U
        rows.append(['E-'+str(room),no,x,s,SPAN,BED,k,upper])
        nav['obstacles'].append(['E',front,front+BED,left,left+SPAN])
        z=datum(x,s)
        part=Parts(batches,'Berth'+str(study),'bridge',(x,s,z),(0,k))
        def box(m,u,v,h,L,W,H):part.box(m,u,v,h,L,W,H,True)
        def pad(u,z,w,d,h):
            a,b=w/2,d/2
            c=.044
            edge=[(-a+c,-b),(a-c,-b),(a,-b+c),(a,b-c),(a-c,b),(-a+c,b),(-a,b-c),(-a,-b+c)]
            part.sweep('chalk',[[(u+i*f,j*f,z+t) for i,j in edge]
                                for t,f in ((0,.975),(.022,1),(h-.018,1),(h,.968))],True)
        # Match the 332 frame profile. Keep all four shoes on the E grade.
        head=k if (room,no) in ((3,1),(4,3),(5,3),(6,1),(7,1),(8,3)) else -k
        if study==436:
            # Pillow toward the nearer room end, reversing the stagger aft.
            head=k if (room in (10,16,19,20))==(no==1) else -k
        box('deck',0,0,.328,BED-.044,SPAN-.024,.101)
        pad(0,.429,BED-.068,SPAN-.041,.134)
        pad(head*(U-.237),.563,.334,.514,.092)
        for sign in (-1,1):
            u=sign*(U-.016)
            crest=.982 if sign==head else .817
            for v in (-V+.021,V-.021):
                shoe=datum(x+k*v,s+k*u)-z-.003
                part.sweep('deck',[[(u+.016*r*i,v+.021*r*j,h) for i,j in
                                    ((-1,-1),(1,-1),(1,1),(-1,1))]
                                    for h,r in ((shoe,1),(crest-.01,1),(crest+.011,.6),(crest+.049,1))],True)
            box('deck',u,0,.426,.025,SPAN-.06,.052)
            part.sweep('deck',[[(u+.016*i,v,crest+h) for i,h in
                                ((-1,lift),(1,lift),(1,-.048),(-1,-.048))]
                                for v,lift in ((-V+.025,0),(-.086,.037),(.086,.037),(V-.025,0))],True)
            for n in range(-3,4):box('deck',u,n*.079,.478,.017,.017,crest-.526)
        if upper:
            box('deck',0,-V+.052,1.427,BED,.104,.702)
            for u in (-.466,.466):
                box('deck',u,-V+.111,1.51,.826,.014,.531)
                box('buff',u,-V+.126,2.064,.103,.025,.028)
                part.rod('iron',(u-.085,-V+.12,1.456),(u+.085,-V+.12,1.456),.019,True,8)
