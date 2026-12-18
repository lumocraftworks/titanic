"""Details laid out against the same deck and flight coordinates used for walking."""
from math import ceil, sin, cos, pi
from fittings import Parts
from skin import zone

def structure(q,batches,deck,nav,fore):
    stock=q.stairStock
    X,s=q.ladder
    for side in (-1,1):
        x=X*side
        d=Parts(batches,'CrewLadder','after',(x,s,deck(x,s,'A')))
        height=q.levels['T']-q.levels['A']
        for i in (-1,1):
            a=i*.265
            d.box('iron',a,-.18,0,.041,.066,height)
            d.box('iron',a,-.18,0,.092,.15,.032,True)
            d.girder('iron',(a,-.18,height-.1),(a,0,height-.1),.055,.067,True)
            d.pipe('iron',[(a,-.18,height-.04),(a,-.18,height+.86),
                   (a,-.14,height+.96),(a,-.04,height+1),(a,.18,height+1),
                   (a,.26,height+.94),(a,.26,height)],.023)
            d.box('iron',a,.26,height,.085,.12,.036,True)
        for k in range(stock['rungs']):
            z=height*(k+1)/(stock['rungs']+1)
            d.rod('iron',(-.287,-.18,z),(.287,-.18,z),.019)
            for i in [-1,1]:
                d.rod('port',(i*.282,-.18,z),(i*.3,-.18,z),.028,True,6)
    for num,(name,lo,hi,x,u,v,w,*axis) in enumerate(nav['stairs']+fore):
        s=x if axis else (u+v)/2
        d=Parts(batches,'Detail.Stair.%02d'%num,zone(s),(0,0,0))
        rise=q.levels['k' if name=='Provisions upper' else hi]-q.levels[lo]
        if name.startswith('Engineers '):
            from passage import height
            rise=height(q,x if axis else v)-q.levels[lo]
        import staff300
        foot='m' if name in staff300.names else lo
        if name in staff300.names:
            rise=staff300.height(q,v)-q.levels[foot]
        if name=='Racquets D':
            from forward299 import height as landing299
            rise=landing299(q,v)-q.levels[lo]
        n=q.bathRisers.get(name,ceil(rise/q.maxRiser))
        if name.startswith('Grand '):
            from grand import risers
            n=risers(q,name,lo,hi,n)
        def point(c,t,z):
            a=u+(v-u)*t
            X,S=(a,c) if axis else (c,a)
            if not axis and name.startswith('Grand '):
                from grand import fan,curve
                X,S=fan(curve(q,name.split()[1],lo),w,u,v,t,c*2/w)
            return X,-S,deck(X,S,foot)+z
        if name.startswith('Grand'):
            from grand import balustrade,divider
            if num in nav['divided']:
                divider(batches,lo,point,rise,n)
            balustrade(d,point,x,w,rise,n,stock['railHeight'],q.newelRadius,bool(axis))
            continue
        for i in range(n):
            # Nosing strip and a pair of tread-end cleats.
            z=rise*(i+1)/n
            a=(i+.08)/n
            d.girder('port',point(x-w/2,a,z+.004),point(x+w/2,a,z+.004),.026,.009,True)
            for j in [-1,1]:
                c=x+j*(w/2-.041)
                # Horizontal shelf and vertical leg under the tread, fastened to the web.
                h=z-stock['tread']
                b=(i+1)/n
                d.girder('iron',point(c,i/n,h-.008),point(c,b,h-.008),.052,.016,True)
                d.girder('iron',point(c+j*.023,i/n,h-.036),point(c+j*.023,b,h-.036),.009,.072,True)
                c=x+j*w/2
                d.rod('port',point(c+j*.023,b,h-.026),point(c+j*.04,b,h-.026),.016,True,6)
        for j in [-1,1]:
            c=x+j*w/2
            d.rod('iron',point(c,0,.49),point(c,1,rise+.49),.017,True)
            for k in range(1,ceil(n/5)):
                t=k/ceil(n/5)
                d.rod('iron',point(c,t,t*rise),point(c,t,t*rise+stock['railHeight']),.023,True)
            # Foot plates and paired end bolts, outside the tread walking width.
            if name.startswith(('Officers','Midships','Well to','Forecastle','Aft promenade','Poop','Lounge','Smoking','Docking')):
                for t in [0,1]:
                    z=t*rise
                    d.box('iron',*point(c,t,z-.016),.144,.144,.026,True)
                    for k in [-1,1]:
                        p=point(c+j*.052,t,z+.008)
                        d.rod('port',(p[0],p[1]+k*.047,p[2]),(p[0],p[1]+k*.047,p[2]+.021),.014,True,6)
                for t in [.12,.88]:
                    z=t*rise
                    d.rod('iron',point(c,t,z),point(c,t,z+.486),.021,True)
            for t in [0,1]:
                if name=='Baths upper' and j>0 and t==0:continue
                d.rod('iron',point(c,t,t*rise-.018),point(c,t,t*rise+.082),.055,True)
                d.rod('deck',point(c,t,t*rise+stock['railHeight']-.009),point(c,t,t*rise+stock['railHeight']+.045),.043,True)
    from grand import finish
    finish(q,batches,deck)
    access(q,batches,deck,nav)
    from promenade import promenade
    promenade(q,batches,deck,nav)

def access(q,batches,deck,nav):
    # Wilding 19932–36. A raised rail on the B landing, no lock.
    for name,low,high,x,u,s,w,*axis in nav['stairs']:
        if name!='Aft promenade':continue
        side=1 if x>0 else -1
        gate=Parts(batches,'LiftGate','after',(x,s,deck(x,s,high)))
        for j in [-1,1]:
            a=j*(w/2+.048)
            gate.box('iron',a,0,-.015,.075,.091,1.06,True)
            gate.box('iron',a,0,0,.12,.15,.064,True)
        a=side*(w/2+.048)
        gate.rod('iron',(a,-.088,1.01),(a,.088,1.01),.043,True)
        for j in [-1,1]:
            gate.box('port',a,j*.054,.99,.103,.018,.173,True)
            gate.rod('port',(a,j*.08,1.01),(a,j*.10,1.01),.027,True,6)
            gate.box('iron',-a,j*.054,1.02,.091,.018,.11,True)
        gate.box('iron',-a,0,1.018,.091,.126,.022,True)
        gate.girder('deck',(a,0,1.01),(a+side*.095,0,1.01+w+.096),.077,.065,True)
        for h in [.054,w+.01]:
            gate.box('iron',a+side*.095*h/(w+.096),0,1.01+h,.087,.09,.043,True)
        # Keep the landing approach clear in the raised inspection state.
        for j in [-1,1]:
            X=x+a*j
            nav['obstacles'].append(['B',s-.056,s+.056,X-.04,X+.04])
    # Jambs and low sills follow existing openings, never cut a new exit at J.
    for level,x,a,b,height in [*(('C',8.85,s-.59,s+.59,2.1532) for s in q.libraryDoors),
                                ('C',7.25,181.12,182.32,2.16),
                                ('B',3,180.48,181.83,2.16),
                                ('B',3.05,161.65,164.54,2.32),
                                ('T',3.05,161.65,163.54,2.0412)]:
        for side in [-1,1]:
            y=(a+b)/2
            d=Parts(batches,'LandingTrim',zone(y),(side*x,y,deck(x,y,level)),(0,side))
            width=b-a
            for j in [-1,1]:
                t=j*(width/2+.01)
                d.box('deck',t,0,0,.086,.203,height,True)
                d.box('chalk',t,0,0,.056,.234,height,True)
                for h in [.23,height-.37]:
                    d.rod('iron',(t,.119,h),(t,.119,h+.118),.017,True,6)
            d.box('deck',0,0,height-.04,width+.16,.207,.081,True)
            d.box('iron',0,0,0,width+.12,.234,.029,True)
