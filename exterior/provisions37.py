"""Port service return at M. Inferred from the comparative E/F/G plates."""
def build(ctx):
    from lower36 import Wing
    q,nav,box,batches,deck,face=ctx
    a,b,low,high,width=q.provisions37
    mid=(low+high)/2
    L,R=low-width/2-.06,high+width/2+.06
    # The E vestibule opens onto Scotland Road. The potato store stays separate.
    w=Wing(ctx,'E',-1,2.4)
    w.slab(157.89,a,7.0754,R)
    w.end(157.89,7.0754,R)
    w.side(R,157.89,a)
    w.area(158.17,159.11,6.84,7.4)
    w.end(a,7.0754,high-width/2)
    w.piece(a,b,mid,R,2.4,.04)
    w.piece(a,b,mid-.03,mid+.03,-2.61,5)
    w.piece(a,b,R-.03,R+.03,-2.61,5)
    w.piece(b,b+.06,mid,R,-.05,2.45)
    # Enclosed F landing. A separate service circuit from the second-class alley.
    w=Wing(ctx,'l',-1,2.31)
    w.slab(b,163.07,L,R)
    w.end(163.07,L,R)
    for x in [L,R]:w.side(x,b,163.07)
    w.piece(a,b,mid,R,-.085,.085,'deck')
    w.piece(a,b,L,mid,2.31,.04)
    w.piece(a,b,L-.03,L+.03,-2.44,4.75)
    w.end(a,L,R)
    w=Wing(ctx,'i',-1,2.19)
    w.slab(158.71,a,4.81,mid)
    w.end(158.71,4.81,mid)
    # Continue outboard to the flour store across the lower landing.
    w.piece(a,b,L,mid,-.085,.085,'deck')
    w.piece(a,b,mid-.03,mid+.03,0,2.44)
    w.piece(b,b+.05,L,mid,0,2.44)
    nav['lowerPaths'].append([[-5.78,148.1,'E'],[-5.78,158.64,'E'],[-high,158.64,'E'],
       [-high,162.41,'l'],[-low,162.41,'l'],[-low,159.1,'i'],[-3.95,159.1,'i']])
