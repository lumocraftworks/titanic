"""The inboard and outboard rows on either side of No. 2 hatch."""
from central472 import WIDTH

# Local positive x is outboard. Limits, transverse door and inside stop.
BAYS={
    'A':(.115,3.82,3.17,5.12,4.145,2.75),
    'B':(-.07,2.85,5.99,8.05,7.10,1.31),
    'C':(3.82,6.56,6.30,8.60,7.45,4.865),
    'D':(3.82,6.56,3.17,6.30,5.56,5.19),
}


def cabin(w,key):
    from detail482 import furnish
    a,b,l,r,x,stop=BAYS[key]
    sign=-1 if key=='B' else 1
    s=b if sign<0 else a
    w.end(s,l,x-WIDTH/2)
    w.end(s,x+WIDTH/2,r)
    path=[(4.23*w.hand,-1.41),(4.23*w.hand,-.33)]
    if key=='A':path.append((x,-.33))
    else:
        path.extend([(5.56,-.33),(5.56,3.335)])
        if key!='D':path.append((x,3.335))
    label=w.room(a,b,l,r,'Forward third-class cabin',path+[(x,stop)])
    w.opening(s,x,False,sign,label,WIDTH,reverse=key=='D')
    furnish(w,key)


def side(w):
    if w.hand>0:
        w.slab(-.78,.115,-3.17,3.17)
        w.end(.115,-3.17,3.17)
        w.area(-1.17,-.68,3.7,4.86)
        # Existing landing panels in lower_bank close this side.
        from stair484 import INNER,RETURN
        w.nav['obstacles'].append(['g',-.82,-.74,4.81,INNER])
        # The head passage continues to the aft-facing cabin door.
        w.slab(-.78,-.07,5.99,RETURN)
        w.side(RETURN,-.78,-.07)
    else:w.end(-.78,4.95,5.99)
    for a,b,r in [(-.78,-.07,5.99),(-.07,.115,8.05),(.115,2.85,8.05),
                  (2.85,3.82,8.60),(3.82,6.56,8.60)]:
        cuts=(3.17,5.12,5.99,r) if r>5.99 else (3.17,5.12,r)
        for l,u in zip(cuts,cuts[1:]):w.slab(a,b,l,u)
    for x,a,b in [(3.17,.115,6.56),(5.12,.115,3.82),(5.99,-.07 if w.hand>0 else -.78,2.85),
                  (6.30,3.82,6.56),(8.05,-.07,2.85),(8.60,2.85,6.56)]:
        w.side(x,a,b)
    w.end(-.07,5.99,8.05)
    w.end(2.85,8.05,8.60)
    w.end(6.56,3.17,8.60)
    # Keep the six earlier schedule positions. Append the inner aft pair.
    for key in ('B','A','C'):cabin(w,key)


def append(ctx):
    from lower36 import Wing
    assert len(ctx[1]['lowerRooms'])==352
    for hand in (1,-1):cabin(Wing(ctx,'g',hand,2.21),'D')
