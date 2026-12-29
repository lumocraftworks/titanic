"""Aft starboard auxiliary group. See Study 590 for the limits of the identification."""
from fittings import Parts


def install(q,nav,batches):
    beds=[[x,s,face] for s in (136.38,139.08) for x,face in ((9.20,1),(11.62,-1))]
    bore,steam,stroke=12,12,15
    nav['aux590']=dict(beds=beds,bore=bore,steam=steam,stroke=stroke)
    for x,s,face in beds:
        # Plate VIII shows four paired heads and facing valve chests.
        # Sanitary duty and nominal dimensions follow Andrews provisionally.
        nav['obstacles'].append(['ER',s-.67,s+.67,x-.49,x+.49])
        d=Parts(batches,'Auxiliary590','after',(x,s,q.levels['ER']))
        duplex(d,face,bore,stroke,steam)


def duplex(d,face,bore,stroke,steam):
    # Shared outer form. Neither the arrangement nor the assignments of
    # the four other paired symbols establish cylinder sizes (Study 595).
    d.box('port',0,0,0,.94,1.30,.12,True)
    barrel=stroke*.0254+.14
    deck=.12+barrel
    upper=deck+.72
    for y in [-.29,.29]:
        u=-face*.16
        for bottom,r in [(.12,bore*.0254/2+.035),(upper,steam*.0254/2+.04)]:
            d.rod('iron',(u,y,bottom),(u,y,bottom+barrel),r,True,16)
            for h in [bottom,bottom+barrel-.048]:
                d.rod('port',(u,y,h),(u,y,h+.048),r+.032,True,16)
        d.rod('buff',(u,y,deck),(u,y,upper),.048,True,12)
        for j in [-1,1]:
            d.rod('iron',(u,y+j*.186,deck),(u,y+j*.186,upper),.025,True)
        for h in [deck,upper-.052]:
            d.rod('port',(u,y,h),(u,y,h+.052),.088,True,12)
        d.rod('buff',(u,y,upper+barrel),(u,y,upper+barrel+.05),.085,True,12)
        d.rod('iron',(u,y,.39),(face*.235,y,.39),.115,True,12)
    d.box('iron',face*.29,0,.12,.287,1.20,.53,True)
    d.box('port',face*.29,0,.65,.328,1.26,.046,True)
    for y in [-.52,-.26,0,.26,.52]:
        for sign in [-1,1]:
            d.rod('buff',(face*.29+sign*.116,y,.696),(face*.29+sign*.116,y,.727),.024,True,6)
