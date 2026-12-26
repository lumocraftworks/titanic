"""Starboard E Deck branch at the first four cabins on White Star sheet 004."""
CENTRE=18.15
FRONT=17.715
BACK=18.585
FORE=15.7656
AFT=21.583
LEFT=7.52
SIDE=11.56
DIV=9.47
HEAD=2.38
JOG=((20.26,DIV),(21.32,9.93))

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
    w.side(DIV,FORE,FRONT)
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
        x,L,R=(8.51,LEFT,DIV) if num%2 else (10.45,DIV,SIDE)
        a,b,s,end,sign=(FORE,FRONT,FRONT,16.68,-1) if num<=2 else (BACK,AFT,BACK,20.43,1)
        w.end(s,L,x-.41)
        w.end(s,x+.41,R)
        label=w.room(a,b,L,R,'E-'+str(num),[(6.85,CENTRE),(x,CENTRE),(x,end)])
        w.opening(s,x,False,sign,label,.82)
    ports=[p for p in register['starboard']['ports'] if FORE<p[0]<AFT and -8<p[1]<-6]
    assert [p[0] for p in ports]==[16.25,18.05,19.90],ports
    cells=[(FORE,FRONT,0,HEAD),(FRONT,BACK,0,HEAD),(BACK,AFT,0,HEAD)]
    reveals(ports,cells,SIDE,q,skin,sheer,deck,absolute)
