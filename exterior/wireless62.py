"""Marconi flat top. Local y is forward. Read figs 3–12, study 62."""
from math import cosh,cos,sin,tau
from fittings import Parts

def antenna(q,batches,deck,axis):
    end,feed,sag=q.aerial
    y=-feed
    x=q.wirelessX
    z=deck(x,feed,'T')+2.99
    mast=Parts(batches,'Wireless','bridge',(x,feed,z))
    mast.box('deck',0,0,-.015,.254,.254,1.539)
    for h in (.02,1.28,1.48):mast.box('iron',0,0,h,.282,.282,.041)
    for i in (-1,1):
        for j in (-1,1):
            mast.rod('iron',(i*.63,j*.59,-.02),(i*.12,j*.12,1.30),.014,n=6)
            mast.box('iron',i*.63,j*.59,-.02,.114,.10,.06,True)
    mast.rod('iron',(0,0,1.51),(0,0,1.94),.071)
    for h in (1.55,1.65,1.75,1.85):
        mast.rod('chalk',(0,0,h),(0,0,h+.045),.145,n=16)
    # Strain is taken by a separate eye and two linked ebonite rods.
    mast.box('iron',0,-.78,-.03,.18,.2,.08)
    for h in (.08,.56):
        mast.rod('iron',(0,-.78,h-.05),(0,-.78,h+.47),.022)
        mast.rod('port',(0,-.78,h),(0,-.78,h+.39),.053)
        mast.sweep('iron',[[(r*cos(tau*j/16),-.78+r*sin(tau*j/16),H) for j in range(16)]
                           for r,H in [(.116,h+.31),(.042,h+.4)]])
    d=Parts(batches,'Aerial','bridge',(0,0,0))
    top=q.masthead-4
    a=axis(q.foremast,top)[1]-4
    b=-end-1.524
    span=(-3.048,-1.2192,1.2192,3.048)
    for u,s,hand in [(a,q.foremast,1),(b,q.mainmast,-1)]:
        P=axis(s,top)
        d.rod('deck',(-3.09,u,top-.5),(3.09,u,top-.5),.059)
        d.rod('iron',(-.12,P[1],top),(.12,P[1],top),.17,n=12)
        for sign in (-1,1):
            d.rod('iron',(sign*.11,P[1],top),(sign*.145,P[1],top),.203,n=12)
        for X in span:
            # Short forward bridle and separate four-span after pendant.
            knee=(X*.48,u+hand*3,top-.21)
            d.rod('iron',(X,u,top-.5),knee,.016,n=5)
            if hand<0:
                joint=(0,P[1]+4,top-.08)
                d.pipe('iron',[knee,(X*.24,(knee[1]+joint[1])/2,top-.69),joint],.014,n=5)
                d.rod('iron',knee,(knee[0],knee[1]-.14,knee[2]),.05)
            else:d.rod('iron',knee,P,.016,n=5)
        if hand<0:d.rod('iron',joint,P,.025)
    left=a-1.524
    tap=(left-end)/2
    for X in span:
        drop=sag*(1.12 if abs(X)>2 else 1)
        def h(t):return top-.5-drop*(cosh(1)-cosh(2*t-1))/(cosh(1)-1)
        d.pipe('iron',[(X,left+(-end-left)*i/40,h(i/40)) for i in range(41)],.015,n=5)
        for u in [a,-end]:
            d.rod('iron',(X,u,top-.5),(X,u-1.524,top-.5),.034,n=6)
            for shift in [.09,1.43]:
                d.rod('port',(X,u-shift,top-.5),(X,u-shift-.105,top-.5),.069,n=8)
        d.rod('buff',(X,tap-.08,h(.5)),(X,tap+.08,h(.5)),.037)
        def point(t):
            return X+t*(x-X),tap+t*(y-.78-tap),h(.5)+t*(z+1.03-h(.5))-.72*t*(1-t)
        d.pipe('iron',[point(i/20) for i in range(21)],.013,n=5)
        mast.pipe('iron',[(0,-.78,1.03),(X*.06,-.52,1.22),(X*.06,-.16,1.9),(0,0,1.94)],.009,n=5)
