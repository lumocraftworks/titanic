"""Guarding, freeing ports and landing details."""
from math import sin,cos,pi
from fittings import Parts
from skin import zone

def edges(q,face,box,width,deck,batches,cuts):
    for sign in [-1,1]:
        for section,level,start,end,holes in [('well','W',0,15.24,q.forwardDrains),
                                             ('stern','C',182.88,198.96,q.afterDrains)]:
            # Plate the bulwark in segments and leave the actual drain slots open.
            def p(s,h,d=0):
                x=sign*width(s)
                return x+sign*d,s,q.levels[level]+h
            def panel(start_s,end_s,h,H):
                # Follow the same loft chords as the plate beneath the well.
                # Split at the drain ends too, without bridging the slot.
                stops=[start_s]+[s for s in cuts if start_s+1e-6<s<end_s-1e-6]+[end_s]
                for a,b in zip(stops,stops[1:]):
                    plate(a,b,h,H)
            def plate(a,b,h,H):
                top=-q.levels[level]-dict(q.paint56['edgeDepth'])[start]
                bottom=top-q.paint56['stripe']
                face('shell','chalk',[p(a,top),p(b,top),p(b,H),p(a,H)][::-sign])
                face('shell','hull',[p(a,h),p(b,h),p(b,bottom),p(a,bottom)][::-sign])
                # Preserve the open drains. Turn the yellow line across the
                # top of the low bulwark, below the white curved returns.
                v,f=batches.setdefault(('shell','yellow','Sheer'),([],[]))
                f.append(tuple(range(len(v),len(v)+4))[::sign])
                for u,k in [(a,bottom),(a,top),(b,top),(b,bottom)]:
                    x,s,_=p(u,k)
                    v.append((x,-s,deck(x,s,level)+k))
            # A short curved transition into the raised deck on each end.
            for u,sign_s in [(start,1),(end,-1)]:
                for i in range(24):
                    t,T=[1-sin(k*pi/48) for k in (24-i,23-i)]
                    a,b=u+sign_s*t*1.28,u+sign_s*T*1.28
                    h,H=[1.06+1.6832*(1-(1-(1-k)**2)**.5) for k in (t,T)]
                    face('shell','chalk',[p(a,1.06),p(a,h),p(b,H),p(b,1.06)][:3 if i==23 else 4][::sign*sign_s])
                    face(section,'deck',[p(a,h+.005,-.11),p(a,h+.005,.038),p(b,H+.005,.038),p(b,H+.005,-.11)])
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
                    x=sign*(width(u)-inset)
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
                u,v=max(a,start+1.28),min(b,end-1.28)
                if u<v:
                    face('shell','deck',[p(u,1.065,-.11),p(u,1.065,.038),p(v,1.065,.038),p(v,1.065,-.11)])
                face(section,'iron',[p(a,.008,-.15),p(a,.008,-.065),p(b,.008,-.065),p(b,.008,-.15)])
                if all(abs(a-u)>.61 for u in holes):
                    # Fit the outside face to the sloping plate. A square post
                    # centred on the local beam pokes through on the quarters.
                    u,v=max(start,a-.0345),min(end,a+.0345)
                    r=[p(t,0,d) for t,d in [(u,-.13),(u,-.014),(v,-.014),(v,-.13)]]
                    h=[(x,s,z+1.065) for x,s,z in r]
                    face(section,'chalk',r[::sign])
                    face(section,'chalk',h[::-sign])
                    for j in range(4):
                        face(section,'chalk',[r[j-1],r[j],h[j],h[j-1]][::-sign])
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
            # Thin angle return. The inside radius is tangent to both the
            # stanchion face and lower edge of the transverse beam.
            rx,rz=q.kneeRadii
            arc=[(.064+rx*(1-cos(k*pi/24)),2.64-rz*(1-sin(k*pi/24))) for k in range(13)]
            contour=[(.041,2.64-rz),(.041,2.76),(.064+rx,2.76)]+arc[::-1]
            d.sweep('chalk',[[(-sign*u,y,h) for u,h in contour] for y in [.012*sign,-.012*sign]],True)
            for (u,h),(v,H) in zip(arc,arc[1:]):
                d.girder('chalk',(-sign*u,0,h),(-sign*v,0,H),.092,.015,True)
            d.box('chalk',-sign*.06,0,1.051,.012,.056,1.59-rz,True)
            for u in [.095,.156,.217]:
                d.rod('port',(-sign*u,-.021,2.679),(-sign*u,.021,2.679),.009,True,6)
            d.box('chalk',0,0,.015,.225,.235,.114,True)
        # Read fig. 4. Fit the carlings to the existing frame offsets.
        for group in q.davitOffsets:
            for frame,shift in group:
                s=q.frameZero+frame*.9144
                step=.9144 if shift>0 else -.9144
                if s>165.4:continue
                d=Parts(batches,'Detail.Carling',zone(s),(sign*12.2,s,deck(12.2,s,'T')))
                for x in ([0] if frame in [-72,-61,79] else [-.151,.151]):
                    d.box('chalk',x,-step/2,-.246,.016,.9144,.124,True)
                    d.box('chalk',x,-step/2,-.247,.105,.9144,.016,True)
                    for f in [.14,.44,.81]:
                        d.rod('iron',(x,-f*step,-.242),(x,-f*step,-.272),.022,True,6)
                d.pipe('chalk',[(0,-step*.74,-.141),(0,-step*.74,-.291),
                                (-sign*.067,-step*.74,-.346),(-sign*.84,-step*.74,-.346),
                                (-sign*.915,-step*.74,-.27),(-sign*.915,-step*.74,-.121)],.035,True)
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
