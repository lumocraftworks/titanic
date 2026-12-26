"""Starboard E. Two more transverse passages from White Star 004."""
from branch413 import AFT,LEFT,HEAD,OUTER,DIV,tandem

AXES=((36.35,35.95,36.75),(44.55,44.15,44.95))
CUTS=(AFT,40.45,48.70)
RETURNS=((33.87,32.97,OUTER),(38.83,39.73,OUTER),
         (42.07,41.17,OUTER),(47.03,47.93,OUTER))
NUMBERS=(9,10,16,17,18,19,20,21)
LIGHTS=(32.70,34.50,40.,38.15,40.90,42.75,48.25,46.40)

def room(w,i):
    axis,front,back=AXES[i//4]
    inner=i%2==0
    forward=i%4<2
    edge=CUTS[i//4+(not forward)]
    stop=RETURNS[i//2][1]
    s,sign=(front,-1) if forward else (back,1)
    a,b=sorted((s,edge if inner else stop))
    l,r,x=(LEFT,DIV,8.40) if inner else (DIV,OUTER,11.035 if NUMBERS[i]==17 else 11.10)
    gap=.685 if inner==forward else .725
    w.end(s,l,x-gap/2)
    w.end(s,x+gap/2,r)
    path=[(6.85,axis),(x,axis)]
    if inner:
        path.extend([(x,s+sign*.54),(8.57,s+sign*.72),(8.57,LIGHTS[i]),(11.60,LIGHTS[i])])
    else:path.append((x,LIGHTS[i]))
    label=w.room(a,b,l,r,'E-'+str(NUMBERS[i]),path)
    w.opening(s,x,False,sign,label,gap,reverse=not inner)

def bank(ctx):
    from lower36 import Wing
    w=Wing(ctx,'E',1,HEAD)
    w.nav['eBranch436']=AXES
    w.nav['eReturns436']=RETURNS
    w.slab(AFT,CUTS[-1],LEFT,OUTER)
    w.side(OUTER,AFT,CUTS[-1])
    # R36-137 supplies the entire shared end wall, including the step.
    for t in CUTS[:-1]:w.end(t,LEFT,OUTER)
    for i,(_,front,back) in enumerate(AXES):
        w.area(front+.037,back-.037,7.20,7.70)
        tandem(w,front,RETURNS[2*i])
        tandem(w,back,RETURNS[2*i+1])
        # Keep study 150's skirting and cornice on the unbroken faces.
        # Never run trim across a branch entrance or between the two beds.
        for limit,door in ((CUTS[i],front),(CUTS[i+1],back)):
            u,v=sorted((limit,door))
            for z,h,d in ((.018,.105,.016),(.123,.021,.021),
                          (2.285,.022,.016),(2.307,.041,.024),(2.348,.032,.033)):
                x=OUTER-.037
                w.piece(u+.037,v-.037,x-d,x,z,h,'deck')
                s=u+.037 if u==limit else v-.037-d
                w.piece(s,s+d,LEFT+.092,x-d,z,h,'deck')
    # Preserve schedule slots 132…136 ahead of the unchanged direct rooms.
    for i in range(5):room(w,i)

def append(ctx):
    from lower36 import Wing
    from berths416 import furnish
    from berths332 import BED
    w=Wing(ctx,'E',1,HEAD)
    for i in range(5,8):room(w,i)
    frames=[]
    for i,no in enumerate(NUMBERS):
        _,front,back=AXES[i//4]
        forward=i%4<2
        edge=CUTS[i//4+(not forward)]
        s,sign=(front,-1) if forward else (back,1)
        def at(distance):return s+sign*distance-(BED if forward else 0)
        if i%2==0:
            one=(7.585,at(abs(s-edge)-2.06))
            three=(8.82,at(.05))
        else:
            one=(9.68,at(.05))
            # Study 440. In E-17 and E-19 the third wardrobe is at the far end.
            three=(11.523,at(.22 if no in (17,19) else .88))
        frames.extend([(no,1,*one,1,True),(no,3,*three,-1,False)])
    q,nav,_,batches,deck,_=ctx
    furnish(q,nav,batches,deck,frames,436)
