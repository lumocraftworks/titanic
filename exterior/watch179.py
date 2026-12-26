"""Partial forward crew fit. Trial stacks in three levels of accommodation."""
from fittings import Parts
from craft34 import cushion

def fit(ctx):
    q,nav,box,batches,deck,face=ctx
    nav['watch179']=[]
    def unit(k,x,s,w,l,kind,axis,facing):
        nav['watch179'].append([k,x,s,w,l,kind,facing])
        nav['obstacles'].append([k,s-l/2,s+l/2,x-w/2,x+w/2])
        name='WatchBerth179' if kind=='tiered berth' else 'WatchLocker179'
        # The wing, F grade and E passage are all on their nominal datum here.
        z=deck(x,s,k)
        t=Parts(batches,name,'bow',(x,s,z),axis)
        def base(u,v):
            dx,ds=axis
            return deck(x+dx*u+ds*v,s+ds*u-dx*v,k)-z
        return t,base

    def rack(k,x,s,facing):
        # +v always faces an accessible aisle, pillows point forward.
        t,base=unit(k,x,s,.70,1.94,'tiered berth',(0,facing),facing)
        for i in (-1,1):
            u=i*.928
            for j in (-1,1):
                v=j*.308
                z=base(u,v)
                t.rod('iron',(u,v,z-.003),(u,v,1.854),.021,True,10)
                t.rod('iron',(u,v,z-.003),(u,v,z+.034),.038,True,12)
                t.rod('iron',(u,v,1.828),(u,v,1.86),.029,True,10)
            for h in (.36,1.31):
                t.box('iron',u,0,h,.032,.616,.246,True)
                t.rod('iron',(u,-.307,h+.246),(u,.307,h+.246),.016,True)
                t.box('iron',0,i*.309,h,1.854,.03,.105,True)
                t.rod('iron',(-.926,i*.308,h+.105),(.926,i*.308,h+.105),.015,True)
        for h in (.36,1.31):
            for i in range(-3,4):
                t.box('iron',i*.258,0,h,.047,.62,.033,True)
            cushion(t,'chalk',0,0,h+.033,1.81,.584,.106)
            cushion(t,'chalk',-.66*facing,0,h+.139,.36,.473,.085)
            cushion(t,'deck',.624*facing,0,h+.139,.475,.562,.053)
            t.rod('iron',(-.923*facing,.306,h+.288),(.23*facing,.306,h+.288),.015,True)
            for u in (-.88*facing,.23*facing):
                t.rod('iron',(u,.306,h+.089),(u,.306,h+.288),.013,True)
        # Face the five rungs toward the walking lane. Keep their projection
        # inside the collision footprint, including the attachment collars.
        for u in (.35*facing,.72*facing):
            t.rod('iron',(u,.329,.134),(u,.329,1.598),.016,True,10)
            for z in (.414,1.364):
                t.rod('iron',(u,.30,z),(u,.34,z),.025,True,10)
        for i in range(5):
            z=.23+i*.255
            t.rod('iron',(.35*facing,.329,z),(.72*facing,.329,z),.016,True,10)

    def locker(k,x,s=-16.59):
        t,base=unit(k,x,s,.44,.54,'Locker',(1,0),-1)
        for i in (-1,1):
            for j in (-1,1):
                u,v=i*.175,j*.184
                z=base(u,v)
                t.box('iron',u,v,z-.003,.052,.052,.117-z,True)
        t.box('deck',0,0,.099,.426,.432,1.40,True)
        t.box('deck',0,0,1.499,.438,.447,.032,True)
        t.box('port',0,.218,.132,.376,.021,1.331,True)
        for j in (-1,1):
            t.box('deck',j*.181,.232,.13,.019,.015,1.338,True)
            t.box('deck',0,.232,.121 if j<0 else 1.452,.38,.015,.019,True)
        for i in range(4):
            t.box('iron',0,.235,1.2+i*.052,.23,.024,.015,True)
        u=.126 if x>0 else -.126
        for z in (.72,.854):
            t.rod('buff',(u,.225,z),(u,.258,z),.011,True)
        t.rod('buff',(u,.258,.72),(u,.258,.854),.010,True)

    for hand in (-1,1):
        for k,centres in [('E',(.37,1.61,2.79)),('f',(.59,1.98,3.34))]:
            for i,u in enumerate(centres):
                rack(k,hand*u,-25.07 if k=='E' else -20.72,hand if i==0 else -hand)
                if k=='f':rack(k,hand*u,-18.60,hand if i==0 else -hand)
            for j in range(4):
                if k=='E':locker(k,hand*(1.08+j*.45),-21.97)
                else:locker(k,hand*(.39+j*.45))
        rack('E',hand*1.36,-19.50,hand)
        for s in (-14.97,-12.86):
            rack('E',hand*5.32,s,-hand)
    for s in (-15.15,-13.11):
        rack('f',-4.19,s,1)

    # G Deck. Keep the two forward rows on either side of the offset wall.
    for s in (-21.32,-19.20):
        rack('g',-1.06,s,-1)
        rack('g',-2.925,s,1)
    for s in (-20.72,-18.60):
        for x,hand in [(-.17,1),(1.035,-1),(1.765,1),(2.965,-1)]:
            rack('g',x,s,hand)
    for j in range(3):locker('g',-.91-.45*j,-17.26)
    for j in range(5):locker('g',-.105+.45*j,-16.59)
    for hand in (-1,1):
        for s in (-15.15,-13.11):
            rack('g',hand*4.19,s,-hand)
