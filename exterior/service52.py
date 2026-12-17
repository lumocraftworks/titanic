"""Partial, inferred working spaces. Station limits in Study 52."""
from lower36 import Wing
from fittings import Parts
from skin import zone

# Room, side, limits, inner and outer distances, door station, approach.
BAYS=[
 ('Forward service return',-1,16.1,19.4,2.7,4.4846,18.1,False),
 ('Linen by first casing',-1,30,33.8,2.1,4.4846,32,False),
 ('Second casing service',-1,69,72,2.1,4.4846,70.6,False),
 ('Third casing service',-1,103,105.8,2.1,4.4846,104.6,False),
 ('Forward engine access',-1,122.52,125.06,2.2,4.4846,123.8,False),
 ('After linen room',-1,168.1,171.45,1.55,4.86,170,False),
 ('Port stern accommodation',-1,199.1,202.16,7.84,6.7,201.56,True)]

def fit(ctx):
    q,nav,box,batches,deck,face=ctx
    nav['services52']=[]
    for name,hand,a,b,l,r,s,out in BAYS:
        w=Wing(ctx,'E',hand,2.39)
        lo,hi=sorted([l,r])
        w.slab(a,b,lo,hi)
        w.end(a,lo,hi);w.end(b,lo,hi);w.side(l,a,b)
        x=(lo+hi)/2
        start=181.42 if s>165 else 123.8 if s>122 else 14.32
        path=[(5.78,start),(5.78,s),(x,s)]
        if name=='Forward engine access':path.extend([(x,123.3),(x,124.47)])
        if name=='After linen room':path.append((2.33,s))
        label=w.room(a,b,lo,hi,name,path)
        w.opening(s,r,True,1 if out else -1,label,.92)
        nav['services52'].append([label,-path[-1][0],path[-1][1],-r,s])
        if out:
            # Thin part of the stern. Turn the berth fore and aft.
            t=a+1.02
            w.piece(a+.08,a+1.96,lo+.19,hi-.19,.41,.09,'iron')
            w.piece(a+.08,a+1.96,lo+.19,hi-.19,.50,.15,'chalk')
            nav['obstacles'].append(['E',a,a+1.96,-hi,-lo])
            continue
        for t in [a+.29]:
            d=Parts(batches,'Service52',zone(t),(-x,t,deck(-x,t,'E')+w.z(t)-q.levels['E']))
            width=hi-lo-.22
            depth=.31
            for j in [-1,1]:
                for k in [-1,1]:
                    d.rod('iron',(j*width/2,k*depth/2,0),(j*width/2,k*depth/2,2.07),.027,True)
            for h in [.18,.69,1.19,1.83]:
                d.box('deck',0,0,h,width,depth,.047,True)
            if name!='Forward engine access':
                nav['obstacles'].append(['E',t-depth/2,t+depth/2,-hi+.09,-lo-.09])
    # Landing returns terminate at the edges of hatches 2 and 3.
    for k,x,u,v,t,lane in [('E',3.42,-.75,.115,-.32,4.43),
                          ('f',3.65,5.42,7.13,6.29,4.43),
                          ('g',3.19,6.76,7.435,7.09,3.91)]:
        w=Wing(ctx,k,-1,2.18)
        w.slab(u,v,1.48,x)
        w.end(u,1.48,x);w.end(v,1.48,x);w.side(1.48,u,v)
        w.path([(lane,7.41 if k=='g' else 6.29 if k=='E' else 9.55),(lane,t),(1.97,t)])
    # Fan service gangways at the forward end of the F saloon.
    from ranges80 import air
    air(ctx)
    from controller84 import drives
    drives(ctx)
    for hand in [-1,1]:
        w=Wing(ctx,'m',hand,2.33)
        w.slab(74.1,79.26,2.49,8.51)
        w.end(74.1,2.49,8.51)
        w.side(2.49,74.1,79.26);w.side(8.51,74.1,79.26)
        w.path([(6.91,79.88),(6.91,77.66),(2.96,77.66)])
        for x in [4.23,6.48]:
            t=75.4
            d=Parts(batches,'Fan52','amidships',(hand*x,t,deck(x,t,'m')))
            d.box('iron',0,0,0,1.5,1.27,.2,True)
            d.rod('port',(0,.55,.97),(0,-.51,.97),.71,True,28)
            d.rod('iron',(0,-.51,.97),(0,-.59,.97),.55,True,28)
            for j in range(-3,4):
                d.rod('chalk',(j*.13,-.61,.63),(j*.13,-.61,1.31),.014,True)
            d.box('port',0,0,1.46,.73,.75,.87,True)
            nav['obstacles'].append(['m',t-.67,t+.67,hand*x-.77,hand*x+.77])
    w=Wing(ctx,'Bath',1,2.39)
    w.slab(54.47,55.96,4.07,5.48)
    w.side(4.07,54.47,55.96)
    for t in [54.47,55.96]:w.end(t,4.07,5.48)
    w.path([(5.98,55.12),(5.98,54.89),(4.55,54.89)])
