"""Partial, inferred working spaces. Station limits in Study 52."""
from lower36 import Wing
from fittings import Parts
from skin import zone
from passage import N_IN,N_LANE,O_TURN,O_LANE,O_JOIN

# Room, side, limits, inner and outer distances, door station, approach.
BAYS=[
 ('Forward service return',-1,16.1,19.4,2.7,4.4846,18.1,False),
 ('Linen by first casing',-1,30,33.8,2.1,4.4846,32,False),
 ('Second casing service',-1,69,72,2.1,4.4846,70.6,False),
 ('Third casing service',-1,103,105.8,2.1,4.4846,104.6,False),
 ('Forward engine access',-1,122.52,125.06,2.2,4.4846,123.8,False),
 ('After linen room',-1,168.1,171.45,1.55,N_IN,170,False),
 ('Port stern accommodation',-1,199.1,202.16,7.66,6.7,201.56,True)]

def doorway(out):
    return .86 if out else .92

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
        if name=='After linen room':path=[(N_LANE,start),(N_LANE,s),(2.33,s)]
        if out:path=[(N_LANE,start),(N_LANE,O_TURN),(O_LANE,O_TURN),(O_LANE,O_JOIN),(5.78,O_JOIN),(5.78,s),(x,s)]
        label=w.room(a,b,lo,hi,name,path)
        w.opening(s,r,True,1 if out else -1,label,doorway(out))
        nav['services52'].append([label,-path[-1][0],path[-1][1],-r,s])
        def unit(kind,t,width,depth,axis=(1,0)):
            z=deck(-x,t,'E')+w.z(t)-q.levels['E']
            d=Parts(batches,kind+'181',zone(t),(-x,t,z),axis)
            nav.setdefault('services181',[]).append(['E',-x,t,width,depth,kind])
            nav['obstacles'].append(['E',t-depth/2,t+depth/2,-x-width/2,-x+width/2])
            def foot(u,v):
                X=-x+axis[0]*u+axis[1]*v
                S=t+axis[1]*u-axis[0]*v
                return deck(X,S,'E')+w.z(S)-q.levels['E']-z
            return d,foot
        if out:
            # Trial tier ends clear of the hinge. Preserve the door centre.
            from berths59 import stack
            from third104 import edge
            d,foot=unit('SternBerth',a+1.03,.64,1.95,(0,1))
            stack(d,foot,-1)
            edge(batches,d.origin,(0,1),'SternEdge181')
            continue
        width=hi-lo-.22
        depth=.31
        d,foot=unit('Rack',a+.29,width+.06,depth+.06)
        for j in [-1,1]:
            u=j*width/2
            for k in [-1,1]:
                v=k*depth/2
                base=foot(u,v)
                d.rod('iron',(u,v,base),(u,v,2.07),.027,True)
                d.rod('iron',(u,v,base-.002),(u,v,base+.039),.044,True)
            for h in [.18,.69,1.19,1.83]:
                d.box('iron',u,0,h-.032,.042,depth,.036,True)
            d.girder('iron',(u,-.15,.28),(u,.15,1.76),.025,.025,True)
        for h in [.18,.69,1.19,1.83]:
            d.box('deck',0,0,h,width,depth,.047,True)
            d.box('deck',0,-.149,h+.047,width,.021,.071,True)
    # The former E return is inside the seamen’s quarters (study 460).
    # The F return is part of the C sliding door assembly in study 488.
    for k,x,u,v,t,lane in [('g',3.19,6.76,7.435,7.09,3.91)]:
        w=Wing(ctx,k,-1,2.18)
        w.slab(u,v,1.48,x)
        w.end(u,1.48,x);w.end(v,1.48,x);w.side(1.48,u,v)
        w.path([(lane,7.41 if k=='g' else 9.55),(lane,t),(1.97,t)])
    # Fan service gangways at the forward end of the F saloon.
    from ranges80 import air
    air(ctx)
    from controller84 import drives
    drives(ctx)
    from fan88 import service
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
            service(ctx,hand*x,t)
            d.box('port',0,0,1.46,.73,.75,.87,True)
            nav['obstacles'].append(['m',t-.67,t+.67,hand*x-.77,hand*x+.77])
    w=Wing(ctx,'Bath',1,2.39)
    # The service recess now shares the floor of the transverse passage.
    inner,_,front,_=q.passage['bathPassage']
    axis=(front+q.passage['bathUpperF'])/2
    w.path([(inner,axis),(2.45,axis),(12.74,axis)])
