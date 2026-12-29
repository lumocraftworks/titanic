"""Repeated promenade construction. Model inferences and limits in study 17."""
from fittings import Parts
from joinery import screen_stations
from skin import zone
from vestibule267 import CASING

def repeat(q,batches,deck,curve):
    # Always reference an actual deck plane. The forward and after walks
    # differ in height and width. Positive x in this file denotes breadth.
    for side in [-1,1]:
        def part(name,s,fine=False):
            if fine and zone(s) in ('bridge','amidships','after'):
                name='Detail.'+name+'.'+str(int(s//6))
            return Parts(batches,name,zone(s),(0,0,0))
        def pt(level,x,s,h):
            return side*x,-s,deck(x,s,level)+h
        def rail(d,level,x,a,b,h,w,H,mat='chalk'):
            d.girder(mat,pt(level,x,a,h),pt(level,x,b,h),w,H,True)
        def run(level,x,start,end,head,stops=(),inward=1):
            # Skirting, rounded bead and a cove below the soffit. Clip the
            # bottom pair to actual thresholds, retaining the overhead member.
            cuts={start,end,*[v for pair in stops for v in pair]}
            cuts.update(s for s,_ in q.sheer if start<s<end)
            cuts.update(s for s in range(0,220,4) if start<s<end)
            cuts=sorted(s for s in cuts if start<=s<=end)
            for a,b in zip(cuts,cuts[1:]):
                u=(a+b)/2
                if b-a<.001:continue
                if level=='A' and any(abs(u-t)<.105 for t in q.expansion):continue
                d=part('Returns.'+level,u)
                face=x+inward*.018
                rail(d,level,face,a,b,head,.067,.085)
                rail(d,level,face+inward*.023,a,b,head-.057,.027,.033)
                if any(l<u<r for l,r in stops):continue
                rail(d,level,face,a,b,.083,.044,.145,'port')
                d.rod('chalk',pt(level,face,a,.163),pt(level,face,b,.163),.021,True,6)
        def beam(level,above,s,l,r,drop):
            d=part('Channel.'+level,s)
            def P(x,h):return pt(above,x,s,-drop-h)
            # The top flange bears on the slab, the lower flange on the web.
            for h,w,H in [(0,.105,.017),(.076,.021,.142),(.15,.111,.02)]:
                d.girder('chalk',P(l,h),P(r,h),w,H,True)
            for x,k in [(l,1),(r,-1)]:
                d.sweep('chalk',[[(side*u,-s+delta,P(u,h)[2]) for u,h in
                       [(x,.151),(x+k*.28,.151),(x,.38)]] for delta in [-.012,.012]],True)
                for h in [.185,.263]:
                    a,z,t=P(x+k*.052,h)
                    d.rod('iron',(a,z-.021,t),(a,z+.021,t),.014,True,6)
        def casing(level,x,s,width,height):
            d=part('Entrance.'+level,s)
            # 514. Keep the forward B uprights beyond the frame and meet the bolts.
            breadth,depth=(.084,.20) if level=='B' else (.20,.078)
            for k in [-1,1]:
                u=s+k*(width/2+.045)
                d.girder('deck',pt(level,x,u,0),pt(level,x,u,height+.086),breadth,depth,True)
                for h in [.24,1.02,1.91]:
                    d.rod('buff',pt(level,x+.10,u,h),pt(level,x+.123,u,h),.017,True)
            rail(d,level,x,s-width/2-.108,s+width/2+.108,height+.05,.218,.086,'deck')
            if level!='B':rail(d,level,x,s-width/2,s+width/2,.014,.21,.026,'iron')
        # A. Use the opening register, including the wide break between groups.
        # Only join the existing sash stations. No safety wires through glass.
        windows=screen_stations()
        spans=[27.47]+[(a+b)/2 for a,b in zip(windows,windows[1:]) if b-a<1.5]+[87.9616]
        for i,(a,b) in enumerate(zip(spans,spans[1:])):
            # The forward expansion cover and the two spans abutting it.
            for l,r in [(a,min(b,q.expansion[0]-.11)),(max(a,q.expansion[0]+.11),b)]:
                if r-l<.01:continue
                d=part('ScreenSill',(l+r)/2)
                for x,h,w,H,m in [(13.015,.107,.079,.132,'port'),(12.994,.962,.123,.069,'chalk'),
                                    (12.996,1.013,.155,.041,'deck'),(13.01,2.255,.084,.062,'chalk')]:
                    rail(d,'A',x,l,r,h,w,H,m)
                # Two longitudinal runs clipped to the structural breaks.
                for x in [10.22,11.36]:
                    d.rod('chalk',pt('A',x,l,2.535),pt('A',x,r,2.535),.037,True,8)
                    d.rod('chalk',pt('A',x,l,2.535),pt('A',x,l+.055,2.535),.053,True,8)
            wall=9.53 if a<55.92 else 8.6 if a<65.8 else 6.8 if a<70 else 5.05
            if side<0 and 65.8<=a<70:wall=CASING
            if side<0 and a>=75.4:wall=9.8 if 81.2<a<86.4 else 8.65
            beam('A','T',a,wall,13.055,.13)
            if i%2==0:
                clamp=part('PipeClip',a,True)
                for x in [10.22,11.36]:
                    for k in [-1,1]:
                        p=x+k*.048
                        clamp.rod('iron',pt('A',p,a,2.486),pt('A',p,a,2.63),.008,True,6)
                    clamp.rod('iron',pt('A',x-.056,a,2.486),pt('A',x+.056,a,2.486),.008,True,6)
            detail=part('ScreenAngle',a,True)
            for x,w,L in [(13.011,.074,.015),(12.978,.016,.066)]:
                detail.girder('chalk',pt('A',x,a,.16),pt('A',x,a,2.61),w,L,True)
            for h in [.23,.48,.73,.89,1.24,1.74,2.21,2.46]:
                detail.rod('iron',pt('A',12.975,a,h),pt('A',12.959,a,h),.011,True,6)
        for s in windows:
            d=part('SashHardware',s,True)
            for k in [-1,1]:
                a=s+k*.32
                for u in [a-.041,a+.041]:
                    d.rod('buff',pt('A',13.024,u,1.052),pt('A',12.958,u,1.052),.009,True,6)
                d.rod('buff',pt('A',12.958,a-.041,1.052),pt('A',12.958,a+.041,1.052),.012,True,7)
        from entrances54 import FORWARD,AFTER,LOBBY
        def stops_for(rows):return [(s-r,s+r) for s,r in rows]
        for start,end,x,stops in [
                (27.47,q.expansion[0]-.11,9.53,()),(48.01,55.92,9.53,()),(55.92,65.8,8.664,stops_for([FORWARD])),
                (65.8,70,6.8,()),(70,75.4,5.05,()),
                (75.4,81.2 if side<0 else 88.1,8.65 if side<0 else 5.05,()),
                (88.1,90.9,8.65,()),(96,97.4,8.65,()),(102.65,105.9,8.65,()),
                (105.9,110,5.35,()),(120,129,7.2,()),(129,134.1,9.114,stops_for([AFTER])),
                (*q.court[:2],9.75,())]:
            if side<0 and start in (65.8,70):x,stops=CASING,()
            run('A',x,start,end,2.686,stops)
        for level,x,rows in [('A',8.6,[FORWARD]),('A',9.05,[AFTER]),('B',8.06,LOBBY),('T',7.65,[(58.23,.84)])]:
            for s,r in rows:casing(level,x,s,2*r,2.17)
        # 510. Clip the skirting around both 1.75 m openings at station 61.86.
        a,b,c,inner,lobby,_=q.privateB
        run('B',lobby+.064,55.742,b,2.55,stops_for(LOBBY)+[(60.94,62.78)])
        run('B',inner,b,c,2.55,[(66.32,67.28),(76.97,77.93)])
        doors=[(57.78,59.22),(60.48,61.92)]
        if side>0:doors.append((77.26,78.14))
        run('B',13.31,a,c,2.55,doors,-1)
        # C. Tie the existing shelter beams together. Follow the changing
        # shell breadth, and respect both library doors and the aft exit.
        # Follow the radiused corners on 14b, including the transverse
        # returns. Keep these profiles in the existing regional batch.
        from afterwell import corner618
        arc=[(3.12,160.505,0,-1,.055),*corner618()]
        d=part('Returns.C',160.62)
        def cornerPoint(p,offset,h):
            x,s,u,v,t=p
            return pt('C',x+(offset+t)*u,s+(offset+t)*v,h)
        for offset,h,W,H,m in ((.018,.083,.044,.145,'port'),(.018,2.58,.067,.085,'chalk'),
                                (.041,2.523,.027,.033,'chalk')):
            d.sweep(m,[[cornerPoint(p,offset+j*W/2,h+k*H/2) for j,k in
                        [(-1,-1),(1,-1),(1,1),(-1,1)][::side]] for p in arc],True)
        d.pipe('chalk',[cornerPoint(p,.018,.163) for p in arc],.021,True,6)
        run('C',8.91,160.805,q.secondClass['library'][1],2.58,[(t-.59,t+.59) for t in q.libraryDoors])
        run('C',7.315,q.secondClass['library'][1],182.82,2.58,[(181.12,182.32)])
        for s in q.libraryDoors:casing('C',8.85,s,1.18,2.15)
        for i in range(12):
            a=159.58+i*1.84
            b=a+1.84
            d=part('ShelterStringer',a)
            for h,offset in [(.125,.14),(1.18,.14),(2.42,.35)]:
                cuts=sorted([a,b]+[s+v for s in (166.7,169.4) for v in (-.7,.7) if a<s+v<b])
                for l,r in zip(cuts,cuts[1:]):
                    if h<2 and any(abs((l+r)/2-t)<.7 for t in (166.7,169.4)):continue
                    d.girder('chalk',pt('C',curve(l)-offset,l,h),pt('C',curve(r)-offset,r,h),.09,.066,True)
        # D. Continue the existing hold framing at the beam stations. No
        # services across stair apertures or the centre of the cargo trunks.
        for a,b,x in [(-6.46,0,8.6075),(0,6,9.8975),(6,15.24,11.1775)]:
            run('U',x,a,b,2.50,(),-1)
        for i in range(9):
            u=.47+i*1.8288
            x=9.89 if u<6 else 11.17
            d=part('ShelterKnee',u)
            d.girder('chalk',pt('U',x,u,2.019),pt('U',x-.39,u,2.36),.065,.072,True)
        rear,_,_,end=q.wellStairs['aft']['stations']
        run('V',q.wellStairs['aft']['room']/2-.045,rear,end,2.65,(),-1)
