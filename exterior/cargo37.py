"""Partial cargo inspection spaces. Fitted ribs follow the control waterlines.
At No. 1 the fitted decks and ribs follow the rising forward sheer.
"""
import reserve521, frame204, return596, cold208, provision516, cross519, refrigerator520
from math import pi,sin,cos
from fittings import Parts
from skin import zone
from loft import Curve,ROWS

def build(ctx):
    q,nav,box,batches,deck,face=ctx
    nav['cargo37']=[]
    # no, floor, fore and aft working limits, half centre exclusion,
    # underside above walking surface, lower hatch estimate, inspection track
    for no,k,a,b,inner,H,u,v,offset,r,lane in q.cargo37:
        z=q.levels[k]
        def breadth(s,h):
            base=deck(q.cargo563[2],s,k) if no==1 else z
            return Curve([(t,f(s) if start<s<end else 0) for t,start,end,f in ROWS])(base+h-q.keel)-.28
        t=Parts({} if no==1 else batches,'Hold'+str(no),zone((a+b)/2),(0,0,z))
        def wall(points,m='chalk'):
            t.add(m,[(x,-s,h) for x,s,h in points],[(0,1,2,3)])
        def beam(A,B,w,h,m='iron'):
            t.girder(m,(A[0],-A[1],A[2]),(B[0],-B[1],B[2]),w,h,True)
        nav['cargo37'].append([no,k,a,b,inner,H,u,v,offset,r])
        frames=frame204.limits(no,a,b)
        stations=sorted(set([a,b,u,v,*frames]))
        # Subdivide both the side and its end closures on the same loft
        # waterlines, including the existing longitudinal rail height.
        heights=sorted(set([0,H*.24,H*.47,H*.73,H]+[
            h+q.keel-z for h,*_ in ROWS if .03<h+q.keel-z<H-.03]))
        sections={s:[breadth(s,h) for h in heights] for s in stations}
        nav.setdefault('frames204',[]).append([no,heights,frames])
        margin=cold208.INSET+cold208.CLEAR if no==5 else .51
        for hand in (-1,1):
            def pt(x,s,h):return hand*x,s,h
            def side(s,h):return pt(breadth(s,h),s,h)
            for U,V in zip(stations,stations[1:]):
                minwidth=min(breadth(U,0),breadth(V,0))
                assert minwidth>lane+margin,(no,U,minwidth)
                L=inner+.30 if inner else -.005
                end=min(V,reserve521.SEAM) if no==3 else V
                assert end>U
                nav['areas'].append([k,U,end,*sorted([hand*L,hand*(minwidth-margin)])])
                if no!=1:wall([pt(inner,U,0),side(U,0),side(V,0),pt(inner,V,0)],'deck')
                # Horizontal hatch cover study, distinguished by an inset and rim.
                if no==1:
                    pass  # paired decks and raised covers in hold563.finish
                elif no in (2,3):
                    pass  # the full-width return crosses the crew passage below
                elif no==6 and u<=U and V<=v:
                    wall([pt(r,U,H),side(U,H),side(V,H),pt(r,V,H)])
                elif no==4 and hand<0:
                    provision516.roof(q,wall,pt,U,V,inner,sections[U][-1],sections[V][-1],H)
                else:
                    wall([pt(inner,U,H),side(U,H),side(V,H),pt(inner,V,H)])
                for h,j in zip(heights,heights[1:]):
                    wall([side(U,h),side(V,h),side(V,j),side(U,j)])
                if no==4:
                    cross519.inner_wall(wall,pt,hand,U,V,inner,H)
                elif inner and no not in (2,3):
                    h=q.crew37['height'] if k=='Cargo' else 0
                    wall([pt(inner,U,h),pt(inner,V,h),pt(inner,V,H),pt(inner,U,H)])
            for S in [a,b]:
                for h,j in zip(heights,heights[1:]):
                    if no==1 and S==b:
                        X=return596.INNER
                        stop_panel=[pt(0,S,h),pt(X,S,h),pt(X,S,j),pt(0,S,j)]
                        wall(stop_panel[::-1] if hand>0 else stop_panel)
                    elif no==3 and S==b:
                        reserve521.end(wall,pt,side,S,h,j,inner)
                    elif no==5 and hand<0 and S==a:
                        refrigerator520.fore_closure(wall,side,S,h,j)
                    else:
                        wall([pt(inner,S,h),side(S,h),side(S,j),pt(inner,S,j)])
            for S in frames:
                opening=(offset,r) if u-.08<S<v+.08 else None
                if no==4 and hand<0:
                    head,foot,axis,half=provision516.edges(q)
                    if head<S<foot:opening=(axis,half)
                frame204.frame(t,hand,S,heights,sections[S],0. if no in (2,3) else inner,opening)
            for U,V in zip(stations,stations[1:]):
                h=H*.47
                beam(side(U,h),side(V,h),.095,.127)
            if no==1:
                if hand==1:
                    from hold563 import finish
                    return596.extend(ctx,t,heights,sections,breadth,wall,beam,margin)
                    finish(ctx,t,stations,sections,H,u,v,r)
                    import tween622
                    tween622.build(ctx,stations,sections,breadth)
            elif no==2:
                if hand==1:
                    from orlop564 import return_plate
                    return_plate(t,stations,sections,a,b,H,u,v,r,inner,q.crew37)
                    import motor601
                    motor601.build(ctx,stations,sections,breadth)
            elif no==3:
                if hand==1:
                    from tank585 import fit
                    fit(t,stations,sections,heights,breadth,q,
                        frame204.DIVISIONS[2],a,b,u,v,r,inner)
            elif offset or hand==1:
                x=offset*hand
                if no==6:
                    from hatch559 import cover
                    cover(t,deck,z,H,u,v,r)
                else:t.box('deck',x,-(u+v)/2,H-.042,2*r,v-u,.036,True)
                for d in [-1,1]:
                    t.box('iron',x+d*r,-(u+v)/2,H-.18,.081,v-u,.18,True)
                for S in [u,v]:t.box('iron',x,-S,H-.18,2*r,.09,.18,True)
                if no!=6:
                    for j in range(1,7):t.box('iron',x,-u-(v-u)*j/7,H-.064,2*r,.029,.025,True)
            stop=192.25 if no==5 and hand<0 else b-.54
            nav['lowerPaths'].append([[hand*lane,S,k] for S in [a+.54,(a+b)/2,stop]])
        if not inner:nav['lowerPaths'].append([[-lane,a+.54,k],[lane,a+.54,k]])
        if no==4:
            provision516.build(ctx,H,lane,(a+b)/2)
            cross519.build(ctx,H,lane,(a+b)/2)
        if no==5:
            # Preserve the inspection loop around the closed casing.
            from casing571 import fit
            fit(ctx,z,H,b,k,lane)
            nav['obstacles'].append([k,b-.238,b,cold208.LEFT-.02,cold208.RIGHT+.02])
            cold_bank(batches,b,z,H)
            cold208.fit(t,nav,k,stations,sections,H,u,v,r)
        for edge in [a,b]:
            if no==1 and edge==b:continue  # The two returns stop at B.
            if no==3 and edge==b:continue  # reserve521.box_front splits this stop
            if (no==4 and edge==b) or (no==5 and edge==a):
                refrigerator520.split_stop(nav,edge-.02,edge+.02)
            else:
                nav['obstacles'].append([k,edge-.02,edge+.02,-15,15])
        if no==6:
            # 338. Close the Orlop flat to P independently of the
            # shortened cargo lining. No floor navigation in this strip.
            from return338 import PEAK
            from frame632 import fit
            fit(ctx,frame204.DIVISIONS[5],sections,heights)
            for hand in (-1,1):
                wall([(0,b,0),(hand*breadth(b,0),b,0),
                      (hand*breadth(PEAK,0),PEAK,0),(0,PEAK,0)],'deck')
    equipment(ctx)

def cold_bank(batches,s,z,H):
    # The Shipbuilder describes interlaced brine circuits. The face of O,
    # tube bore, spacing and hangers are study dimensions, not yard offsets.
    from cold208 import CENTRE,REACH,HALF,RUNS,PITCH
    mounts=tuple(u*REACH/3.32 for u in (-2.72,-.92,.92,2.72))
    d=Parts(batches,'Brine165',zone(s),(CENTRE,s,z))
    d.box('chalk',0,.041,0,2*HALF,.08,H-.21,True)
    for x in (.05-HALF,*mounts,HALF-.05):
        d.box('deck',x,.095,.09,.078,.028,2.22,True)
    for circuit in range(2):
        depth=.137+circuit*.065
        start=.245+circuit*PITCH
        direction=1 if circuit==0 else -1
        points=[(-direction*(REACH+.36),depth,start)]
        for row in range(RUNS):
            h=start+row*2*PITCH
            x=direction*REACH
            points.append((x,depth,h))
            for u in mounts:
                d.box('port',u,(.109+depth)/2,h,.042,depth-.109,.043,True)
                d.rod('iron',(u-.033,depth,h),(u+.033,depth,h),.031,True,12)
            if row<RUNS-1:
                for i in range(1,13):
                    a=pi*i/12
                    points.append((x+direction*PITCH*sin(a),depth,h+PITCH*(1-cos(a))))
                direction=-direction
        points.append((direction*(REACH+.36),depth,h))
        d.pipe('iron',points,.022,True,12)
        # Terminate both stubs visibly short of the battens. No hidden
        # penetration into No. 6 cargo or unlocated header is assumed.
        for x,y,h in (points[0],points[-1]):
            d.rod('port',(x-.027,y,h),(x+.027,y,h),.036,True,12)

def equipment(ctx):
    q,nav,box,batches,deck,face=ctx
    # Only use outboard wall space. Keep the door swing and route clear.
    for hand in [-1,1]:
        def part(name,x,s,k):
            return Parts(batches,name,zone(s),(hand*x,s,deck(x,s,k)))
        # Racked baggage, with separate boards, feet, bands and handles.
        for s in [7.72,9.38]:
            t=part('Baggage',7.94,s,'g')
            nav['obstacles'].append(['g',s-.73,s+.73,*sorted([hand*7.45,hand*8.43])])
            for j in range(3):
                z=.1+.63*j
                t.box('deck',0,0,z,.94,1.47,.05,True)
                t.box('port',0,0,z+.05,.67,1.12,.38,True)
                t.box('deck',0,0,z+.43,.69,1.14,.05,True)
                for sign in [-1,1]:
                    t.box('iron',0,.38*sign,z+.05,.711,.041,.448,True)
                    t.box('buff',sign*.35,0,z+.29,.046,.19,.037,True)
            for dx in [-.44,.44]:
                for dy in [-.7,.7]:t.rod('iron',(dx,dy,0),(dx,dy,1.93),.029,True)
        # G Deck workshop and oil fittings are laid out by stores39.engineers.
