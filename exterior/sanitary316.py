"""D transverse bath passage, Love 006. All distances in metres."""
from forward299 import CROSS, PORT, height

# Marked partitions, forced to the common forward alley edge.
BATHS=(PORT[1],-3.04,-1.01,1.055,3.02)
FORE=23.83
AFT=30.41
WIDTH=.79
GAP=WIDTH+.084
HEAD=2.04

def rooms():
    # Place the hinge against the closest partition. Maintain 140 mm for
    # stops, hardware and the stowed leaf beside the return.
    a,b=CROSS
    for n,(l,r,x) in enumerate(zip(BATHS,BATHS[1:],(-3.61,-2.47,-.44,1.625)),1):
        yield f'Forward bath {n}',FORE,a,l,r,x,a,-1 if n==1 else 1,-1
    yield 'Forward gentlemen’s lavatory',b,AFT,-3.04,3.02,-1.09,b,1,1

def partitions(nav,area,block,floor,cover,side,end,base,top,edge):
    # One continuous backing across the bath fronts. Interior end caps at
    # x=-1.01 and +1.055 read as bright seams in D-38 and D-39.
    end(FORE,BATHS[0],BATHS[-1])
    for label,a,b,l,r,x,s,hand,into in rooms():
        area('d',a,b,l,r)
        floor(max(edge,l),r,a,b)
        cover(l,r,a,b)
        # A single lining is shared between adjacent cubicles.
        if l!=PORT[1]:side(l,a,b)
        if r==BATHS[-1]:side(r,a,b)
        if into>0:end(b,l,r)
        block('chalk',x-GAP/2,x+GAP/2,s-.04,s+.04,lambda v:base(v)+HEAD,top)
    for s in CROSS:
        cursor=PORT[1]
        for _,_,_,_,_,x,u,_,_ in rooms():
            if u!=s:continue
            end(s,cursor,x-GAP/2)
            cursor=x+GAP/2
        from forward299 import STBD
        end(s,cursor,BATHS[-1] if s==CROSS[0] else STBD[0])

def leaves(q,batches,deck):
    from fittings import Parts
    from doors29 import record,leaves
    for label,a,b,l,r,x,s,hand,into in rooms():
        z=deck(x,s,'d')+height(q,s)-q.levels['d']
        origin=(x,s,z)
        axis=(hand,0)
        leaf=Parts(batches,'BathLeaf316','bridge',origin,axis)
        record(leaf,WIDTH,HEAD-.012,label,'public')
        leaves[-1].update(level='d',turn=-hand*into,study=316)
        stop=Parts(batches,'BathJamb316','bridge',origin,axis)
        stop.box('chalk',0,0,HEAD-.023,GAP+.10,.115,.08)
        leaf.box('deck',0,0,.026,WIDTH,.045,HEAD-.038,True)
        for sign in (-1,1):
            stop.box('chalk',sign*(GAP/2-.015),0,0,.05,.115,HEAD)
            for h in (.14,.74,1.91):
                leaf.box('deck',0,sign*.025,h,WIDTH-.06,.011,.061,True)
            for j in (-1,1):
                leaf.box('deck',j*(WIDTH/2-.068),sign*.025,.17,.067,.011,1.74,True)
            u=WIDTH/2-.095
            leaf.box('buff',u,sign*.029,.91,.058,.012,.16,True)
            leaf.rod('buff',(u,sign*.03,1),(u,sign*.082,1),.017,True,8)
            leaf.rod('buff',(u,sign*.082,1),(u-.09,sign*.082,1),.017,True,8)
