"""Starboard E Deck branch at the first four cabins on White Star sheet 004."""
# Study 420. White Star entrance strokes are 32–33 pixels apart.
FRONT=17.825
BACK=18.535
CENTRE=round((FRONT+BACK)/2,3)
FORE=15.7656
AFT=21.583
LEFT=7.52
SIDE=11.68
DIV=9.62
FWD_DIV=9.27
GAP=.685
HEAD=2.38
JOG=((20.72,DIV),(21.32,9.93))

def install(q,nav,box,batches,deck,face,skin,register,sheer,absolute):
    from lower36 import Wing
    from gangway409 import reveals
    from passage import height
    w=Wing((q,nav,box,batches,deck,face),'E',1,HEAD)
    w.slab(FORE,AFT,LEFT,SIDE)
    w.area(FRONT+.037,BACK-.037,7.20,7.70)
    # Fill the short returns only. The gangway and R36-128 end walls stay.
    w.wall(15.692,FORE,LEFT,7.83)
    w.wall(15.692,FORE,11.494,SIDE+.035)
    nav['obstacles'].append(['E',FORE,AFT,SIDE,SIDE+.035])
    w.side(FWD_DIV,FORE,FRONT)
    # The E-3 division steps out around E-4. Follow the sloping face and
    # bound its thickness locally rather than blocking the entire corner.
    (u,l),(v,r)=JOG
    w.side(DIV,BACK,u)
    w.side(r,v,AFT)
    outline=[(l-.037,u),(r-.037,v),(r+.037,v),(l+.037,u)]
    bottom=[(x,s,height(q,s)) for x,s in outline]
    top=[(x,s,z+HEAD) for x,s,z in bottom]
    face('shell','chalk',bottom[::-1])
    face('shell','chalk',top)
    for i in range(4):face('shell','chalk',[bottom[i-1],bottom[i],top[i],top[i-1]])
    for i in range(24):
        nav['obstacles'].append(['E',u+i*(v-u)/24,u+(i+1)*(v-u)/24,
                                 l+i*(r-l)/24-.037,l+(i+1)*(r-l)/24+.037])
    nav['eBranch413']=[CENTRE,FRONT,BACK,JOG]
    for num in (1,2,3,4):
        split=FWD_DIV if num<=2 else DIV
        L,R=(LEFT,split) if num%2 else (split,SIDE)
        x=(8.83,10.535,8.40,10.86)[num-1]
        a,b,s,sign=(FORE,FRONT,FRONT,-1) if num<=2 else (BACK,AFT,BACK,1)
        # E-3 opens inboard toward the centreline of travel. Give the
        # hinge barrel and lever 20 mm more clearance on that side.
        gap=.725 if num==3 else GAP
        w.end(s,L,x-gap/2)
        w.end(s,x+gap/2,R)
        path=[(6.85,CENTRE),(x,CENTRE)]
        if num<=2:path.append((x,16.68))
        else:
            aisle=8.57 if num==3 else 10.67
            path.extend([(x,19.05),(aisle,19.15),(aisle,20.43)])
        label=w.room(a,b,L,R,'E-'+str(num),path)
        w.opening(s,x,False,sign,label,gap,reverse=num==4,sill=.108 if num==2 else .16)
    from berths416 import furnish
    furnish(q,nav,batches,deck)
    ports=[p for p in register['starboard']['ports'] if FORE<p[0]<AFT and -8<p[1]<-6]
    assert [p[0] for p in ports]==[16.25,18.05,19.90],ports
    cells=[(FORE,FRONT,0,HEAD),(FRONT,BACK,0,HEAD),(BACK,AFT,0,HEAD)]
    reveals(ports,cells,SIDE,q,skin,sheer,deck,absolute,offsets={18.05:.05})
