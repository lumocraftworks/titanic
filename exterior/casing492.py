"""Comparative inboard cells abaft D. Preserve the outer survey and its doors."""
from court131 import berth
from doors29 import leaves
from fittings import Parts
from skin import zone

D=22.1764
E=38.6356
CASE=2.82
ROW=4.95
LANE=5.35
GATE=4.03
WIDTH=.710


def station(n):
    return round(D+n*.9144,4)


def furnish(w,u,s,dx,ds,head):
    def floor(x,t):
        return w.deck(x,t,w.k)+w.z(t)-w.q.levels[w.k]
    x=w.x(u)
    p=Parts(w.batches,'CasingBerth492',zone(s),(x,s,floor(x,s)),(dx,ds))
    berth(w,p,dx,ds,head,1.95,.59,floor,edge='CasingEdge492')
    width,length=(1.95,.59) if dx else (.59,1.95)
    w.nav.setdefault('fit492',[]).append([w.k,x,s,width,length])
    w.nav['obstacles'].append([w.k,s-length/2,s+length/2,x-width/2,x+width/2])


def install(ctx):
    from lower36 import Wing
    assert len(ctx[1]['lowerRooms'])==355
    for hand in (-1,1):
        w=Wing(ctx,'f',hand,2.19)
        B=station
        w.slab(B(2),E,CASE,ROW)
        w.side(CASE,B(2),E)
        w.end(B(2),0,ROW)
        w.end(E,CASE,3.73)
        # First cell on each side has no readable opening against Fans.
        for a,b in [(2,6),(7,11),(12,14)]:w.side(ROW,B(a),B(b))
        for n in (4,9,14):w.end(B(n),CASE,ROW)
        for n in (6,11):w.side(CASE+.47,B(n),B(n+1))
        start=[(4.43,23.10),(LANE,23.10)]
        name='Third-class cabin beside casing'
        doors=[(6,-1),(7,1),(11,-1),(12,1)]
        if hand>0:
            doors.append((16,-1))
            w.side(ROW,B(14),B(16))
        for n,sign in doors:
            s=B(n)
            q=B(n-sign*.5)
            a,b=sorted([s,B(n+2*sign)])
            w.end(s,CASE,GATE-WIDTH/2)
            w.end(s,GATE+WIDTH/2,ROW)
            label=w.room(a,b,CASE,ROW,name,start+[(LANE,q),(GATE,q),(GATE,s+.92*sign)])
            w.opening(s,GATE,False,sign,label,WIDTH)
            leaves[-1]['study']=492
            furnish(w,(CASE+ROW)/2,s+sign*1.48,sign,0,-sign*hand)
        if hand<0:
            # The port end enters directly from the alley instead of the
            # transverse terminal return printed on the opposite hand.
            s=B(14)+.56
            w.side(ROW,B(14),s-WIDTH/2)
            w.side(ROW,s+WIDTH/2,E)
            label=w.room(B(14),E,CASE,ROW,name,start+[(LANE,s),(ROW-.91,s)])
            w.opening(s,ROW,True,-1,label,WIDTH)
            leaves[-1]['study']=492
            furnish(w,(CASE+ROW)/2,E-.425,1,0,1)
            furnish(w,CASE+.355,B(14)+1.54,0,-1,-1)
