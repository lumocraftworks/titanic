"""Guarding, freeing ports and landing details."""
from math import sin,cos,pi
from fittings import Parts
from skin import zone

def edges(q,face,box,width,deck,batches):
    for sign in [-1,1]:
        for section,level,start,end,holes in [('well','W',0,15.24,q.forwardDrains),
                                             ('stern','C',182.88,198.96,q.afterDrains)]:
            # Plate the bulwark in segments and leave the actual drain slots open.
            def p(s,h,d=0):
                x=sign*(width(s)-.074)
                return x+sign*d,s,q.levels[level]+h
            def panel(a,b,h,H):
                face('shell','chalk',[p(a,h),p(b,h),p(b,H),p(a,H)])
            # A short curved transition into the raised deck on each end.
            for u,sign_s in [(start,1),(end,-1)]:
                for i in range(8):
                    t,T=i/8,(i+1)/8
                    a,b=u+sign_s*t*1.28,u+sign_s*T*1.28
                    h,H=[1.06+1.6832*(1-(1-(1-k)**2)**.5) for k in (t,T)]
                    face('shell','chalk',[p(a,1.06),p(a,h),p(b,H),p(b,1.06)][:3 if i==7 else 4])
                    face(section,'deck',[p(a,h,-.11),p(a,h,.038),p(b,H,.038),p(b,H,-.11)])
            last=start
            for s in holes:
                a,b=s-.495,s+.495
                panel(last,a,0,1.06)
                panel(a,b,.355,1.06)
                for u in [a,b]:
                    face(section,'chalk',[p(u,0),p(u,.355),p(u,.355,-.082),p(u,0,-.082)])
                face(section,'iron',[p(a,.355),p(b,.355),p(b,.355,-.082),p(a,.355,-.082)])
                # Riveted perimeter angles and round bar ends. Keep the drain clear.
                d=Parts(batches,'Detail.DrainFrame',section,(0,0,0))
                def at(u,h,inset=.035):
                    x=sign*(width(u)-.074-inset)
                    return x,-u,deck(x,u,level)+h
                for u in [a-.032,b+.032]:
                    d.girder('chalk',at(u,0),at(u,.415),.063,.068,True)
                    for h in [.06,.173,.29,.387]:
                        d.rod('port',at(u,h,.061),at(u,h,.083),.014,True,6)
                for h in [.133,.254]:
                    d.rod('iron',at(a,h),at(b,h),.016,True,8)
                d.girder('chalk',at(a,.387),at(b,.387),.062,.061,True)
                for j in range(7):
                    u=s+(j-3)*.143
                    d.rod('port',at(u,.387,.06),at(u,.387,.082),.014,True,6)
                last=b
            panel(last,end,0,1.06)
            n=16
            for i in range(n):
                a=start+(end-start)*i/n
                b=start+(end-start)*(i+1)/n
                face('shell','deck',[p(a,1.065,-.13),p(a,1.065,.045),p(b,1.065,.045),p(b,1.065,-.13)])
                face(section,'iron',[p(a,.008,-.15),p(a,.008,-.065),p(b,.008,-.065),p(b,.008,-.15)])
                if all(abs(a-u)>.61 for u in holes):
                    box(section,'chalk',sign*(width(a)-.135),a,q.levels[level],.13,.069,1.065)
        for x,a,b,level,n in [(13.08,27.35,165.4,'T',58),(13.12,27.35,170.4,'A',60)]:
            # Narrow waterways on the inboard side of the toe rail.
            for i in range(n):
                u=a+(b-a)*(i+.5)/n
                part=zone(u)
                box(part,'port',sign*(x-.163),u,q.levels[level]+.004,.115,(b-a)/n,.012)
                if i%4==0:
                    for j in range(-2,3):
                        box(part,'iron',sign*(x-.163),u+j*.037,q.levels[level]+.016,.112,.018,.009)
        # Bracket knees beneath the open Boat Deck overhang.
        for i in range(q.promenadeBays):
            s=87.9616+i*(165.4-87.9616)/q.promenadeBays
            if abs(s-q.expansion[1])<.4:s=q.expansion[1]
            d=Parts(batches,'Knee',zone(s),(sign*13.12,s,deck(13.12,s,'A')))
            # Profile sweeps smoothly from post into the deck beam.
            outline=[(0,2.26),(0,2.72),(.448,2.72)]
            outline += [(.414-.36*sin(k*pi/18),2.277+.36*cos(k*pi/18)) for k in range(10)]
            d.sweep('chalk',[[(-sign*u,y,h) for u,h in outline] for y in [.046*sign,-.046*sign]],True)
            d.box('chalk',0,0,.015,.225,.235,.114,True)
        # Side access ladders on the forward face of the officers' house.
        x,s=q.roofLadder
        d=Parts(batches,'RoofLadder','bridge',(sign*x,s,deck(x,s,'T')))
        for j in [-1,1]:
            d.pipe('chalk',[(j*.23,.16,.06),(j*.23,.16,3.31),(j*.23,.11,3.43),
                           (j*.23,-.115,3.43),(j*.23,-.16,2.965)],.029)
            for h in [.31,1.47,2.54]:
                d.rod('chalk',(j*.23,0,h),(j*.23,.16,h),.023,True)
        for i in range(11):
            d.rod('iron',(-.23,.16,.23+i*.266),(.23,.16,.23+i*.266),.019,n=6)
