"""Shelter Deck. Local readings of exhibit 14b. See docs/sprint28.md."""
from collections import defaultdict
import baths407, baths423

def layout(p,casing):
    rooms=[]
    doors=[]
    # Study 257. Respect the adjacent Grand and retain fore-and-aft beds.
    divide,cross,back=43.72,46.00,47.35
    entry=round((cross+back)/2,1)
    def cell(name,a,b,l,r,kind='S'):
        assert a<b and l<r,(name,a,b,l,r)
        rooms.append([name,round(a,5),round(b,5),round(l,5),round(r,5),kind])
    def door(s,x,axis,name,w=.86):
        doors.append(['C',round(s,5),round(x,5),w,name,axis])
    def side(k,a,b,l,r,name,entry=None,kind=None):
        if isinstance(name,int):
            name='C-'+str(name)
            kind='C'
        else:name=('Port ' if k<0 else 'Starboard ')+name
        cell(name,a,b,*sorted([k*l,k*r]),kind or 'S')
        if entry:
            face,at=entry
            if face in 'io':door(at,k*(l if face=='i' else r),'x',name)
            else:door(a if face=='f' else b,k*at,'s',name)
    def row(k,a,b,l,r,names,face):
        for i,n in enumerate(names):
            u=a+(b-a)*i/len(names)
            v=a+(b-a)*(i+1)/len(names)
            side(k,u,v,l,r,n,(face,u+.62 if i%2==0 else v-.62))
    # Fore end, four transverse rooms on either hand. Five pairs of
    # outboard rooms per side share short branches from the fore alleys.
    cell('Forward transverse passage',18.45,19.53,-12.65,12.65,'R')
    for k in [-1,1]:
        for i in range(4):
            # Study 199. C-3/4 reverse the stagger and the entry offset.
            offset=1.8125 if i==1 else 1.35
            side(k,15.24,18.45,i*3.1625,(i+1)*3.1625,2*i+(2 if k<0 else 1),('a',i*3.1625+offset))
        side(k,19.53,48,5.15,6.45,'forward alley',('f',5.8),'R')
        door(48,k*5.8,'s','Forward alley to Grand',1.26)
        # The berth beside C-17 has an ambiguous numeral on the court scan.
        groups=([10,12,14],[16,18,20],[22,24,26],[28,30,32],[34,36,38]) if k<0 else (
            [9,11,15],[17,19,21],[23,25,27],[29,31,33],[35,37,39])
        for i,(inner,n,m) in enumerate(groups):
            # 238. The first branch lies AFTER the baths and C-14/15.
            # Preserve the row and portal order for the public space IDs.
            if i==0:
                side(k,19.53,23.48,6.45,9.38,inner,('f',7.915))
                side(k,23.48,26.73,6.45,9.38,'bath and WC '+str(m),('a',7.915))
                side(k,19.53,23.48,9.38,12.65,n,('f',11.015))
                side(k,23.48,26.73,9.38,12.65,m,('a',11.015))
                side(k,26.73,27.66,6.45,12.65,'branch '+str(n),('i',27.195),'R')
                continue
            # 253. Read the facing door groups across each transverse
            # passage. Retain insertion order for atlas and door identities.
            if i in (1,2):
                start,split,end,alley,top,x=(
                    (27.66,30.46,34.00,35.00,12.65,10.13) if i==1 else
                    (35.00,38.19,40.38,41.42,13.24,11.05))
                side(k,start,split,6.45,9.38,inner,('f',7.915))
                side(k,split,end,6.45,9.38,'bath and WC '+str(m),('a',7.915))
                side(k,start,split,9.38,top,n,('f',11.015 if i==1 else 11.31))
                side(k,split,end,9.38,top,m,('a',x))
                side(k,end,alley,6.45,top,'branch '+str(n),('i',(end+alley)/2),'R')
                continue
            # The final bath and C-32/33 discharge aft, just forward
            # of the Grand. The branch has an inboard return, see build().
            if i==3:
                side(k,41.42,divide,6.45,9.38,inner,('f',7.915))
                side(k,divide,cross,6.45,9.38,'bath and WC '+str(m),('a',7.915))
                side(k,41.42,divide,9.38,13.24,n,('f',11.31))
                side(k,divide,cross,9.38,13.24,m,('a',11.31))
                side(k,cross,back,6.45,12.02,'branch '+str(n),('i',entry),'R')
                continue
            if k>0:continue
            # Court 14b. Both pairs enter from the same branch as C-32/33.
            side(k,48,50.45,6.45,9.38,inner,('f',7.915))
            # Study 265. Preserve the C116 identifier and label after moving
            # its crossing aft, between the bath and C-40/42.
            side(k,50.45,53.16,9.38,10.98,'bath and WC '+str(m),('a',10.18))
            side(k,back,50.45,9.38,13.24,n,('f',11.31))
            side(k,50.45,53.16,10.98,13.24,m,('a',12.02))
            side(k,53.16,54.2,9.38,13.24,'branch '+str(n),('i',53.68),'R')
        side(k,19.53,22.2,0,2.00,41 if k<0 else 'store',('f',.62))
        side(k,19.53,22.2,2.00,5.15,48 if k<0 else 43,('f',3.5))
        side(k,22.2,23.3,0,5.15,'wash passage',('o',22.75),'R')
        side(k,23.3,26.28,0,2.8,'lavatory',('f',1.4))
        row(k,26.28,43.6,2.8,5.15,[52,54,56,58,60] if k<0 else [45,47,49,51,53],'o')
        side(k,23.3,26.28,2.8,5.15,50 if k<0 else 'linen',('o',24.05))
        side(k,43.6,48,2.8,5.15,'steward' if k<0 else 'purser',('o',45.6))
        side(k,43.6,48,0,2.8,'forward pantry' if k>0 else 'service',('o',46.7))
    cell('First uptake and fans',26.28,43.6,-2.8,2.8,'V')
    # Two pairs of singles, each entered from a separate forward branch.
    for n,a,b in [(40,54.2,56.66),(44,57.73,59.75)]:
        for j in range(2):
            side(-1,a,b,9.38+j*1.93,11.31+j*1.93,n+2*j,('f',(10.02 if n==40 else 9.97)+j*1.93))
    side(-1,56.66,57.73,9.38,13.24,'single cabin passage',('i',57.1),'R')
    # Retain the starboard offices. Three rooms around the forward hall
    # occupy the short frontage ahead of the purser.
    # Court 14b, fore end of the purser's office. Study 31.
    in35,branch,out39=6.45,8.62,9.38
    division,split=49.68,50.57
    side(1,back,division,out39,13.24,37,('f',11.31))
    side(1,48,split,in35,out39,35,('f',7.915))
    side(1,division,52.62,out39,13.24,39,('i',(division+52.62)/2))
    # Outer cabins in pairs or threes between the small round service lights.
    for k in [-1,1]:
        def outer(a,b,num,at=None):
            side(k,a,b,8.85 if k<0 and a>=129 and b<=136.2 else 8.33,13.57,num,('i',at or a+.68))
        def services(a,b,n,ward=True):
            t={82.50:83.4,95.51:97.04}.get(a,(a+b)/2)
            if ward:
                for u,v,f,label in [(a,t,'f','fore'),(t,b,'a','aft')]:
                    side(k,u,v,8.33,10.1,'wardrobe '+str(n)+' '+label,(f,9.56 if n==80 else 9.36))
                side(k,a,b,10.1,11.18,'bath lobby '+str(n),('f',10.64),'R')
                door(b,k*10.64,'s','Bath return '+str(n))
                return baths423.pair(cell,door,n)
            else:inner=8.85 if 129<=a<136.2 else 8.33
            for u,v,label in [(a,t,'WC'),(t,b,'bath')]:
                side(k,u,v,inner,13.57,label+' '+str(n),('i',(u+v)/2))
        even=k<0
        start=62 if even else 55
        outer(59.75,64.66,start)
        door(64.66,k*10.65,'s','Sitting room '+str(start))
        outer(64.66,73.19,start+2,72.51)
        services(73.19,75.65,start+2)
        outer(75.65,79.3,start+4,78.62)
        outer(79.3,82.50,start+6)
        services(82.50,85.05,start+6)
        outer(85.05,88.45,start+8,87.77)
        outer(88.45,92.06,start+10)
        if not even:
            outer(92.06,95.51,67,94.87)
            services(95.51,97.98,67)
            outer(97.98,101.15,69)
            outer(101.15,104.8,71,104.16)
            outer(104.8,108.04,73,107.4)
        services(108.04,110.27,80 if even else 73)
        for i,(a,b) in enumerate(zip([110.27,113.93,117.55],[113.93,117.55,120.79])):
            outer(a,b,(82 if even else 75)+2*i,None if even else (None,116.89,120.16)[i])
        if even:services(120.79,123.56,86,False)
        else:baths407.pair(cell,door,(baths407.WC79,baths407.B79))
        outer(123.56,126.78,88 if even else 81)
        if even:
            outer(126.78,129,90)
            services(129,132.72,90,False)
            outer(132.72,136.2,92)
        else:
            outer(126.78,baths407.F,83,129.36)
            baths407.pair(cell,door,(baths407.WC83,baths407.B83))
            outer(baths407.H,136.2,85,133.63)
        # 404. Both starboard entries are aft in their own bays.
        outer(136.2,139.54,94 if even else 87,None if even else 138.90)
        outer(139.54,142.76,96 if even else 89,None if even else 142.14)
        if even:services(142.76,145.5,96,False)
        else:baths407.pair(cell,door,(baths407.WC89,baths407.B89))
        outer(145.5,148.69,98 if even else 91)
        outer(148.69,151.92,100 if even else 93)
        outer(151.92,157.8,102 if even else 'surgery',None if even else 155.53)
    u,v,w=p['crossings']
    g=p['crossWidth']/2
    for k in (-1,1):
        port=k<0
        # Study 274. The first inner pair and the fan room share an end
        # wall. Court exhibit 14b puts the two banks' doors in different
        # groups. Preserve the established opening width and edge setback.
        names=[104,106,108,110,112,'steward station'] if port else [95,97,99,101,103,105]
        pitch=(u-g-casing)/len(names)
        for i,n in enumerate(names):
            a,b=casing+i*pitch,casing+(i+1)*pitch
            aft_entry=n in (104,108,112,95,97,99)
            side(k,a,b,3.05,7.03,n,('o',b-.62 if aft_entry else a+.62))
        side(k,80.15 if port else 82.12,u-g,0,3.05,'ladies lavatory' if not port else 'bath service',('a',1.65))
        for i,(a,b) in enumerate([(u+g,v-g),(v+g,w-g)]):
            n=114 if port else 107
            if i==0:
                # Study 126. Only the forward pair opens to the long alleys.
                side(k,a,(a+b)/2,3.05,7.03,n,('o',87.74))
                side(k,(a+b)/2,b,3.05,7.03,n+2,('a',5.45))
                side(k,a,88.08,0,3.05,'private bath '+str(n),('o',a+.89))
                side(k,88.08,b,0,3.05,n+4,('a',1.62))
            else:
                side(k,a,b-1.6,0,3.05,n+6,('f',1.62))
                # Study 111. The C-122/124 partition is offset from the bath wall.
                partition111=b-2.46 if port else b-1.6
                side(k,a,partition111,3.05,7.03,n+8,('f',5.18) if port else ('o',a+.92))
                side(k,b-1.6,b,0,3.05,'private bath '+str(n+6),('f',1.62))
                side(k,partition111,b,3.05,7.03,124 if port else 'linen press',('o',partition111+.66 if port else b-.81))
        side(k,w+g,100.6,0,3.3,'shared washroom',('f',1.54))
        if port:
            # 391. Court 14b. Pin the cabin row to the crossing, pantry
            # stair and after hall. Preserve C276–285 in their old order.
            start=w+g
            for n,end,gate in [(126,101.47,99.24),(128,104.61,103.88),
                               (130,107.77,105.37),(132,110.84,109.96),
                               (134,113.86,111.51),(136,116.98,116.25)]:
                side(k,start,end,3.3,7.03,n,('o',gate))
                start=end
            side(k,start,117.94,2.8,7.03,'pantry passage',kind='R')
            door(117.46,-2.8,'x','Port pantry passage',.76)
            side(k,117.94,121.18,2.8,7.03,138,('o',120.26))
            side(k,121.18,124.36,2.8,7.03,140,('o',122.06))
            side(k,124.36,129,2.8,7.03,'barber shop',('a',4.26))
        else:
            # 396. Pantry and service share the first bay. Register the
            # starboard row between the crossing and the pantry stair.
            start=w+g
            for label,end,gate in [('pantry',99.96,99.27),('service',101.51,100.89),
                                   (117,104.54,103.53),(119,107.57,106.64),(121,110.61,108.54)]:
                side(k,start,end,3.3,7.03,label,('o',gate))
                start=end
            side(k,start,113.78,3.3,7.03,'Marconi and postal staff')
            door(111.06,6.08,'x','Starboard Marconi and postal staff',.66)
            # The saloon opens into the pantry and the after hall.
            side(k,115,117.36,2.8,7.03,'maids and valets station',('i',115.8344))
            side(k,117.36,129,2.8,7.03,'maids and valets saloon',('a',3.60),'P')
        aft=p['afterCross']
        if port:row(k,136.2,149.2,3.18,7.03,[142,144,146,148],'o')
        else:
            # Study 400. Scale the 14b wall pitches to the hall and bath.
            # C-123 and C-125 enter beside their common partition.
            for name,a,b,t in [(123,136.2,139.94,138.85),(125,139.94,143.31,140.95),
                               (127,143.31,146.73,145.96),('steward',146.73,149.2,148.24)]:
                side(k,a,b,3.18,7.03,name,('o',t))
        side(k,149.2,aft-g,5.10,7.03,'bathroom',('o',150.2))
        side(k,151.02,aft-g,0,3.18,'sanitary lobby',('a',1.5))
        side(k,aft+g,157.85,0,3.18,'service closet' if port else 'linen locker',('f',1.56))
        if port:row(k,aft+g,157.85,3.18,7.03,['restaurant manager','chief steward'],'o')
        else:
            side(k,aft+g,155.64,3.18,7.03,'assistant doctor',('o',154.3))
            side(k,155.64,157.85,5.08,7.03,'doctor',('o',157.23))
    cell('Second uptake and fans',casing,80.15,-3.05,3.05,'V')
    cell('Fourth casing and tanks',136.2,149.2,-3.18,3.18,'V')
    # Keep the shelf below the 46.40 light at each branch end.
    for k in [-1,1]:
        side(k,cross,back,12.02,13.24,'light locker',('i',entry))
    side(1,split,52.62,in35,branch,'bath and WC 39',('i',51.51))
    side(1,split,52.62,branch,out39,'branch 39',kind='R')
    door(52.62,(branch+out39)/2,'s','Starboard branch 39',.70)
    # Append subdivisions so existing room IDs survive the refit.
    for k,count in [(-1,4),(1,3)]:
        side(k,149.2,aft-g,3.18,5.1,'inner bathroom',('a',4.14))
        pitch=3.18/count
        for i in range(count):
            title='aft WC '+str(i+1)
            side(k,149.2,151.02,i*pitch,(i+1)*pitch,title)
            door(151.02,k*(i+.5)*pitch,'s',rooms[-1][0],.66)
    side(1,155.64,157.85,3.18,5.08,'doctor bedroom',('o',156.96))
    for k in [-1,1]:
        side(k,102.49,104,0,3.3,'fan trunk',kind='V')
        for i in range(3 if k<0 else 1):
            side(k,100.6,102.49,i*1.1,(i+1)*1.1,'midship WC '+str(i+1),('f',(i+.5)*1.1))
    side(1,100.6,102.49,1.1,3.3,'basin recess',('f',2.15))
    for i in range(4):
        pitch=3.05/4
        side(1,80.15,82.12,i*pitch,(i+1)*pitch,'ladies WC '+str(i+1))
        door(82.12,(i+.5)*pitch,'s',rooms[-1][0],.65)
    baths407.pair(cell,door,(baths407.B91,baths407.WC91))
    baths407.pair(cell,door,(baths407.B85,baths407.WC85))
    baths407.pair(cell,door,(baths407.B81,baths407.WC81))
    return rooms,doors

def build(q,nav,floor,wall,box):
    casing=q.publicA['forward'][0]
    rooms,doors=layout(q.passenger,casing)
    nav['accommodation']=rooms
    nav['service44']=[r[0] for r in rooms[248:]]
    nav['roomDoors']=[]
    nav['branchReturns']={}
    edges=defaultdict(list)
    portals=defaultdict(list)
    nav['bathSteps423']=baths423.LOBBIES
    for u,v,L,R in baths423.LOBBIES.values():
        floor('C',u,v,L,R)
        box('shell','chalk',(L+R)/2,(u+v)/2,q.levels['C']+2.537,R-L,v-u,.05)
    def edge(axis,c,a,b):edges[axis,c].append((a,b))
    for name,a,b,l,r,kind in rooms:
        if name in baths407.STRIPS:
            if name==baths407.WC89:baths407.walls(q,nav,floor,box,edge)
            continue
        if kind!='V':
            # The forward Grand slab already spans the inner strip.
            if not (a>=48 and b<=52.62 and 6.45<=abs(l)<=9.38 and 6.45<=abs(r)<=9.38):
                if name=='Starboard surgery':
                    # The first risers fit below C-93. Open the
                    # upper part of the flight only, inside the lobby.
                    from surgery613 import CUT,TOP,OUT
                    floor('C',a,CUT,l,r)
                    floor('C',CUT,TOP,OUT,r)
                    floor('C',TOP,b,l,r)
                else:floor('C',a,b,l,r)
            box('shell','chalk',(l+r)/2,(a+b)/2,q.levels['C']+2.537,r-l,b-a,.05)
        if name=='Starboard maids and valets station':
            # 396. Carry the saloon forward around the casing, keeping
            # its inner stair door and the two existing survey areas.
            nav['staffReturn396']=[113.78,a,3.30,r]
            floor('C',113.78,a,3.30,r)
            box('shell','chalk',(3.30+r)/2,(113.78+a)/2,q.levels['C']+2.537,r-3.30,a-113.78,.05)
            edge('x',3.30,113.78,a)
            edge('s',a,l,3.30)
        else:edge('s',a,l,r)
        if name=='Starboard Marconi and postal staff':
            # X654 is recessed from the cabin alley.
            nav['postalEntry396']=[a,111.51,6.08,r]
            edge('x',6.08,a,111.51)
            edge('s',111.51,6.08,r)
        if name in ('Port branch 30','Starboard branch 31'):
            # Continue only the inboard arm to the Grand boundary.
            # The fore alley and C-36/37 already provide both side walls.
            u,v=(-9.38,-6.45) if l<0 else (6.45,9.38)
            nav['branchReturns'][name]=[b,48,u,v]
            floor('C',b,48,u,v)
            box('shell','chalk',(u+v)/2,(b+48)/2,q.levels['C']+2.537,v-u,48-b,.05)
            edge('s',48,u,v)
            edge('s',b,l if l<0 else v,u if l<0 else r)
        # 618. Passenger and afterwell supply the common after face.
        elif name!='Starboard surgery':edge('s',b,l,r)
        for x in (l,r):
            if name in baths423.LOBBIES and abs(x)==11.18:continue
            if abs(x)>=12.65:
                nav['obstacles'].append(['C',a,b,x-.05,x+.05])
            else:edge('x',x,a,b)
    # Register after the rooms so existing door and feedback IDs retain their order.
    for u,v,L,R in baths423.LOBBIES.values():
        for end in (u,v):edge('s',end,L,R)
    # Study 390. Keep both room IDs for existing viewpoints, but the
    # staff saloon is continuous across their internal survey line.
    assert edges['s',117.36].count((2.8,7.03))==2
    edges['s',117.36]=[span for span in edges['s',117.36] if span!=(2.8,7.03)]
    # Close the shallow blind return behind the ends of the new
    # 34.50 branches where the lining steps outboard at station 34.25.
    for hand in (-1,1):edge('x',hand*12.65,34.25,35.00)
    # Study 125. Separate inner strips in the C-107/114 bath group.
    # The inner starboard strip carries another bath label, access unknown.
    nav['bathReserves125']=[]
    for divider in (-.96,1.12):
        edge('x',divider,85.82,88.08)
        nav['bathReserves125'].append(['C',85.82,88.08,min(divider,0),max(divider,0),
            'Bath' if divider>0 else 'Unknown'])
    # Study 120. The plan shows a narrow division at the centreline
    # side of each bath. No legible door stroke into either strip.
    for hand in (-1,1):edge('x',hand*1.00,95.76,97.36)
    # Study 115. Keep the bath bay shown inboard of the linen press
    # separate. No door stroke into it can be identified in exhibit 14b.
    edge('x',5.26,95.76,97.36)
    nav['bathReserve115']=['C',95.76,97.36,3.05,5.26]
    # Close the rest of the uptake and stair envelopes along both alleys.
    for k in (-1,1):
        for a,b in [(casing,129),(136.2,157.85)]:
            edge('x',k*7.03,a,b)
            for s in q.passenger['crossings']+[q.passenger['afterCross']]:
                if a<s<b:doors.append(['C',s,k*7.03,q.passenger['crossWidth'],'Cross passage','x'])
        edge('x',k*8.33,59.75,129)
        edge('x',k*8.33,136.2,157.8)
        # Narrow strip beside the after hall bulkhead.
        edge('x',k*8.85 if k<0 else 8.33,129,136.2)
    for s in q.passenger['crossings']+[q.passenger['afterCross']]:
        for k in (-1,1):edge('s',round(s+k*q.passenger['crossWidth']/2,5),-7.03,7.03)
    # Study 410. This is a second entrance in both rooms. It has
    # its own schedule so corridor labels and door IDs remain stable.
    portals['s',101.15].append((10.46,.76,'C-69 to C-71'))
    portals['s',104.80].append((10.32,.76,'C-71 to C-73'))
    portals['s',113.93].append((11.21,.76,'C-75 to C-77'))
    portals['s',117.55].append((10.95,.76,'C-77 to C-79'))
    portals['s',126.78].append((10.95,.76,'C-81 to C-83'))
    portals['s',136.2].append((9.82,.76,'C-85 to C-87'))
    portals['s',139.54].append((10.21,.76,'C-87 to C-89'))
    for _,s,x,width,label,axis in doors+nav['suiteDoors'][:4]:
        c,t=(x,s) if axis=='x' else (s,x)
        portals[axis,c].append((t,width,label))
    for (axis,c),runs in edges.items():
        merged=[]
        for a,b in sorted(runs):
            if merged and merged[-1][1]>=a-.001:merged[-1][1]=max(b,merged[-1][1])
            else:merged.append([a,b])
        if axis=='x' and abs(c)==7.03:
            # Open the alley to the port passage and starboard recess.
            fore,aft=(116.98,117.94) if c<0 else nav['postalEntry396'][:2]
            i=next(i for i,(a,b) in enumerate(merged) if a<fore and b>aft)
            a,b=merged[i]
            merged[i:i+1]=[(a,fore),(aft,b)]
        for a,b in merged:
            cuts=sorted(d for d in portals[axis,c] if a<d[0]<b)
            if axis=='s' and c==15.24:
                # One wall, eight lights, no passage between well and cabins.
                assert (a,b)==(-12.65,12.65) and not cuts
                nav['obstacles'].append(['C',c-.05,c+.05,a,b])
            else:
                wall('C',c,a,b,cuts,axis=='x','roomDoors')
    nav['roomDoors']=[r for r in nav['roomDoors'] if r not in nav['suiteDoors']]
    # Keep the existing link and leaf order after switching C-122 to a transverse wall.
    scheduled=nav['roomDoors']
    link410,=[r for r in scheduled if r[4]=='C-87 to C-89']
    scheduled.remove(link410)
    nav['link410']=link410
    link411,=[r for r in scheduled if r[4]=='C-85 to C-87']
    scheduled.remove(link411)
    nav['link411']=link411
    link415,=[r for r in scheduled if r[4]=='C-81 to C-83']
    scheduled.remove(link415)
    nav['link415']=link415
    link423,=[r for r in scheduled if r[4]=='C-75 to C-77']
    scheduled.remove(link423)
    nav['link423']=link423
    nav['links431']=[]
    for label in ('C-69 to C-71','C-71 to C-73'):
        link,=[r for r in scheduled if r[4]==label]
        scheduled.remove(link)
        nav['links431'].append(link)
    link419,=[r for r in scheduled if r[4]=='C-77 to C-79']
    scheduled.remove(link419)
    nav['link419']=link419
    # Keep X431/432 between X430 and X433 after moving both doors forward.
    crossing=[next(r for r in scheduled if r[4]==name) for name in ('C-12','C-10','C-9','C-11')]
    for leaf in crossing:scheduled.remove(leaf)
    at=next(i for i,d in enumerate(scheduled) if d[4]=='Port branch 36')
    scheduled[at:at]=crossing
    for first,second in [('C-114','C-116'),('C-107','C-109')]:
        leaf=next(d for d in scheduled if d[4]==second)
        scheduled.remove(leaf)
        scheduled.insert(next(i+1 for i,d in enumerate(scheduled) if d[4]==first),leaf)
    c122=next(d for d in scheduled if d[4]=='C-122')
    scheduled.remove(c122)
    scheduled.insert(next(i for i,d in enumerate(scheduled) if d[4]=='C-124'),c122)
    # Keep X465/466, X484/486 and X490/491 stable across studies 261 and 265.
    for name,before in [('C-36','C-38'),('C-34','C-38'),
                        ('C-35','Starboard bath and WC 39'),('C-37','C-39'),
                        ('C-42','C-46'),('C-40','C-46')]:
        leaf=next(d for d in scheduled if d[4]==name)
        scheduled.remove(leaf)
        scheduled.insert(next(i for i,d in enumerate(scheduled) if d[4]==before),leaf)
    # Preserve X608, X611 and X656 when changing the serving wall.
    for name,before in [('Port pantry passage','C-138'),('Port barber shop','C-142'),
                        ('Starboard maids and valets saloon','C-123')]:
        leaf=next(d for d in scheduled if d[4]==name)
        scheduled.remove(leaf)
        scheduled.insert(next(i for i,d in enumerate(scheduled) if d[4]==before),leaf)
    # Move the leaf, preserving X655 and all following door references.
    station=next(d for d in scheduled if d[4]=='Starboard maids and valets station')
    scheduled.remove(station)
    scheduled.insert(next(i for i,d in enumerate(scheduled)
                          if d[4]=='Starboard maids and valets saloon'),station)
    # 396. Preserve X654 after the door moves into the recess.
    postal=next(d for d in scheduled if d[4]=='Starboard Marconi and postal staff')
    scheduled.remove(postal)
    scheduled.insert(scheduled.index(station),postal)
    baths407.schedule(scheduled)
    baths423.schedule(scheduled)
    assert len(nav['roomDoors'])==len(doors),(len(nav['roomDoors']),len(doors))
