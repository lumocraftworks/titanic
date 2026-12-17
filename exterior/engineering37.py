"""Asymmetric ladderways by L. Study 37. Widths and exact endpoints provisional."""
def build(ctx):
    from lower36 import Wing
    q,nav,box,batches,deck,face=ctx
    _,_,_,x,a,b,w=q.engineering37[0]
    _,_,_,s,u,v,span,_=q.engineering37[1]
    # Port fore-and-aft flight to the mess passage.
    e=Wing(ctx,'E',-1,2.39)
    e.slab(b,139.99,9.8354,11.8)
    e.side(11.8,b,139.99)
    e.end(139.99,9.8354,11.8)
    e.area(139.11,139.88,9.41,10.31)
    for t in [10.51,11.71]:e.piece(a,b,t-.03,t+.03,-2.47,4.86)
    e.piece(a,b,10.51,11.71,2.39,.04)
    e.end(a,10.51,11.71)
    f=Wing(ctx,'l',-1,2.27)
    f.piece(a,b,10.51,11.71,-.085,.085,'deck')
    f.end(b,10.51,11.71)
    nav['lowerPaths'].append([[-8.54,148.1,'E'],[-8.54,139.52,'E'],[x,139.52,'E'],[x,121.05,'l']])
    # Transverse flight outboard to the starboard assistants' landing.
    e=Wing(ctx,'E',1,2.39)
    e.slab(s-.61,s+.61,8.98,v)
    e.area(s-.45,s+.45,8.65,9.23)
    for t in [s-.61,s+.61]:
        e.end(t,8.98,v)
        e.piece(t-.03,t+.03,v,u,-2.48,4.87)
    e.piece(s-.61,s+.61,v,u,2.39,.04)
    e.side(u,s-.61,s+.61)
    f=Wing(ctx,'l',1,2.27)
    f.slab(137.89,s-.61,10.51,13.44)
    f.side(10.51,137.89,s-.61)
    f.end(137.89,11.71,13.44)
    f.slab(s-.61,s+.61,u,13.44)
    f.end(s+.61,u,13.44)
    f.side(13.44,137.89,s+.61)
    f.piece(s-.61,s+.61,10.51,u,-.085,.085,'deck')
    nav['lowerPaths'].append([[8.31,123.17,'E'],[8.31,s,'E'],[13.04,s,'l'],
                              [13.04,138.61,'l'],[11.09,138.61,'l'],[11.09,121.05,'l']])

def shop_landing(w,a,b):
    """Inferred F–G ladderways beside the casing. Keep L closed."""
    x,u,v,width=w.q.shop49
    fore,aft=u-1.26,v+1.26
    low=w.k=='i'
    start,end=(fore,u) if low else (v,aft)
    w.side(10.51,a,start)
    w.side(10.51,end,b)
    w.area(start,end,9.08,10.51)
    w.piece(start,end,9.08,10.51,-.085,.085,'deck')
    # Stop the upper lining against the existing 40 mm stair cheek.
    # Extending it over the lower landing left an open-ended blind pocket.
    cheek=u-.04
    if low:
        w.piece(fore,u,9.08,10.51,w.head,.04)
    else:
        w.piece(cheek,aft,9.08,10.51,w.head,.04)
    w.end(fore if low else aft,9.08,10.51)
    w.side(9.08,fore if low else cheek,aft)
    if low:
        w.piece(aft-.037,aft+.037,9.08,10.51,0,w.q.levels["l"]-w.z(u))
        gap=w.q.levels['l']-w.z(u)-w.head
        w.piece(cheek,aft,9.043,9.117,w.head,gap)
        w.piece(u,aft,10.473,10.547,w.head,gap)
        # Close the pocket over the G landing without lowering stair headroom.
        w.piece(cheek,u,9.08,10.51,w.head,gap+2.15)
        X=w.x(x)
        lane=w.x(11.09)
        lower=w.x(10.89 if w.hand<0 else 11.09)
        w.nav['lowerPaths'].append([[lane,121.05,'l'],[lane,v+.63,'l'],[X,v+.63,'l'],
                                   [X,u-.63,'i'],[lower,u-.63,'i'],[lower,121.05,'i']])
