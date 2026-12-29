"""E Deck passages. Metres aft of the forecastle break, port negative."""
from math import ceil,cos,sin,pi
from fittings import Parts
from skin import zone

# Study 401. Comparative E shows a door on the forward cross passage.
# Hold the existing alley centre and hull-side partition. Fit and hand estimated.
FORWARD_GATE = 15.70
FORWARD_WIDTH = .90
FORWARD_HEIGHT = 2.04

# 543 and 545. Retain a temporary return aft of No. 6 hatch.
N_OUT, N_IN = 4.50, 2.90
N_LANE = (N_OUT+N_IN)/2
O_OUT, O_IN = 4.16, 2.56
O_LANE = (O_OUT+O_IN)/2
O_TURN, O_JOIN, O_END = 188.28, 199.39, 199.91
N_START = 165.10
PARK = .22
# 550. Starboard, after the cross passage. Preserve the working width.
ST_IN,ST_OUT,ST_LANE = 3.07,4.41,3.74
ST_PARK = .37

def height(q,s):
    rows=q.passage['profile']
    for (a,h),(b,k) in zip(rows,rows[1:]):
        if s<=b:return h+(k-h)*max(0,(s-a)/(b-a))
    return rows[-1][1]

def branches(q):
    # X1137 is a passenger approach on starboard only. Process it before
    # the after entrance because openings() walks forward to aft.
    s=q.passage['liftApproach']
    _,_,x,w=q.passage['doors'][0]
    yield 'e',x,s-w/2,s+w/2
    for level,s,r,width in q.passage['doors']:
        for side in ([-1] if level=='N' else [-1,1]):
            yield level,side*r,s-width/2,s+width/2
    c,run,width=q.passage['dining']
    edge=q.passage['centre']+q.passage['width']/2
    _,_,_,station,_,_,width,_=q.stewards
    yield 'w',edge,station-width/2-.06,station+width/2+.06
    for sign in [-1,1]:
        s=c+sign*(run/2+1.04)
        yield 'z',edge,s-.83,s+.83

def openings(q,level,x,a,b):
    if level in ('l','n'):
        s=163.32 if a<170 else 181.42
        yield a,s-.6
        yield s+.6,b
        return
    for l,X,u,v in branches(q):
        if l==level and abs(X-x)<.001 and a<u<v<b:
            yield a,u
            a=v
    yield a,b

def rows(q):
    cfg=q.passage
    a,b=cfg['turns']
    x,y=cfg['centre'],cfg['outer']
    w=cfg['width']/2
    u,r,v=cfg['starboard']
    r/=2
    gang_end=next(s+w/2 for k,s,_,w in cfg['doors'] if k=='k' and w>2)
    yield [(q.lower['afterPair'][2],a,x-w,x+w),(a,a+2*w,y-w,x+w),
           (a+2*w,b,y-w,y+w),(b,b+2*w,y-w,x+w),(b+2*w,gang_end,x-w,x+w),
           (gang_end,N_START,x-w,-N_IN),
           (N_START,189.21,-N_OUT,-N_IN),
           (189.21,191.50,-O_OUT,-N_IN),
           (191.50,195.85,-O_OUT,-O_IN),
           (195.85,198.87,-O_OUT,-N_IN),
           (198.87,O_END,x-.92,-N_IN),
           (O_END,cfg['end'],x-.92,x+.92)]
    yield [(21.52,a,u-r,u+r),(a,a+2*r,u-r,v+r),(a+2*r,b,v-r,v+r),
           (b,b+2*r,u-r,v+r),(b+2*r,gang_end,u-r,u+r),
           (gang_end,N_START,ST_IN,u+r),
           (N_START,182.68,ST_IN,ST_OUT)]

def passage(q,routes,area,solid,box,face):
    cfg=q.passage
    # Form a continuous inclined surface between independently measured landings.
    # Add the crown and sheer once through build.face.
    def block(mat,l,r,a,b,h,H):
        if r-l<.00001 or b-a<.00001:return
        n=ceil((b-a)/3.1)
        cuts=sorted(set([a+(b-a)*i/n for i in range(n+1)]+[s for s,z in cfg['profile']+q.sheer if a<s<b]))
        for u,v in zip(cuts,cuts[1:]):
            A=[(x,s,height(q,s)+h) for x,s in [(l,v),(r,v),(r,u),(l,u)]]
            B=[(x,s,z+H) for x,s,z in A]
            face('shell',mat,A[::-1])
            face('shell',mat,B)
            for i in range(4):face('shell',mat,[A[i-1],A[i],B[i],B[i-1]])
    def corridor(a,b,l,r):
        area('E',a,b,l,r)
        from staff300 import strips
        for u,v,L,R in strips(a,b,l,r):
            block('deck',L,R,u,v,-.12,.12)
        # The new D Deck floor carries the walking face here. Keep the
        # passage ceiling below it to avoid coplanar surfaces at the sheer.
        start,end=48,q.secondClass['saloon'][1]
        for u,v,H in [(a,min(b,start),.12),(max(a,start),min(b,end),.074),(max(a,end),b,.12)]:
            if v<=u:continue
            # Keep only the parts of the old E ceiling carrying D. Its
            # rooms already have a floor above the new starboard lane.
            if u>=end and (l==ST_IN or (l==2.90 and r==ST_IN)):
                if l==ST_IN and v>176.03:
                    block('deck',6.18,7.52,176.03,182.68,2.6232,.12)
                    block('deck',2.90,6.18,180.76,182.08,2.6232,.12)
            elif r in (-N_IN,-O_IN) and u>=end and v<=O_END:
                # The D alley and rooms already own the upper face inboard
                # of the old lane. Restore its floor under the displaced bays.
                old=q.passage['centre']
                block('deck',old-.92,old+.92,u,v,2.6232,.12)
                # The retired E cross branch also supplied D between the
                # port alley and stair. Leave both hatch apertures clear.
                if u<180.76 and v>182.08:
                    block('deck',old+.92,-N_IN,180.76,182.08,2.6232,.12)
                if v>198.96:
                    block('deck',old+.92,-4.40,max(u,198.96),v,2.6232,.074)
            else:block('deck',l,r,u,v,2.6232,H)
    def wall(a,b,l,r):
        if b-a<.0001 or r-l<.0001:return
        block('chalk',l,r,a,b,0,2.624)
        routes['obstacles'].append(['E',a,b,l,r])
    from inboard437 import LIMITS, ALLEY, GAP, ROOMS
    from n544 import N,SLOT,O,O_SLOT
    def lining(x,u,v,*,alley_only=False):
        # No. 6 on E. Stop the port wall and its rails at each end
        # of the coaming, retaining the full obstacle on the low edge.
        first,last=q.cargo37[5][6:8]
        if x==-N_IN and v>first and u<last:
            if u<first:lining(x,u,first)
            routes['obstacles'].append(['E',max(first,u),min(last,v),x-.041,x+.041])
            if v>last:lining(x,last,v)
            return
        if v<=u:return
        # E-11 through the stewardess room. The rail is on the alley side,
        # opposite the outer bank. Do not run it through the berth heads.
        if abs(x-ALLEY)<.001:
            for end in (LIMITS[0],LIMITS[-1]):
                if u<end<v:
                    lining(x,u,end)
                    lining(x,end,v)
                    return
            if LIMITS[0]<=u<v<=LIMITS[-1]:
                wall(u,v,x-.041,x+.041)
                block('iron',x,x+.076,u,v,0,.114)
                block('deck',x,x+.109,u,v,.945,.055)
                return
        if abs(x-7.52)<.001 and u<48.70<v:
            lining(x,u,48.70,alley_only=True)
            lining(x,48.70,v)
            return
        alley_only=alley_only or (abs(x-7.52)<.001 and v<=48.70)
        # 544 and 553. Interrupted rail on both sides, plate slot only inboard.
        # The solid passage limit prevents walking inside the pocket.
        portN=abs(x+N_IN)<.001 or abs(x+N_OUT)<.001
        starN=abs(x-ST_IN)<.001 or abs(x-ST_OUT)<.001
        if (portN or starN) and u<N-.18 and v>N+.33:
            first,last=N-.18,N+.33
            lining(x,u,first)
            lining(x,last,v)
            if abs(x+N_IN)<.001 or abs(x-ST_IN)<.001:
                front,back=SLOT
                wall(first,front,x-.041,x+.041)
                wall(back,last,x-.041,x+.041)
                block('chalk',x-.041,x+.041,front,back,2.19,.434)
                routes['obstacles'].append(['E',front,back,x-.041,x+.041])
            else:wall(first,last,x-.041,x+.041)
            return
        # 551. Interrupted rail on both sides, plate slot only inboard.
        # The solid passage limit prevents walking inside the pocket.
        if (abs(x+O_IN)<.001 or abs(x+O_OUT)<.001) and u<O-.18 and v>O+.33:
            first,last=O-.18,O+.33
            lining(x,u,first)
            lining(x,last,v)
            if abs(x+O_IN)<.001:
                front,back=O_SLOT
                wall(first,front,x-.041,x+.041)
                wall(back,last,x-.041,x+.041)
                block('chalk',x-.041,x+.041,front,back,2.19,.434)
                routes['obstacles'].append(['E',front,back,x-.041,x+.041])
            else:wall(first,last,x-.041,x+.041)
            return
        # 512. Leave the inboard pocket shut to walkers. Cut the rail and lining,
        # keeping the surrounding supports on their original pitch.
        pocket=(abs(x+7.2446)<.001 or abs(x-7.64)<.001) and u<140.884 and v>141.147
        if pocket:
            routes['obstacles'].append(['E',u,v,x-.041,x+.041])
            block('chalk',x-.041,x+.041,140.906,141.073,2.19,.434)
        for first,last in ([(u,140.906),(141.073,v)] if pocket else [(u,v)]):
            if pocket:block('chalk',x-.041,x+.041,first,last,0,2.624)
            else:wall(first,last,x-.041,x+.041)
            for h,H,w,mat in [(0,.114,.076,'iron'),(.945,.055,.109,'deck')]:
                block(mat,x-w,x if alley_only else x+w,first,last,h,H)
        # Keep the original standards aft of the recess, including the
        # uninterrupted transfer test opposite the turbine cutaway at 153.
        origin=u
        if abs(x+fan_edge)<.001 and abs(u-fan_end-.037)<.001:
            origin=cfg['turns'][1]+cfg['width']
        for i in range(int((v-origin)/3.65)):
            s=origin+(i+.5)*3.65
            if s<u:continue
            for m,z,width,length,h in [('chalk',0,.174,.075,2.624),('iron',.912,.249,.081,.039)]:
                size=width/2 if alley_only else width
                box('shell',m,x-(width-size)/2,s,height(q,s)+z,size,length,h)
    routes['portals']=[]
    for bank,strips in enumerate(rows(q)):
        for i,(a,b,L,R) in enumerate(strips):
            corridor(a,b,L,R)
            gaps={L:[],R:[]}
            for level,x,u,v in branches(q):
                if (x>0)!=bool(bank) or not a<u<v<=b:continue
                inside=L if bank else R
                gaps[inside].append((u,v))
                shift=.023 if level=='k' and v-u<2 else 0
                # The dining opening shares the passage wall plane.
                if abs(x-inside)>.001:
                    l,r=sorted((inside,x))
                    if level=='e' and bank and u<cfg['liftApproach']<v:
                        # X1137 already has a ceiling from the D lobby slab.
                        area('E',u,v,l,r)
                        block('deck',l,r,u,v,-.12,.12)
                    else:corridor(u,v,l,r)
                    # Set the short returns at X867 back with the timber jambs.
                    for s in ([u] if v==b else [u-shift,v+shift]):wall(s-.04,s+.04,l,r)
                routes['portals'].append([level,x,u,v])
                area(level,u+.22,v-.22,x-.32,x+.32)
                box('shell','chalk',x,(u+v)/2,height(q,u)+2.125,.224,v-u,.51)
                for s in (u-shift,v+shift):
                    box('shell','deck',x,s,height(q,u),.224,.079,2.14)
                if level=='k' and v-u>2:
                    outside=R if bank else L
                    gaps[outside].append((u,v))
                    end=cfg['gangway'][3]*(1 if bank else -1)
                    l,r=sorted((outside,end))
                    if level=='e' and bank and u<cfg['liftApproach']<v:
                        # X1137 already has a ceiling from the D lobby slab.
                        area('E',u,v,l,r)
                        block('deck',l,r,u,v,-.12,.12)
                    else:corridor(u,v,l,r)
                    for s in [u,v]:wall(s-.04,s+.04,l,r)
                    wall(u,v,end-.06,end+.06)
            from casing50 import BAYS,WIDTH
            inside=L if bank else R
            for _,hand,_,_,_,r,s,_ in BAYS:
                if abs(inside-hand*r)<.001 and a<s<b:
                    gaps[inside].append((s-WIDTH/2,s+WIDTH/2))
            from fan569 import A as fan_start,B as fan_end,EDGE as fan_edge
            if abs(inside+fan_edge)<.001 and a<fan_start<fan_end<b:
                gaps[inside].append((fan_start-.037,fan_end+.037))
            if abs(inside-ALLEY)<.001:
                gaps[inside].extend((s-GAP/2,s+GAP/2) for _,_,_,s in ROOMS if a<s<b)
            from lower36 import e_openings
            outside=R if bank else L
            gaps[outside].extend(e_openings(outside,a,b))
            from service52 import BAYS as service,doorway
            for _,hand,_,_,_,r,s,out in service:
                X=outside if out else inside
                half=doorway(out)/2
                if abs(X-hand*r)<.001 and a<s<b:gaps[X].append((s-half,s+half))
            for X,holes in gaps.items():
                holes.sort()
                start=a
                for u,v in sorted(holes):
                    lining(X,start,u)
                    start=v
                lining(X,start,b)
            if i:
                for j in [2,3]:
                    if b==N_START and j==(2 if bank else 3):
                        # Return the short starboard lining to the gangway jamb.
                        if bank:wall(a-.04,a+.04,2.90,ST_IN)
                        continue
                    l,r=sorted([strips[i-1][j],strips[i][j]])
                    # R36-127 already supplies the full return up to its head
                    # and the collision barrier. Complete only the band above.
                    if not bank and a==198.87 and j==2:
                        block('chalk',l,r,a-.037,a+.037,2.39,.234)
                        continue
                    wall(a-.04,a+.04,l,r)
            elif bank:
                # Continue the starboard alley to the forward stair landing.
                # The D floor already supplies the full overhead in this bay.
                fore=q.lower['afterPair'][2]
                area('E',fore,a,L,R)
                block('deck',L,R,fore,a,-.12,.12)
                lining(L,fore,a)
                from branch413 import FRONT, BACK, SECOND_FRONT, SECOND_BACK
                from branch436 import AXES
                for _,front,back in AXES:
                    block('chalk',R-.041,R+.041,front+.037,back-.037,2.38,.244)
                block('chalk',R-.041,R+.041,SECOND_FRONT+.037,SECOND_BACK-.037,2.38,.244)
                lining(R,fore,FRONT+.037,alley_only=True)
                lining(R,BACK-.037,a,alley_only=True)
                block('chalk',R-.041,R+.041,FRONT+.037,BACK-.037,2.38,.244)
                x=cfg['starboard'][0]
                u,v=x-FORWARD_WIDTH/2,x+FORWARD_WIDTH/2
                s=FORWARD_GATE
                wall(s-.04,s+.04,L,u)
                wall(s-.04,s+.04,v,R)
                block('chalk',u,v,s-.04,s+.04,FORWARD_HEIGHT,2.624-FORWARD_HEIGHT)
            if i==len(strips)-1:wall(b-.04,b+.04,L,R)
    dining(q,routes,area,solid,box)
    # Only the wide cross passage retains fixed-open leaves. See public55.
    for level,x,u,v in branches(q):
        if level!='k' or v-u<2:continue
        side=1 if x>0 else -1
        width=min(1.09,(v-u)-.13)
        for s in ([u+.085,v-.085] if v-u>2 else [u+.085]):
            if x>0 and s>u+.1:
                routes['obstacles'].append(['E',s-.025,s+width,x,x+ST_PARK+.15])
            elif x<0 and s>u+.1:
                # Park the after port leaf against the new lining. Include pull.
                routes['obstacles'].append(['E',s-.025,s+width,x-PARK-.15,x])
            else:routes['obstacles'].append(['E',s-.043,s+.043,*sorted((x,x+side*width))])


def dining(q,routes,area,solid,box):
    c,run,width=q.passage['dining']
    a,b=c-run/2,c+run/2
    l,r=q.passage['centre']+q.passage['width']/2,width/2+.57
    fore,aft=a-2.04,b+2.04
    for level in ['z','m']:
        z=q.levels[level]
        if level=='m':
            from saloon import rooms
            rooms(q,routes,area,solid,box)
            continue
        area(level,fore+.21,aft-.21,l+.23,r-.23)
        for s in [fore,aft]:solid(level,s-.04,s+.04,l,r,2.59)
        for X in [l,r]:
            for u,v in openings(q,level,X,fore,aft):
                solid(level,u,v,X-.04,X+.04,2.59)
        def slab(i,j,u,v,h):
            box('shell','deck',(i+j)/2,(u+v)/2,h-.115,j-i,v-u,.115)
        slab(l,r,fore,aft,z+2.6972)
        slab(l,r,fore,a,z)
        slab(l,r,b,aft,z)
        slab(l,-width/2,a,b,z)
        slab(width/2,r,a,b,z)
        routes['wells'].append([level,a,b,-width/2,width/2])
        for side in [-1,1]:
            bottom,top=(b,a) if side<0 else (a,b)
            for lane in [.5,1.5]:
                routes['stairs'].append(['Dining', 'm','z',side*lane*width/4,bottom,top,width/4])
            for h in [.46,.97]:
                box('shell','iron',side*width/4,bottom,z+h,width/2,.052,.054)
            for x in [0,side*width/2]:
                box('shell','iron',x,bottom,z,.062,.062,1.02)

def finish(q,batches,deck):
    thresholds(q,batches,deck)
    for bank,strips in enumerate(rows(q)):
        for a,b,l,r in strips:
            for i in range(int((b-a)/1.8288)):
                s=a+(i+.5)*1.8288
                d=Parts(batches,'PassageBeams',zone(s),(0,s,0))
                def point(x,h):return x,0,deck(x,s,'E')+height(q,s)-q.levels['E']+h
                d.girder('chalk',point(l,2.576),point(r,2.576),.022,.094,True)
                d.girder('chalk',point(l,2.528),point(r,2.528),.081,.018,True)
            if bank or r-l>3:continue
            for i in range(ceil((b-a)/3.6576)):
                s=a+i*3.6576
                end=min(s+3.6576,b)
                d=Parts(batches,'PassageServices',zone(s),(0,0,0))
                for radius,offset in [(.052,.32),(.036,.53)]:
                    X=l+offset
                    def at(v):return X,-v,deck(X,v,'E')+height(q,v)-q.levels['E']+2.43+radius
                    d.rod('chalk',at(s),at(end),radius,True,8)
                    d.rod('iron',at(s),at(min(s+.048,end)),radius+.025,True,10)

def thresholds(q,batches,deck):
    for level,x,u,v in branches(q):
        side=1 if x>0 else -1
        s=(u+v)/2
        z=deck(x,s,level)
        d=Parts(batches,'PassageFrame',zone(s),(x,s,z))
        # Face mouldings, protective corners and a low threshold strip.
        d.box('iron',0,0,.003,.27,v-u,.019,True)
        for hand in [-1,1]:
            # Seat the jamb mouldings outside the open X866 and X867 swings.
            rebate=.023 if level=='k' and v-u<2 else -.024
            Y=hand*((v-u)/2+rebate)
            for X in [-.124,.124]:
                d.box('chalk',X,Y,.022,.034,.079,2.12,True)
                d.box('iron',X,Y,.024,.043,.083,.186,True)
                if hand==1:d.box('deck',X,0,2.104,.044,v-u+.13,.067,True)
        if level!='k' or v-u<2:continue
        w=min(1.09,v-u-.13)
        for Y in ([(v-u)/2-.085,.085-(v-u)/2] if v-u>2 else [(v-u)/2-.085]):
            direction=-1 if Y>0 else 1
            if x>0 and Y<0:
                S=s-Y
                d=Parts(batches,'PassageFrame',zone(S),(x+ST_PARK,S,deck(x+ST_PARK,S,level)),(0,1))
                Y=0
                for h in (.21,1.03,1.764):d.box('iron',0,-ST_PARK/2,h,.044,ST_PARK,.074,True)
            elif x<0 and Y<0:
                # Parts maps local -X aft and +Y to port in this orientation.
                S=s-Y
                d=Parts(batches,'PassageFrame',zone(S),(x-PARK,S,deck(x-PARK,S,level)),(0,-1))
                Y=0
                for h in (.21,1.03,1.764):d.box('iron',0,-PARK/2,h,.044,PARK,.074,True)
            d.box('deck',side*w/2,Y,.034,w,.057,2.045,True)
            for h in [.121,.86,1.96]:d.box('deck',side*w/2,Y,h,w,.097,.076,True)
            for X in [side*.073,side*(w-.073)]:d.box('deck',X,Y,.03,.09,.097,2.04,True)
            for h in [.21,1.03,1.764]:
                d.rod('iron',(0,Y,h),(0,Y,h+.118),.025,True)
                d.box('buff',side*.05,Y+.048*direction,h,.101,.014,.09,True)
            X=side*(w-.119)
            d.box('buff',X,Y+.05*direction,.918,.069,.019,.16,True)
            d.rod('buff',(X,Y,.99),(X,Y+.129*direction,.99),.021,True)
            d.rod('buff',(X,Y+.129*direction,.99),(X-side*.134,Y+.129*direction,.99),.017,True)
    # Match both shell entries in station and width. Keep the hull closed.
    s,w,h,limit=q.passage['gangway']
    # Study 405. The inquiry confirms side doors at the forward cross
    # passage. Borrow the after fitting dimensions for the closed inside
    # faces. Preserve the shell and do not add a route to open water.
    for s,level,region,radius in [(s,'k','after',limit-.067),(14.32,'E','well',11.42)]:
      for side in [-1,1]:
        x=side*radius
        d=Parts(batches,'GangwayInside',region,(x,s,deck(x,s,level)),(0,-side))
        d.box('port',0,.029,.12,w,.061,h,True)
        for j in [-1,1]:
            d.box('chalk',j*w/2,.06,.081,.098,.141,h+.136,True)
            d.box('chalk',0,.06,h/2+.124+j*h/2,w,.127,.081,True)
            d.box('iron',0,.065,h/2+.132+j*.465,w-.04,.058,.082,True)
            for k in [-1,1]:
                d.rod('iron',(k*.683,.099,.94+j*.512),(k*.683,.099,1.12+j*.512),.036,True)
                d.rod('buff',(k*.683,.094,1.05+j*.512),(k*.683,.16,1.05+j*.512),.022,True)
        d.rod('deck',(-.46,.124,1.04),(.46,.124,1.04),.036,True)
        for X in [-.44,.44]:d.rod('iron',(X,.052,1.04),(X,.126,1.04),.043,True)
