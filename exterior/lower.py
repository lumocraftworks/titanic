"""D promenade, after entrance and E landing envelopes. Stations aft in metres."""

from fittings import Parts
from joinery import door

def lower(q,routes,box):
    Z=q.levels
    fore=q.wellStairs['fore']
    aft=q.wellStairs['aft']
    from shelter362 import FRONT, JOIN
    cfg=q.lower
    _,step,foot,start=fore['stations']
    rear,top,bottom,end=aft['stations']
    s,t,last=cfg['afterPair']
    run=fore['width']
    pitch=run+.055
    banks=[('E','U',fore['banks'][1][0],2,step,foot,start),
           ('N','V',0,4,top,bottom,end)]
    for side in [-1,1]:
        banks.append(('E','U',side*cfg['offset'],2,s,t,last))
    def panel(x,a,b,w,z,h,m='chalk'):
        box('shell',m,x,(a+b)/2,z,w,b-a,h)
    def barrier(level,l,r,a,b):
        routes['obstacles'].append([level,a,b,l,r])
    def deck(level,a,b,l,r):
        if r-l>.001:panel((l+r)/2,a,b,r-l,Z[level]-.115,.115,'deck')
    def bulk(level,x,a,b,w):
        panel(x,a,b,w,Z[level],Z['C']-Z[level]-.02)
        barrier(level,x-w/2,x+w/2,a,b)
    # Clip each D floor strip to its actual openings. Side passages remain
    # usable around the stacked flights. Keep both halves of a bank separate.
    for level,edges in [('U',[(start,8.65),(0,8.65),(0,9.94),(6,9.94),
                              (6,11.22),(last,11.22)]),
                        ('V',[(rear,aft['room']/2),(end,aft['room']/2)])]:
        holes=[]
        for low,high,c,n,u,v,stop in banks:
            if level!=high:continue
            a,b=sorted((u,v))
            span=run+(n-1)*pitch
            left,right=c-span/2,c+span/2
            for i in range(n):
                x=left+run/2+i*pitch
                routes['stairs'].append(['Third class to E',low,high,x,v,u,run])
                holes.append((a,b,x-run/2,x+run/2))
            lower_bank(q,routes,box,deck,panel,barrier,low,c,n,u,v,stop,run)
            # The paired guards in prom366 follow these limits. Keep
            # the head open. The return over the lower landing is closed.
            if u==s:barrier(high,left,right,v-.028,v+.028)
            for x in [left,right]:
                barrier(high,x-.045,x+.045,a,b)
        for (a,w),(b,W) in zip(edges,edges[1:]):
            if a==b:
                for sign in [-1,1]:bulk(level,sign*(w+W)/2,a-.04,a+.04,W-w)
                continue
            stop=FRONT if level=='U' and b==last else b
            routes['areas'].append([level,a+.28*(a==edges[0][0]),stop-.28*(b==edges[-1][0]),.29-w,w-.29])
            cuts=sorted({a,b}|{k for hole in holes for k in hole[:2] if a<k<b})
            for i,j in zip(cuts,cuts[1:]):
                l=-w
                for x,y in sorted((x,y) for A,B,x,y in holes if A<(i+j)/2<B)+[(w,w)]:
                    deck(level,i,j,l,x)
                    l=y
            if level=='U':
                for sign in [-1,1]:
                    bulk(level,sign*w,a,JOIN if b==last else b,.085)
                    if b==last:barrier(level,sign*w-.0425,sign*w+.0425,JOIN,FRONT)
        if level=='U':
            u,w=edges[0]
            bulk(level,0,u-.04,u+.04,2*w)
            # D-1 through D-8 already own the transverse partition.
            barrier(level,-edges[-1][1],edges[-1][1],FRONT-.04,FRONT+.04)
    # Paired compartments on the after side of No. 6 hatch. Keep the two
    # side returns separate from the second-class accommodation forward.
    t,w,x,gap=cfg['aftRooms']
    height=Z['C']-Z['V']-.02
    for edge in (-w,0,w):
        bulk('V',edge,rear,t,.074)
    for sign in (-1,1):
        for a,b in [(0,x-gap/2),(x+gap/2,w)]:
            bulk('V',sign*(a+b)/2,t-.04,t+.04,b-a)
        panel(sign*x,t-.04,t+.04,gap,Z['V']+2.12,height-2.12)
        for edge in (.08,w-.08):
            panel(sign*edge,rear+.05,t-.04,.055,Z['V'],.116,'deck')
        for u in [rear+.63,t-.65]:
            panel(sign*w/2,u-.042,u+.042,w-.08,Z['V']+height-.135,.135)
    # Port pair stops on D. Enclose its underside and keep the crew trunk separate.
    c=fore['banks'][0][0]
    half=run+.0275
    barrier('U',c-half,c+half,foot+.22,step)
    # Close the sides beneath the port stair without filling its headroom.
    for side in [-1,1]:
        for i in range(16):
            a,b=[foot+(step-foot)*j/16 for j in (i,i+1)]
            panel(c+side*half,a,b,.052,Z['U'],(i+.5)*(Z['L']-Z['U'])/16)
    bulk('U',0,start,-2.05,5.52)
    # Close the soffit around the two independently cut C stair wells.
    room=fore['room']/2
    x=fore['banks'][1][0]
    for l,r in [(-8.65,-x-room),(-x+room,x-room),(x+room,8.65)]:
        deck('L',start,0,l,r)
    for i in [1,2]:
        u=q.hatchStations[i]
        half=(16.5 if i==1 else 12)*.3048/2
        if i==1:
            # Study 546. Keep the same complete obstacle and lower slab.
            # The enclosed casing has a hollow centre under the grating.
            w=10*.3048
            depth=.033
            for sign in (-1,1):
                panel(sign*(w-depth/2),u-half,u+half,depth,Z['U'],Z['C']-Z['U']-.02)
                t=u+sign*(half-depth/2)
                panel(0,t-depth/2,t+depth/2,2*(w-depth),Z['U'],Z['C']-Z['U']-.02)
            barrier('U',-w,w,u-half,u+half)
        else:
            bulk('U',0,u-half,u+half,20*.3048)
    # Transverse deck beams and longitudinal side stringers below the well.
    for i in range(9):
        u=.47+i*1.8288
        w=9.94 if u<6 else 11.22
        for side in [-1,1]:
            x=side*(w+3.048)/2
            for z,h,l in [(-.36,.21,.033),(-.38,.024,.128)]:
                box('well','chalk',x,u,Z['C']+z,w-3.048,l,h)

def finish(q,batches,deck):
    from skin import zone
    from passage import finish as passage_trim
    passage_trim(q,batches,deck)
    # Coaming posts, cargo trunk protectors and frame angles.
    for i in [1,2]:
        a=q.hatchStations[i]
        b=(16.5 if i==1 else 12)*.3048/2
        for side in [-1,1]:
            for t in [-1,1]:
                x=side*3.048
                d=Parts(batches,'HoldCorner','well',(x,a+t*b,deck(x,a+t*b,'U')))
                d.box('iron',side*.014,-t*.11,0,.044,.25,2.57,True)
                d.box('iron',-side*.11,-t*.014,0,.25,.044,2.57,True)
    for side in [-1,1]:
        for u in [1.37,3.2,5.03,6.86,8.69,10.52,12.35,14.18]:
            x=side*(9.87 if u<6 else 11.15)
            d=Parts(batches,'ShelterFrames','well',(x,u,deck(x,u,'U')))
            d.box('chalk',0,0,0,.14,.067,2.59,True)
            d.girder('chalk',(0,0,1.97),(-side*.64,0,2.55),.085,.12,True)
        from doors29 import leaves
        s,w,offset,gap=q.lower['aftRooms']
        x=side*offset
        door(Parts(batches,'AfterAccess','stern',(x,s,deck(x,s,'V')),(-side,0)),gap-.06,2.04)
        leaves[-1].update(kind='public',label='After compartment',level='V',turn=-side)
    # Hinge outboard so the open leaf clears the cross passage and both
    # foot approaches. The inclined E landing follows the passage profile.
    from passage import FORWARD_GATE,FORWARD_WIDTH,FORWARD_HEIGHT,height
    x,s=q.passage['starboard'][0],FORWARD_GATE
    z=deck(x,s,'E')+height(q,s)-q.levels['E']
    door(Parts(batches,'ThirdFront',zone(s),(x,s,z),(-1,0)),FORWARD_WIDTH-.035,FORWARD_HEIGHT)
    leaves[-1].update(kind='public',label='Forward starboard passage',level='E',turn=-1,study=401)

def sidelights(batches,register,sheer):
    # Reuse each side's individual exterior light centres. The linings sit
    # inboard of the shell. These are closed ports, with fixed glazing.
    for side,key in [(1,'starboard'),(-1,'port')]:
        for s,z,diameter in register[key]['ports']:
            if not (-6.46<s<15.24 and -5.48<z<-2.74):continue
            w=8.65 if s<0 else 9.94 if s<6 else 11.22
            region='bow' if s<0 else 'well'
            origin=(side*(w-.0425),s,sheer(s)+z)
            d=Parts(batches,'ShelterLights',region,origin,(0,-side))
            r=diameter/2
            for material,a,b,R in [('iron',-.01,.026,r+.03),('port',.025,.072,r),('glass',.071,.076,r-.035)]:
                from ports237 import ring
                if material=='glass':d.rod(material,(0,a,0),(0,b,0),R,True,20)
                else:ring(d,material,a,b,R,r-.036)
            for hand in [-1,1]:
                d.rod('iron',(hand*r,.038,-.042),(hand*r,.038,.042),.022,True)
                d.rod('iron',(hand*r,.044,0),(hand*r,.096,0),.016,True)
            d.rod('iron',(-.073,.04,r),(.073,.04,r),.026,True)

def lower_bank(q,routes,box,deck,panel,barrier,level,c,n,u,v,stop,run):
    # A shared stair axis does not mean the same number of lanes below E.
    pitch=run+.055
    Z=q.levels
    aft=level=='N'
    stack='Nhi' if aft else 'Efg' if u<0 else 'Ef' if c<0 else 'E'
    lo,hi=sorted((u+(1.4 if u<0 else -1.4),stop))
    L,R=(c-3.72,c+3.72) if aft else (c-2.53,c+1.49) if c>0 else (c-1.49,c+2.53)
    for i,l in enumerate(stack):
        # Only the bottom landings meet the turn of the bilge. Keep the
        # upper landing envelopes and all flight axes independent of this fit.
        if l=='i':
            L,R,hi=-3.50,3.50,208.15
        elif l=='g':
            R=7.0
        z=Z[l]
        h=(Z[stack[i-1]] if i else Z['V' if aft else 'U'])-z-.12
        cabin=l=='g' and u<0
        if cabin:
            from stair484 import INNER,FORE
            routes['areas'].append([l,lo+.24,FORE,L+.26,R-.26])
            routes['areas'].append([l,FORE,hi-.24,L+.26,INNER-.26])
        else:routes['areas'].append([l,lo+.24,hi-.24,L+.26,R-.26])
        if i+1<len(stack):
            lanes=1 if stack[i+1]=='g' else 2
            centre=c if lanes==2 else c-pitch/2
            span=run+(lanes-1)*pitch
            left,right=centre-span/2,centre+span/2
            a,b=sorted((u,v))
            routes.setdefault('wells',[]).append([l,a,b,left,right])
            deck(l,lo,a,L,R)
            deck(l,b,hi,L,R)
            deck(l,a,b,L,left)
            deck(l,a,b,right,R)
            for k in range(lanes):
                routes['stairs'].append(['Third class',stack[i+1],l,left+run/2+k*pitch,v,u,run])
        elif l=='f' and c<0 and u>0:
            # A single return to G under the inboard F–E lane.
            x=c+pitch/2
            a,b=sorted((u,v))
            routes['wells'].append([l,a,b,x-run/2,x+run/2])
            deck(l,lo,a,L,R);deck(l,b,hi,L,R)
            deck(l,a,b,L,x-run/2);deck(l,a,b,x+run/2,R)
            barrier(l,c-1.22,x-run/2,a+.21,b-.21)
        else:
            if l=='g' and u<0:
                # 476. The last cabin steps into the landing inboard of
                # the existing light. Leave the stair and its axis alone.
                from forward476 import FRONT,RETURN
                deck(l,FRONT,FORE,L,R)
                deck(l,FORE,hi,L,INNER)
                deck(l,lo,FRONT,RETURN,R)
            else:deck(l,lo,hi,L,R)
            # 484. The third-class flight uses one lane below F. End the
            # barrier at the cabin wall instead of blocking the berth aisle.
            barrier(l,c-1.22,INNER-.037 if cabin else c+1.22,min(u,v)+.21,max(u,v)-.21)
        for x in [L,R]:
            if cabin and x==R:
                panel(x,lo,FORE,.08,z,h)
            elif cabin and x==L:
                # 472. The cross passage opens onto the lower landing.
                from central472 import FRONT,FORE
                panel(x,FORE,hi,.08,z,h)
                barrier(l,x-.04,x+.04,FORE,hi)
                panel(x,FRONT,FORE,.08,z+2.03,h-2.03)
            elif l=='E' and u<0 and x==L:
                # Leave a transverse entrance to the seamen’s passage.
                from seamen171 import APPROACH
                a,b=APPROACH
                for start,end in [(lo,a),(b,hi)]:
                    panel(x,start,end,.08,z,h)
                    barrier(l,x-.04,x+.04,start,end)
                panel(x,a,b,.08,z+2.10,h-2.10)
            elif l=='E' and u>0 and abs(x)<4:
                panel(x,lo,13.80,.08,z,h)
                panel(x,14.99,hi,.08,z,h)
                panel(x,13.8,14.99,.08,z+2.09,h-2.09)
            elif l=='E' and u>0:
                # Study 405. Leave both gangway approaches clear of the
                # stair foot. The side passage carries its own soffit.
                for a,b in [(lo,13.50),(15.00,hi)]:
                    panel(x,a,b,.08,z,h)
                    barrier(l,x-.04,x+.04,a,b)
                panel(x,13.50,15.00,.08,z+2.38,h-2.38)
            elif l=='N':
                from passage import openings
                for start,end in openings(q,l,x,lo,204.56):panel(x,start,end,.08,z,h)
                panel(x,205.64,hi,.08,z,h)
                panel(x,204.56,205.64,.08,z+2.06,h-2.06)
            else:panel(x,lo,hi,.08,z,h)
        for s in [lo,hi]:
            if l=='g' and u<0 and s==lo:
                panel((RETURN+R)/2,s-.04,s+.04,R-RETURN,z,h)
                barrier(l,RETURN,R,s-.04,s+.04)
            elif (l in ('E','f','g') and u<0 and s==hi) or (u>0 and (l=='f' or l=='E' and s==lo)):
                x=4.27 if u<0 else (4.43 if c>0 else -4.43)
                for y,t in [(L,x-.54),(x+.54,INNER if cabin else R)]:panel((y+t)/2,s-.04,s+.04,t-y,z,h)
                panel(x,s-.04,s+.04,1.08,z+2.05,h-2.05)
            elif l=='N' and s==hi:
                panel(0,s-.04,s+.04,4.86,z,h)
                panel(0,s-.04,s+.04,R-L,z+2.06,h-2.06)
            elif l in ('h','i') and s==lo:
                panel(0,s-.04,s+.04,4.98,z,h)
                panel(0,s-.04,s+.04,R-L,z+2.065,h-2.065)
            elif c<0 and l=='E' and s==hi:
                x=q.passage['centre']
                for y,t in [(L,x-q.passage['width']/2),(x+q.passage['width']/2,R)]:
                    panel((y+t)/2,s-.04,s+.04,t-y,z,h)
                routes['areas'].append([l,hi-.31,hi+.1,x-1,x+1])
            elif c>0 and u>0 and l=='E' and s==hi:
                # The threshold lies just aft, in the inclined passage.
                x,w,_=q.passage['starboard']
                a,b=x-w/2,x+w/2
                for y,t in [(L,a),(b,R)]:
                    panel((y+t)/2,s-.04,s+.04,t-y,z,h)
                    barrier(l,y,t,s-.04,s+.04)
                routes['areas'].append([l,hi-.31,hi+.1,a,b])
            else:panel((L+R)/2,s-.04,s+.04,R-L,z,h)

def second(q,routes,area,solid,box):
    # Two independent switchback stacks below the library and aft entrance.
    for aft in [False,True]:
        entrance,turn,back,front,x,w=(183.18,184.7,187.15,179.65,-1.85,1.68) if aft else (161.5,159.5,157.9,165.9,1.85,1.64)
        levels='Cjkln' if aft else 'Cjkl'
        a,b=sorted((front,back))
        for i,(high,low) in enumerate(zip(levels,levels[1:])):
            mid='opqr'[i]
            z=q.levels[low]
            h=q.levels[high]-z
            area(mid,*sorted((turn,back)), -2.7,2.7)
            box('shell','deck',0,(turn+back)/2,q.levels[mid]-.12,5.8,abs(turn-back),.12)
            routes['stairs'].extend([['Second class',low,mid,x,entrance,turn,w],
                                     ['Second class',mid,high,-x,turn,entrance,w]])
            if low=='j':
                # Saloon and passage floors meet these landing edges.
                front=179.65 if aft else 164.6
                a,b=sorted((front,back))
            else:
                a,b=sorted(((179.65 if aft else 165.9),back))
                front=a if aft else b
            area(low,a+.24,b-.24,-2.64,2.64)
            box('shell','deck',0,(front+entrance)/2,z-.12,5.8,abs(front-entrance),.12)
            routes['obstacles'].append([low,*sorted((entrance+(.21 if aft else -.21),back)),-2.92,2.92])
            for side in [-1,1]:
                X=side*2.9
                from passage import openings
                for u,v in ([] if low=='j' and not aft else openings(q,low,X,a-.04,b+.04)):
                    box('shell','chalk',X,(u+v)/2,z,.22,v-u,h)
                for s in [entrance,turn]:
                    box('shell','deck',side*.93,s,z,.082,.082,1.02)
            for s in ([back] if low=='j' else [front,back]):box('shell','chalk',0,s,z,5.96,.16,h)
            # Return the ceiling over the turn to meet the enclosing bulkhead.
            box('shell','deck',0,back,q.levels[high]-.14,6.02,.19,.14)
            if low==levels[-1]:
                box('shell','deck',0,(back+entrance)/2,z-.12,5.8,abs(back-entrance),.12)
            # Below each half landing the opposing rails frame a central screen.
            box('shell','chalk',0,(turn+entrance)/2,z,1.72,abs(turn-entrance),h)
