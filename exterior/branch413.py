"""White Star 004. Two starboard E branches registered to the paired lights."""
FORE,LEFT,HEAD=15.7656,7.52,2.38
CENTRE,FRONT,BACK=19.90,19.50,20.30
SECOND,SECOND_FRONT,SECOND_BACK=28.10,27.70,28.50
MID,AFT=24.00,32.225
SIDE,SHOULDER,OUTER=11.68,12.057,12.35
DIV,FWD_DIV=9.62,9.27
# End of straight divider, transverse return, outboard axis.
RETURNS=((22.38,23.28,SHOULDER),(25.62,24.72,OUTER),(30.58,31.48,OUTER))

def tandem(w,door,turn):
    """The inboard cabin widens behind its neighbour to reach its own light."""
    u,v,outer=turn
    l,r=DIV,10.
    w.side(DIV,*sorted((door,u)))
    w.end(v,r-.037,outer)
    if v<u:u,v,l,r=v,u,r,l
    outline=[(l-.037,u),(r-.037,v),(r+.037,v),(l+.037,u)]
    bottom=[(x,s,w.z(s)) for x,s in outline]
    top=[(x,s,z+HEAD) for x,s,z in bottom]
    w.navface('shell','chalk',bottom[::-1])
    w.navface('shell','chalk',top)
    for i in range(4):w.navface('shell','chalk',[bottom[i-1],bottom[i],top[i],top[i-1]])
    for i in range(24):
        x,y=sorted((l+i*(r-l)/24,l+(i+1)*(r-l)/24))
        w.nav['obstacles'].append(['E',u+i*(v-u)/24,u+(i+1)*(v-u)/24,x-.037,y+.037])

def branch(w,first,axis,front,back):
    w.area(front+.037,back-.037,7.20,7.70)
    for num in range(first,first+4):
        inner=num%2==1
        forward=num<first+2
        split=FWD_DIV if num<3 else DIV
        outer=SIDE if num<3 else RETURNS[(num-3)//2][2]
        L,R=(LEFT,split) if inner else (split,outer)
        a,b=((FORE,FRONT),(BACK,MID),(MID,SECOND_FRONT),(SECOND_BACK,AFT))[(num-1)//2]
        if not inner and num>=4:
            stop=RETURNS[(num-3)//2][1]
            if forward:a=stop
            else:b=stop
        s,sign=(front,-1) if forward else (back,1)
        x=(8.83,10.535,8.40,10.813,8.40,11.10,8.40,11.035)[num-1]
        gap=.725 if num in (3,6,7) else .685
        w.end(s,L,x-gap/2)
        w.end(s,x+gap/2,R)
        path=[(6.85,axis),(x,axis)]
        light=(18.05,18.05,23.55,21.70,24.45,26.30,31.75,29.95)[num-1]
        if num==1:
            # Step inside the moving leaf before turning past the table.
            path.extend([(x,18.55),(8.565,18.43),(8.565,light)])
        elif inner:
            from detail444 import turn
            path.extend(turn(x,s,sign,light))
        else:path.append((x,light))
        label=w.room(a,b,L,R,'E-'+str(num),path)
        w.opening(s,x,False,sign,label,gap,reverse=num in (4,6,8),sill=.108 if num in (2,4) else .16)

def second(ctx):
    # Retain the four R36-128…131 and matching LowerLeaf schedule slots.
    from lower36 import Wing
    w=Wing(ctx,'E',1,HEAD)
    w.slab(MID,AFT,LEFT,OUTER)
    w.side(OUTER,MID,AFT)
    w.end(MID,LEFT,OUTER)
    tandem(w,SECOND_FRONT,RETURNS[1])
    tandem(w,SECOND_BACK,RETURNS[2])
    branch(w,5,SECOND,SECOND_FRONT,SECOND_BACK)
    w.nav['eBranch428']=[SECOND,SECOND_FRONT,SECOND_BACK]
    w.nav['eReturns428']=RETURNS

def install(q,nav,box,batches,deck,face,skin,register,sheer,absolute):
    from lower36 import Wing
    from gangway409 import reveals
    from berths416 import furnish
    w=Wing((q,nav,box,batches,deck,face),'E',1,HEAD)
    w.slab(FORE,BACK,LEFT,SIDE)
    w.slab(BACK,MID,LEFT,SHOULDER)
    w.wall(15.692,FORE,LEFT,7.83)
    w.wall(15.692,FORE,11.494,SIDE+.035)
    nav['obstacles'].append(['E',FORE,BACK,SIDE,SIDE+.035])
    w.side(SHOULDER,BACK,MID)
    w.side(FWD_DIV,FORE,FRONT)
    tandem(w,BACK,RETURNS[0])
    nav['eBranch413']=[CENTRE,FRONT,BACK,[[RETURNS[0][0],DIV],[RETURNS[0][1],10.]]]
    branch(w,1,CENTRE,FRONT,BACK)
    furnish(q,nav,batches,deck)
    ports=[p for p in register['starboard']['ports'] if FORE<p[0]<BACK and -8<p[1]<-6]
    assert [p[0] for p in ports]==[16.25,18.05,19.90],ports
    cells=[(FORE,17.1,0,HEAD),(17.1,FRONT,0,HEAD),(FRONT,BACK,0,HEAD)]
    reveals(ports,cells,SIDE,q,skin,sheer,deck,absolute)
    # Append the new rooms after R36-323 to preserve all earlier IDs.
    from branch436 import append
    from inboard437 import install as inner437
    ctx=(q,nav,box,batches,deck,face)
    append(ctx)
    inner437(ctx)
    from detail441 import install as outer441
    from detail442 import install as fit442
    outer441(ctx)
    fit442(ctx)
    from detail450 import install as crew_wash
    crew_wash(ctx)
    from watch452 import annex
    from detail454 import install as firemen_wc
    annex(ctx)
    firemen_wc(ctx)
    from detail458 import install as wash_places_g
    wash_places_g(ctx)
    from central472 import install as central_g
    central_g(ctx)
    from forward476 import install as forward_g
    forward_g(ctx)
    from branch480 import append as inner_aft_g
    inner_aft_g(ctx)
    from stair484 import install as stair_g
    stair_g(ctx)
    from c488 import install as port_c
    port_c(ctx)
    from casing492 import install as casing_f
    casing_f(ctx)
    from n500 import install as port_n
    port_n(ctx)
    from m504 import install as port_m
    port_m(ctx)
    from j508 import install as pair_j
    pair_j(ctx)
    from l512 import install as pair_l
    pair_l(ctx)
