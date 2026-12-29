"""Measured in metres aft and outboard. Reversible fits, not surveyed room positions."""
import berths63
from doors29 import leaves
from berths59 import fit as fit_third
from fittings import Parts
from joinery import door
from skin import zone
from passage import height,N_OUT,N_LANE,ST_LANE,ST_OUT,O_OUT,O_LANE,O_TURN

class Wing:
    """One side of a passage. Paths start on a previously tested landing."""
    def __init__(self,ctx,level,hand,head):
        self.q,self.nav,self.box,self.batches,self.deck,self.navface=ctx
        self.k,self.hand,self.head=level,hand,head
        self.d={'U':'D','Bath':'F','Peak':'Orlop','h':'F','i':'G','l':'F','n':'G','f':'F','g':'G','m':'F','E':'E','N':'E'}[level]
    def x(self,u):return self.hand*u
    def bounds(self,l,r):return sorted((self.x(l),self.x(r)))
    def z(self,s):
        if self.k=='E':return height(self.q,s)
        if self.k=='f':
            a,b=self.q.forwardGrade
            t=max(0,min(1,(s-a)/(b-a)))
            return self.q.levels['f']*(1-t)+self.q.levels['m']*t
        return self.q.levels[self.k]
    def piece(self,a,b,l,r,z,h,mat='chalk'):
        if b-a<.00001 or r-l<.00001:return
        # Study 130. Long chords miss the sheer at the berth partitions.
        # Split lining and partitions together, preserving their plan edges.
        court=self.k=='g' and self.hand<0 and 11.66<=a+.04 and b<=22.10 and l>=4.49
        permanent=self.k=='f' and self.head==2.19 and (l>=5.70 or 22.17<=a<38.68)
        forward=self.k=='f' and self.head==2.21 and b<=22.12
        bank_e=self.k=='E' and ((165.2<=a and b<=198.91 and self.head==2.39) or (self.hand>0 and 24.9<a<162 and l>=7.46) or (self.hand<0 and 26<a<162 and l>=7.03))
        cold=self.k=='i' and self.head==2.19 and 159.46<a<175.81
        forward_e=self.k=='E' and self.head==2.38 and -5.64<a<9.1
        # The extended office shares the stair cheek. Match the lining
        # and floor vertices at each change in sheer across that junction.
        mail=self.k=='g' and self.hand>0 and 11.53<a<22.10 and b<=22.10
        watch=self.k in ('E','f','g') and (-26.33 if self.k=='E' else -22.68)<a and b<=-9.08
        # 480. At No. 2 the fore casing cheeks and lining cross the
        # change in sheer at s=0. Use the same break in the adjoining deck.
        hatch_g=self.k=='g' and self.head==2.21 and (-.82<=a or (-5.02<=a and l>=5.85)) and b<6.60
        graded=watch or hatch_g or mail or (self.k=='f' and self.head==2.29) or bank_e or forward_e or cold or (self.k=='m' and 109.69<a<119.91)
        if (court or permanent or forward or graded or (self.k=='l' and self.head==2.32)) and (mat=='chalk' or (graded and mat=='deck')):
            # The E and cold store banks below are split at the exact profile and sheer
            # breaks, so extra longitudinal cuts add only internal faces.
            if not graded and b-a>1.45:
                self.piece(a,(a+b)/2,l,r,z,h,mat)
                self.piece((a+b)/2,b,l,r,z,h,mat)
                return
            if r-l>1.45:
                self.piece(a,b,l,(l+r)/2,z,h,mat)
                self.piece(a,b,(l+r)/2,r,z,h,mat)
                return
        # E's port and starboard passage grades follow the same frame breaks.
        cuts=[a]+([s for s,_ in self.q.passage['profile'] if a<s<b] if self.k=='E' else [])+[b]
        if graded:cuts=sorted(set(cuts+[s for s,_ in self.q.sheer if a<s<b]))
        if self.k=='f':cuts=sorted(cuts+[s for s in self.q.forwardGrade if a<s<b])
        for u,v in zip(cuts,cuts[1:]):
            if self.z(u)==self.z(v):
                self.box('shell',mat,self.x((l+r)/2),(u+v)/2,self.z(u)+z,r-l,v-u,h)
            else:
                L,R=self.bounds(l,r)
                a0=[(x,s,self.z(s)+z) for x,s in [(L,v),(R,v),(R,u),(L,u)]]
                b0=[(x,s,Z+h) for x,s,Z in a0]
                for pts in [a0[::-1],b0]+[[a0[i-1],a0[i],b0[i],b0[i-1]] for i in range(4)]:
                    self.navface('shell',mat,pts)
    def area(self,a,b,l,r):
        self.nav['areas'].append([self.k,a,b,*self.bounds(l,r)])
    def slab(self,a,b,l,r):
        self.area(a,b,l,r)
        self.piece(a,b,l,r,-.085,.085,'deck')
        self.piece(a,b,l,r,self.head,.04)
    def wall(self,a,b,l,r):
        if b-a<.0001 or r-l<.0001:return
        self.nav['obstacles'].append([self.k,a,b,*self.bounds(l,r)])
        self.piece(a,b,l,r,0,self.head)
        if b-a>1:self.piece(a,b,l-.014,r+.014,.015,.093,'iron')
    def end(self,s,l,r):self.wall(s-.037,s+.037,l,r)
    def side(self,u,a,b):self.wall(a,b,u-.037,u+.037)
    def opening(self,s,u,along,sign,label,w=.86,*,reverse=False,sill=.16):
        x=self.x(u)
        z=self.deck(x,s,self.k)+self.z(s)-self.q.levels[self.k]
        hand=-self.hand if reverse else self.hand
        part=Parts(self.batches,'LowerLeaf',zone(s),(x,s,z),(0,1) if along else (hand,0))
        if self.k=='g' and self.hand<0 and not along and sign>0 and label.endswith(' · Third-class room by court'):
            from door478 import compact
            compact(part,w-.035,1.96)
        else:
            door(part,w-.035,1.96,sill=sill)
        if self.k=='E' and label.endswith(' · Trimmers’ watch'):
            seat=Parts(self.batches,'WatchSeat179',zone(s),(x,s,z),(0,1))
            seat.box('iron',0,.075,-.026,w+.125,.18,.027,True)
        if self.k=='g' and label.endswith((' · Forward third-class cabin',' · Third-class cabin beside stair')):
            # Study 119. Level sill over a steeply sheered deck.
            seat=Parts(self.batches,'SillSeat119',zone(s),(x,s,z),(hand,0))
            seat.box('iron',0,.075,-.024,w+.125,.18,.025,True)
        leaves[-1].update(kind='public',level=self.k,label=label,turn=hand*sign*(1 if along else -1))
        a,b=(w/2,.045) if along else (.045,w/2)
        self.piece(s-a,s+a,u-b,u+b,2.013,self.head-2.013)
    def lining150(self,a,b,l,r):
        # Comparative plain finish. Keep the door plane and jambs clear.
        # Run the horizontal mouldings on three faces, mitre-free returns.
        for z,h,d in ((.018,.105,.016),(.123,.021,.021),
                      (2.285,.022,.016),(2.307,.041,.024),(2.348,.034,.033)):
            x=r-.037
            self.piece(a+.037,b-.037,x-d,x,z,h,'deck')
            for s in (a+.037,b-.037-d):
                self.piece(s,s+d,l+.092,x-d,z,h,'deck')
    def room(self,a,b,l,r,name,path):
        name=self.d+' Deck · '+name
        self.nav['lowerRooms'].append([self.k,a,b,*self.bounds(l,r),name])
        self.path(path)
        return name
    def path(self,path):
        from staff300 import bypass
        self.nav['lowerPaths'].append(bypass([[self.x(x),s,self.k] for x,s in path]))
    def row(self,a,b,l,r,count,name,start,lane,existing=False,door_station=None):
        """Direct openings along a common passage wall."""
        # Study 178. At the final bays below the counter, end the lining
        # against the inner face of the transverse partition. Keep a 5 mm
        # seat behind the lining face for the floor and room-side skirting.
        # Room axes, berth feet, jambs and the hatch alley stay put.
        if (self.k,self.hand,a,b) in {('i',-1,198.40,202.38),
                                      ('i',1,198.40,202.38),
                                      ('E',-1,189.30,198.87)}:
            last=a+(b-a)*(count-1)/count
            self.slab(a,last,l,r)
            self.side(r,a,last)
            self.area(last,b,l,r)
            self.piece(last,b,l,r-.032,-.085,.085,'deck')
            self.piece(last,b,l,r,self.head,.04)
            stop=b-.037
            self.nav['obstacles'].append([self.k,last,stop,*self.bounds(r-.037,r+.037)])
            self.piece(last,stop,r-.037,r+.037,0,self.head)
            self.piece(last,stop,r-.051,r-.032,.015,.093,'iron')
        elif self.k=='g' and self.hand<0 and name=='First-class baggage':
            from baggage529 import entry
            entry(self,a,b,l,r)
            self.side(r,a,b)
        else:
            self.slab(a,b,l,r)
            self.side(r,a,b)
        if self.k=='m' and a==109.74:
            # Share the saloon's 96 mm end wall. Extend it to the service lining.
            self.wall(a-.048,a+.048,self.q.passage['saloon']['wall'],r)
        else:self.end(a,l,r)
        for i in range(count):
            u=a+(b-a)*i/count
            v=a+(b-a)*(i+1)/count
            s=(u+v)/2 if door_station is None else door_station
            if self.k=='E' and self.hand<0 and a==189.30 and i==1:s=193.16
            # Study 259. Adjust only the internal room divisions. Scotland
            # Road, the starboard passage, doors and path origins stay put.
            if self.k=='E' and self.hand>0 and name=='Second class':
                fitted={102.952:102.80,126.8125:126.55}
                u=fitted.get(round(u,4),u)
                v=fitted.get(round(v,4),v)
                assert u+.43<s<v-.43
            # 462. Keep both door centres but clear the 7.05/7.10 m side lights.
            if self.k=='E' and name=='Forward lavatories' and a==5.35:
                assert count==2
                if i==0:v=7.32
                else:u=7.32
            # 464. Clear the port rim at 1.90 without moving either doorway.
            if self.k=='f' and self.hand<0 and a==-.62 and name=='Forward third-class cabin':
                assert count==3
                if i==0:v=1.71
                if i==1:u=1.71
            if door_station is not None:
                assert count==1 and u+.43<s<v-.43
            # 466. Move the cabin divider off light 281. Keep the D alley
            # return at 19.80 and both established entrance stations.
            if self.k=='f' and self.hand<0 and name=='Third-class forward berths' and a==15.24:
                assert count==3
                if i==1:v=19.67
                if i==2:u=19.67
            self.end(v,l,r)
            end=min(l+1.15,(l+r)/2)
            if name in berths63.NAMES and r-l<2.7:end=min(end,r-1.0)
            if name in ('Engineering officers','Assistant engineers'):end=12.30
            approach=s
            if name=='Third-class room by court':
                approach+=.12
                end=r-1.15
            label=self.room(u,v,l,r,name,start+[(lane,approach),(end,approach)])
            if not existing:
                begin=110.49 if self.k=="m" and name=="Pantry service bay" else u
                self.side(l,begin,s-.43);self.side(l,s+.43,v)
            self.opening(s,l,True,1,label)
            if name in ('Third-class forward berths','Third-class after cabin','Third-class cabin','After starboard cabin bay'):
                # Preserve the existing stacks until the individual bays are registered.
                fit_third(self,u,v,6.70 if self.k=='E' and self.hand<0 and a==189.30 else l,r)
            if self.k in ('f','g') and name=='Forward third-class cabin':
                fit_third(self,u,v,l,r)
                if i==0:
                    # Bridge the interpolation difference near the bow datum.
                    self.piece(a,b,r-.037,r+.037,-.012,.024)
            if self.k=='E' and name=='First class':
                self.lining150(u,v,l,r)
            if name in berths63.NAMES or (name=='Second class' and u>=86.98):
                berths63.fit(self,u,v,l,r,name)
    def branches(self,a,b,l,r,n,depth,name,start,lane,half_alley=.56):
        """Paired compartments off each short transverse return."""
        self.slab(a,b,l,r)
        self.side(r,a,b)
        self.end(a,l,r)
        for i in range(n):
            u=a+(b-a)*i/n
            v=a+(b-a)*(i+1)/n
            s=(u+v)/2
            self.end(v,l,r)
            self.side(l,u,s-half_alley);self.side(l,s+half_alley,v)
            for sign in [-1,1]:
                t=s+sign*half_alley
                A,B=sorted((t,u if sign<0 else v))
                for j in range(depth):
                    L=l+(r-l)*j/depth
                    R=l+(r-l)*(j+1)/depth
                    x=(L+R)/2+(.326 if name=="Third-class room by court" else 0)
                    if j:self.side(L,A,B)
                    self.end(t,L,x-.43);self.end(t,x+.43,R)
                    end=t+sign*.62 if name=='Second-class room' and B-A<2.05 else (A+B)/2
                    label=self.room(A,B,L,R,name,start+[(lane,s),(x,s),(x,end)])
                    self.opening(t,x,False,sign,label)
                    if name=='Third-class cabin':fit_third(self,A,B,L,R,sign)
                    if name in berths63.NAMES:berths63.fit(self,A,B,L,R,name,sign)

def build(q,nav,box,batches,deck,face):
    ctx=q,nav,box,batches,deck,face
    nav.update(lowerRooms=[],lowerPaths=[])
    for hand in [-1,1]:
        for level,head,limit in [('h',2.32,5.94),('i',2.19,5.06)]:
            w=Wing(ctx,level,hand,head)
            a,b=194.24,202.38
            # Retain the hatch trunk and the O division. Open towards the
            # forward end of the return, never through the passenger division.
            w.area(b-.05,202.83,2.59,3.48)
            if level=='i':
                w.slab(a,198.40,2.80,3.73)
                # Study 127. Carry the two aft bays inboard together.
                # Preserve 1.54 m for a lower and upper berth and the door.
                aft_inner=3.50
                w.slab(198.40,b,2.80,aft_inner)
            else:w.slab(a,b,2.80,3.73)
            from hatch559 import alley
            alley(w,a,b)
            w.end(a,2.80,3.73)
            start=[(3.08,207.7),(3.08,203)]
            w.path(start+[(3.08,a+.46)])
            w.row(a,198.32,3.73,limit+.93,2,'After third-class room',start,3.08)
            if level=='i':
                w.end(198.4,aft_inner,3.73)
            w.row(198.40,b,aft_inner if level=='i' else 3.73,aft_inner+1.54 if level=='i' else limit,2,'After third-class room',start,3.08)
            w.side(3.73,198.32,198.40)
        w=Wing(ctx,'l',hand,2.32)
        # Casing-side alley steps out beyond M, with a transverse connection
        # to the library stair. Retain an independent approach aft of N.
        for station in [163.32,181.42]:
            w.area(station-.55,station+.55,2.48,3.14)
        w.slab(158.43,177.56,2.9,4.33)
        w.slab(177.70,193.94,2.9,4.33)
        w.side(2.9,187.15,193.94)
        w.end(193.94,2.9,4.33)
        # Study 500 opens only the port alley at N, after older doors.
        if hand>0:
            w.side(2.9,165.9,177.56);w.side(2.9,177.7,179.65)
            for s in [177.56,177.70]:w.end(s,2.9,4.33)
        fore=[(1.85,162.6),(1.85,163.32)]
        aft=[(1.85,181.72),(1.85,181.42)]
        w.side(4.33,175.78,177.56);w.side(4.33,177.70,178.01)
        if hand<0:
            w.side(4.33,160.04,164.11)
        w.branches(164.11 if hand<0 else 160.04,175.78,4.33,11.82,2 if hand<0 else 3,3 if hand<0 else 2,'Second-class room',fore+[(3.58,163.32)],3.58)
        w.branches(178.01,187.98,4.33,9.73,2,2,'Second-class room',aft+[(3.58,181.42)],3.58)
        w.side(4.33,187.98,188.06)
        w.row(188.06,193.94,4.33,8.32,2,'Aft outboard accommodation',aft+[(3.58,181.42)],3.58)
        from after159 import fit as aft_fit
        aft_fit(w)
        w.slab(158.43,160.04,4.33,7.5)
        w.end(160.04,4.33,7.5);w.side(7.5,158.43,160.04)
        w.slab(141.24,158.43,6.08,7.5)
        w.end(141.24,6.08,7.5)
        from m504 import approach
        w.branches(141.24,158.43,7.5,13.36,3,2,'Second-class room',
                   approach(w),6.78)
    working(ctx)
    service(ctx)
    forward(ctx)
    after_g(ctx)
    from returns557 import build as returns557
    returns557(ctx)
    fore_cross(ctx)
    stores(ctx)
    stern_e(ctx)
    watches(ctx)
    from crew37 import build as crew
    crew(ctx)
    from provisions37 import build as provisions
    provisions(ctx)
    from engineering37 import build as engineAccess
    engineAccess(ctx)
    from cargo37 import build as cargo
    cargo(ctx)
    from stays633 import fit as stiffen_c
    stiffen_c(ctx)
    from mail518 import build as mail_hold
    mail_hold(ctx)
    from specie612 import build as specie_room
    specie_room(ctx)
    from mail617 import build as mail_bags
    mail_bags(q,nav,batches)
    from casing50 import fit as casing_fit
    casing_fit(ctx)
    from service52 import fit
    fit(ctx)

def e_banks():
    # hand, start, end, inboard lining, outboard lining, count, provisional use.
    # Do not cut a door through a bend or into the cross-ship gangway.
    for a,b,r,n,name in [
        (15.8,26,11.45,3,'Petty officers'),(26.08,36,12.3,2,'Deck crew and mess'),
        (36.08,46,12.8,2,'Kitchen staff'),(46.08,56,13.2,2,'First-class stewards'),
        (56.08,64,13.4,2,'Bath and linen stewards'),(64.08,75,13.5,2,'Stewardesses'),
        (75.08,86,13.5,2,'First saloon waiters'),(86.08,95,13.5,2,'Second saloon waiters'),
        (95.08,104,13.5,2,'Third saloon waiters'),(104.08,112,13.5,2,'Restaurant staff'),
        (112.08,120,13.5,2,'Cooks and bakers'),(120.08,122.39,13.5,1,'Storekeepers'),
        (122.61,128.96,13.5,2,'Storekeepers'),(129.04,135.94,13.5,1,'Engine staff mess'),
        (140.08,146.71,13.5,1,'Aft service compartment'),(146.88,151,13.5,1,'Aft service compartment return'),
        (151.08,157,13.5,2,'Medical service'),(159.59,161.82,8.58,1,'Potato store'),
        (165.26,175.78,12.18,4,'Third-class after cabin'),(178.01,189.21,10.6,4,'Third-class after cabin'),
        (189.3,198.87,8.62,3,'Third-class after cabin')]:
        l=7.0754 if a<122.5 or 146.8<a<165 else 9.8354 if a<146.8 else 6.7
        if a in (165.26,178.01):l=N_OUT
        if a==189.30:l=O_OUT
        # The outer lining remains outboard across the entire turn.
        if a==146.88:
            yield -1,a,150.91,9.8354,r,1,name
            continue
        yield -1,a,b,l,r,n,name
    for a,b,r,n,name in [
        (24,32.225,12.35,0,'E-5 to E-8 branch'),
        (32.225,48.70,12.35,0,'E outer branches'),
        (48.70,55.82,13.22,1,'First class'),(56,78.92,13.35,3,'First class'),
        (79,118.92,13.5,10,'Second class'),(119,122.38,13.5,1,'Second class'),
        (122.63,139.36,13.5,4,'Second class'),(141.05,148.05,13.5,1,'Second class'),
        (148.26,161.82,13.32,3,'Second class'),
        (165.26,175.78,12.18,4,'Third-class after cabin'),(178.01,182.56,11.4,2,'Third-class after cabin')]:
        yield 1,a,b,(ST_OUT if a>=165.26 else 8.98 if 122.5<a<146.8 else 7.52),r,n,name

def e_openings(x,start,end):
    if abs(x+9.8354)<.001 and start<139 and end>140:yield 139.02,139.98
    if abs(x-8.98)<.001 and start<139.47 and end>140.69:yield 139.47,140.69
    if abs(x+7.0754)<.001 and start<158.12 and end>159.16:yield 158.12,159.16
    for hand,a,b,l,r,count,name in e_banks():
        if abs(x-hand*l)>.0001:continue
        if hand>0 and a>=165.26:
            if a==165.26:
                from bays558 import MOUTHS
                for u,v in MOUTHS:
                    if start<u and v<end:yield u,v
            continue
        if name=='E-5 to E-8 branch':
            from branch413 import SECOND_FRONT,SECOND_BACK
            if start<SECOND_FRONT and SECOND_BACK<end:yield SECOND_FRONT+.037,SECOND_BACK-.037
        if name=='E outer branches':
            from branch436 import AXES
            for _,front,back in AXES:
                if start<front and back<end:yield front+.037,back-.037
        for i in range(count):
            s=51.91 if a==48.70 and hand>0 else a+(i+.5)*(b-a)/count
            if hand<0 and a==189.30 and i==1:s=193.16
            if start<s-.43 and s+.43<end:yield s-.43,s+.43

def working(ctx):
    for hand,a,b,l,r,count,name in e_banks():
        if name=='E-5 to E-8 branch':
            from branch413 import second
            second(ctx)
            continue
        if name=='E outer branches':
            from branch436 import bank
            bank(ctx)
            continue
        w=Wing(ctx,'E',hand,2.39)
        if hand<0:
            lane=5.78 if l<8 else 8.54
            start=14.32 if a<122.5 else 123.8 if a<146.8 else 148.1 if a<165 else 181.42
        else:
            lane=6.85 if l<8 else 8.31
            start=next(s for key,s,*_ in w.q.passage['doors'] if key=='e') if a<122.5 else 123.17 if a<146.8 else 147.47 if a<162 else 181.42
        # Study 263. Only the inboard passage wall turns at 146.8.
        # Close the paired ends outboard, keeping both e_openings fixed.
        door_station=51.91 if a==48.70 and hand>0 else None
        if name=='Aft service compartment':
            door_station=(a+b)/2
            b=146.64
        elif name=='Aft service compartment return':
            door_station=(a+b)/2
            a=146.72
        origin=[(lane,start)]
        if hand>0 and a>=165.26:
            if a==165.26:
                from bays558 import first
                first(ctx)
            continue
        if hand<0 and a>=165.26:
            origin=[(N_LANE,start)]
            lane=N_LANE
            if a==189.30:
                origin.extend([(N_LANE,O_TURN),(O_LANE,O_TURN)])
                lane=O_LANE
        w.row(a,b,l,r,count,name,origin,lane,True,door_station=door_station)
        if name=='First saloon waiters':
            from waiters155 import fit
            fit(w,a,b,l,r,count)
        if name=='Engine staff mess':
            from mess147 import fit
            fit(w,a,b,l,r)
        if name=='Aft service compartment return':
            # Finish the lining beyond the Scotland Road dogleg.
            from passage import rows
            edge=next(rows(w.q))[3][1]
            assert a<edge<b
            w.wall(edge,b,l-.041,l+.041)

    # Trace the ends of the jogged rooms as well as their thresholds.
    w=Wing(ctx,'E',1,2.39)
    for a,b in [(124.72125,123.21),(144.55,147.44)]:w.path([(8.31,a),(10.13,a),(10.13,b)])
    Wing(ctx,'E',-1,2.39).path([(8.54,148.895),(10.99,148.895),(10.99,150.21)])

def service(ctx):
    # Pantry access at the aft end of the third-class dining rooms.
    # Retain the closed centre casing and the divisional bulkhead at K.
    for hand in [-1,1]:
        w=Wing(ctx,'m',hand,2.39)
        a,b=109.74,119.86
        w.slab(a,b,3.44,5.24)
        w.side(3.44,a,b);w.end(b,3.44,5.24)
        from j508 import approach
        start=approach(w)
        w.path(start+[(4.32,119.3)])
        if hand==1:
            # The F sheet shows two independent door strokes on the
            # galley side of the passage, not a door through the saloon wall.
            front,back=110.92,114.02
            w.slab(a,115.04,5.24,13.32)
            w.side(13.32,a,115.04)
            w.wall(a-.048,a+.048,w.q.passage['saloon']['wall'],13.32)
            w.end(115.04,5.24,13.32)
            for u,v in [(front+.43,back-.43),(back+.43,115.04)]:
                w.side(5.24,u,v)
            label=w.room(a,115.04,5.24,13.32,'Third-class galley',start+[(4.32,front),(6.39,front)])
            w.opening(front,5.24,True,1,label)
            w.path(start+[(4.32,back),(6.39,back)])
            w.opening(back,5.24,True,1,label+' · aft entrance')
            leaves[-1]['secondary']=True
            w.row(115.12,b,5.24,13.32,2,'Aft food service',start,4.32)
            from galley158 import fit
            fit(w)
        else:
            w.row(a,113.21,5.24,13.32,1,'Pantry service bay',start,4.32)
            w.row(113.29,b,5.24,13.32,2,'Third-class stewards',start,4.32)

def forward(ctx):
    from c488 import C,CASE,CROSS,GATE
    # The two forward flats flank the No. 2 trunk. Do not route a passenger
    # through its vertical reservation or through the racquets enclosure.
    for k in ('f','g'):
        w=Wing(ctx,k,1,2.21)
        a,b=-.78,6.56
        if k=='g':
            from branch480 import side
            side(w)
            continue
        w.slab(a,b,3.52,4.95)
        w.area(-1.17,a+.1,3.7,4.86)
        # 464. Cross ahead of No. 2, leaving the after casing return blind.
        w.side(3.52,a,-.73)
        w.side(3.52,.115,b)
        w.slab(-.73,.115,-3.65,3.52)
        for s in (-.73,.115):w.end(s,-3.65,3.52)
        w.path([(4.23,-1.41),(4.23,-.30),(-4.43,-.30),(-4.43,5.88),
                (GATE,5.88),(GATE,CROSS),(-4.43,CROSS),(-4.43,9.55)])
        start=[(3.91,-1.41),(4.23,-1.41)]
        w.row(a,b,4.95,7.68,3,'Forward third-class cabin',start,4.23)
        w.slab(b,12.46,3.52,4.95)
        w.side(3.52,b,C)
        w.side(3.52,CASE,12.46)
        # Behind C the mail stair and both rooms have a separate route
        # from the port landing, even when the slide is shut.
        start=[(-4.43,9.55),(-4.43,CROSS),(4.23,CROSS)]
        w.row(b+.08,12.46,4.95,9.64,2,'Third-class forward berths',start,4.23)
        w.side(4.95,b,b+.08)
        w.slab(12.46,14.02,3.52,9.64)
        w.end(14.02,3.52,5.41)
        w.end(14.02,6.59,9.64)
        w.side(3.52,12.46,14.02)
        w.side(9.64,12.46,14.02)
        w.path(start+[(4.23,13.21),(6,13.21)])
        # Enclose the mail stair separately from the racquets flight.
        w.area(13.82,14.02,5.46,6.54)
        w.side(5.41,14.02,17.88);w.side(6.59,14.02,17.88)
        w.end(17.88,5.41,6.59)
        w.piece(14.02,17.88,5.41,6.59,w.head,.04)
    w=Wing(ctx,'g',1,2.21)
    # Lower landing and passage between the court lining and sorting spaces.
    from mail518 import post_office
    post_office(w)
    w.side(3.18,11.58,22.04)
    w.end(11.58,3.18,3.45);w.end(11.58,4.37,5.41)
    w.opening(11.58,3.91,False,-1,'G Deck · Baggage service',.92)
    w.end(22.04,3.18,5.41)
    w.slab(17.88,22.04,5.41,6.59)
    w.end(22.04,5.41,6.59)
    w.area(16.82,17.94,5.41,6.59)
    w.piece(14.02,17.88,5.41,6.59,-.085,.085,'deck')
    w.piece(13.97,14.04,5.41,6.59,0,w.head)
    w.side(5.41,11.58,12.27);w.side(5.41,13.13,17.88)
    w.side(6.59,14.02,17.88)
    w.side(6.59,17.88,17.96)
    from post174 import office
    office(w)
    # Port third-class landing, forward and aft approaches.
    w=Wing(ctx,'f',-1,2.21)
    for a,b,s,start in [(-.62,9.08,9.55,[(4.43,9.55)]),(15.24,22.08,14.32,[(4.43,14.32)])]:
        w.slab(-.73 if a<0 else a,b,3.65,5.05)
        if a<0:
            from slides287 import D_WALL
            w.side(3.65,.115,5.42)
            w.side(D_WALL,CASE,8.55)
            w.slab(CASE,8.55,D_WALL,3.65)
            w.end(8.55,D_WALL,3.65)
            w.side(3.65,8.55,b)
        else:
            # Study 333. Return beside the court to meet the D door.
            from slides287 import D_WALL
            w.side(3.65,a,19.80)
            w.end(19.80,D_WALL,3.65)
            w.slab(19.80,b,D_WALL,3.65)
            w.side(D_WALL,19.80,b)
        w.area(b if s>b else s,s if s>b else a,4.06,4.92)
        if s>b:
            w.end(-.73,3.65,5.05)
            w.side(5.05,-.73,a)
            w.row(a,6.52,5.05,7.59,3,'Forward third-class cabin',[(4.43,-.30)],4.43)
            w.row(6.60,b,5.05,9.56,1,'Third-class forward berths',start,4.43)
            w.side(5.05,6.52,6.60)
        else:
            # The D threshold closes this end of the alley.
            w.row(a,b,5.05,10.93,3,'Third-class forward berths',start,4.43)

def after_g(ctx):
    for hand in [-1,1]:
        w=Wing(ctx,'n',hand,2.21)
        w.area(180.86,181.98,2.48,3.18)
        w.slab(177.78,193.91,2.9,4.23)
        w.side(2.9,177.78,179.65);w.side(2.9,187.15,193.91)
        w.end(177.78,2.9,4.23);w.end(193.91,2.9,4.23)
        start=[(1.85,181.72),(1.85,181.42),(3.55,181.42)]
        w.side(4.23,177.78,178.01)
        w.branches(178.01,183.47,4.23,10.02,1,2,'Third-class cabin',start,3.55)
        w.branches(183.55,188.82,4.23,8.53,1,2,'Third-class cabin',start,3.55)
        w.row(188.90,193.91,4.23,7.37,2,'Third-class cabin',start,3.55)
        for s in (183.47,188.82):w.side(4.23,s,s+.08)

def fore_cross(ctx):
    # No. 2 hatch ends at 5.205 m. Cross abaft the coaming and forward
    # of the bunker trunk. The port and starboard runs remain separate on F.
    for hand in (-1,1):
        w=Wing(ctx,'E',hand,2.38)
        w.area(13.92,14.83,3.17,4.21)
        # Study 405. The central 15 ft starts abaft the 12 ft bunker
        # hatch. Step in at the aft corners to leave the court intact.
        a=w.q.hatchStations[2]+6*.3048
        b=a+15*.3048
        w.slab(a,b,0,3.048)
        w.slab(a,15.19,3.048,3.81)
        w.end(a-.037,0,3.81)
        w.end(b+.037,0,3.048)
        w.end(15.227,3.048,3.81)
        w.side(3.085,15.19,b+.074)
        # The 9 ft side bays end against a closed lining inside the hull.
        a,b=14.32-4.5*.3048,14.32+4.5*.3048
        w.area(13.50,15.00,7.24,8.05)
        w.slab(a,b,7.83,11.42)
        if hand>0:
            from gangway409 import DOOR,AXIS
            assert abs(a-.037-DOOR)<.00001
            w.end(DOOR,7.83,AXIS-.43)
            w.end(DOOR,AXIS+.43,11.494)
        else:w.end(a-.037,7.83,11.494)
        w.end(b+.037,7.83,11.494)
        w.side(11.457,a,b)
        # Reserve the projecting bar and dogs as well as the lining.
        span=w.q.passage['gangway'][1]/2+.05
        w.nav['obstacles'].append(['E',14.32-span,14.32+span,*w.bounds(11.26,11.42)])
        w.side(7.83,15.24,b+.074)
        w.slab(5.27 if hand<0 else -.78,9.08,3.42,4.92)
        w.side(3.42,.115 if hand<0 else -.78,5.38);w.side(3.42,7.21,9.08)
        w.slab(5.38,7.21,0,3.42)
        w.end(5.38,0,3.42);w.end(7.21,0,3.42)
        w.area(8.97,9.52,4.11,4.85)
        start=[(4.43,9.55)]
        w.path(start+[(4.43,6.29),(0,6.29)])
        if hand<0:
            from seamen171 import fit as seamen_fit
            seamen_fit(w)
        else:w.row(-.78,5.27,4.92,8.68,1,'Crew washrooms',start,4.43)
        w.row(5.35,9.08,4.92,9.94,2,'Forward lavatories',start,4.43)
        from wash163 import fit as wash_fit
        wash_fit(w)
        w.side(4.92,5.27,5.35)
        if hand>0:w.area(-1.21,-.72,3.77,4.79)
    from branch480 import side
    side(Wing(ctx,'g',-1,2.21))

def stores(ctx):
    # Keep controlled spaces off passenger routes. These walks begin
    # inside the compartments pending evidence for the access ladders.
    for hand in [-1,1]:
        w=Wing(ctx,'i',hand,2.19)
        # Cross-ship reserve at M and a port-of-centre cold stores alley.
        lane=-3.95*hand
        inner=lane+.86
        w.slab(158.71,175.76,lane,inner)
        for s in (158.71,175.76):w.end(s,lane,inner)
        groups=([(159.51,161.83,'Ice machinery'),(161.91,164.92,'Ice and ice cream'),
                 (165,167.96,'Eggs'),(168.04,171.62,'Milk and butter'),(171.70,175.76,'Fruit')]
                if hand<0 else [(159.89,164.92,'Vegetables'),(165,170.04,'Fish and poultry'),
                                (170.12,175.76,'Bacon and cheese')])
        # Study 157. The drawn door strokes are independent of bay centres.
        # Avoid assigning the rear fish, poultry or ice divisions an extra door.
        openings={'Fruit':173.32,'Bacon and cheese':173.90,
                  'Vegetables':162.92,'Milk and butter':169.98}
        for a,b,label in groups:
            r=(8.39 if a<164.92 else 11.49) if hand<0 else 2.1
            if label in openings:
                t=openings[label]
                w.slab(a,b,inner,r)
                w.side(r,a,b)
                for edge in (a,b):w.end(edge,inner,r)
                w.side(inner,a,t-.43)
                w.side(inner,t+.43,b)
                room=w.room(a,b,inner,r,label,[(lane,159.1),(lane,t),(inner+1.15,t)])
                w.opening(t,inner,True,1,room)
                # Provisional alley-side casing, outside the swinging leaf.
                for edge in (t-.47,t+.47):
                    w.piece(edge-.035,edge+.035,inner-.064,inner-.037,0,2.02,'deck')
                w.piece(t-.515,t+.515,inner-.072,inner-.037,2.02,.075,'deck')
            else:w.row(a,b,inner,r,1,label,[(lane,159.1)],lane)
            if b<175.76:w.side(inner,b,b+.08)
        w.path([(lane,159.1),(lane,175.2)])
        from stores39 import engineers,turbine
        engineers(ctx,hand)
        turbine(ctx,hand)
        # Study 143. At K the E floor is 2.286 m above this floor.
        # Keep the 40 mm lining below its 85 mm underside.
        side=Wing(ctx,'l',hand,2.15)
        a,b=120.36,136.1 if hand<0 else 137.89
        side.slab(a,b,10.51,11.71)
        from engineering37 import shop_landing
        shop_landing(side,a,b)
        side.end(a,10.51,11.71)
        step=(b-a)/5
        label='Engineering officers' if hand<0 else 'Assistant engineers'
        for j in range(5):
            u=a+step*j
            # Study 255. Return the foremost lining toward K without
            # moving the five doors, original berth stations or alley.
            side.row(120.15 if j==0 else u+.04,u+step-.04,11.71,13.44,1,
                     label,[(11.09,a+.69)],11.09,door_station=u+step/2)
            from engineers143 import fit
            fit(side,u+.04,u+step-.04)
            if j:side.side(11.71,u-.04,u+.04)
        w=Wing(ctx,'g',hand,2.2)
        # Stowage each side of the bunker hatch. Keep the mail division.
        w.slab(6.72,11.45,3.19,4.53)
        w.side(3.19,7.435 if hand<0 else 6.72,11.45)
        w.end(6.72,3.19,4.53)
        if hand<0:
            w.slab(11.45,11.66,3.19,4.53)
            w.side(3.19,11.45,11.66)
            w.row(6.72,10.39,4.53,9.02,1,'First-class baggage',[(3.91,7.41)],3.91)
            w.path([(3.91,7.41),(3.91,12.32),(3.9,12.32)])
            continue
        w.slab(11.45,11.58,3.19,4.53)
        w.side(3.19,11.45,11.58)
        w.side(4.53,11.45,11.58)
        w.path([(3.91,7.41),(3.91,13.48),(4.11,13.48),(4.11,18.65)])
        w.row(6.72,11.45,4.53,9.02,1,'First-class baggage',[(3.91,7.41)],3.91)
    w=Wing(ctx,'g',-1,2.21)
    w.slab(11.66,22.06,3.19,4.53)
    w.side(3.19,11.66,22.06)
    w.end(22.06,3.19,4.53)
    # Set the first four rooms outboard of the stacked stair, preserving
    # the cross alley at station 14.235. Leave the overhead opening clear.
    w.area(10.39,14.93,4.53,6.56)
    w.piece(10.39,14.93,4.53,6.56,-.085,.085,'deck')
    w.piece(13.36,14.93,4.53,6.56,2.21,.04)
    w.piece(10.39,13.36,4.53,5.0933,2.21,.04)
    w.piece(10.39,13.36,6.3125,6.56,2.21,.04)
    # Study 175. Keep the stacked stair and circulation axis. Match
    # the narrower gap between the opposed banks on the Titanic print.
    half_alley=.45
    w.side(4.53,10.39,14.235-half_alley)
    w.side(4.53,14.235+half_alley,16.81)
    w.side(6.56,10.39,11.66)
    w.slab(14.93,16.81,4.53,6.56)
    w.end(16.81,4.53,6.56)
    w.branches(11.66,16.81,6.56,9.92,1,2,'Third-class room by court',[(3.9,12.32)],3.9,half_alley)
    w.path([(3.9,12.32),(3.9,14.235),(5.7029,14.235)])
    w.nav['lowerPaths'].append([[-5.7029,14.235,'g'],[-5.7029,9.55,'f'],[-4.43,9.55,'f']])
    w.side(4.53,16.81,16.89)
    w.row(16.89,22.06,4.53,10.41,3,'Third-class room by court',[(3.9,12.32)],3.9)
    # Linen and crew bays flank closed uptake casings.
    for a,b,l,r,n,name in [(38.82,55.88,4.31,6,2,'Linen and mending'),
                            (56.18,73.21,4.31,7,3,'Stewards’ accommodation')]:
        w=Wing(ctx,'f',-1,2.29)
        from staff300 import strips
        w.area(a,b,l,r)
        w.piece(a,b,l,r,-.085,.085,'deck')
        for u,v,L,R in strips(a,b,-r,-l):
            w.piece(u,v,-R,-L,w.head,.04)
        w.side(l,a,b)
        if b>70:w.end(b,l,r)
        # Study 167. Draw the linen lining inside the forward turn of the hull.
        if n==2:
            w.row(a,b,r,12.82,n,name,[((l+r)/2,42.45)],(l+r)/2)
            from linen167 import fit as fit_linen
            fit_linen(w)
        else:
            from port170 import fit as fit_port
            fit_port(w)
    # Port crossing at D. The pair at F are starboard.
    for hand in [-1,1]:
        w=Wing(ctx,'f',hand,2.19)
        from casing492 import D,E,ROW,LANE,station
        a,b=D,E
        w.slab(a,b,ROW,5.75)
        # Cross ahead of the fans, aft of the single port opening in D.
        w.slab(a,station(2),0,ROW)
        from slides287 import D_WALL,D_CENTRE,port_d
        w.end(a,0,3.73 if hand>0 else D_WALL)
        if hand>0:w.path([(-4.43,23.1),(-4.43,23.57),(4.43,23.57),(4.43,23.1)])
        from permanent496 import build as permanent_rooms
        permanent_rooms(w)
        if hand>0:
            w.end(a,3.73,5.75)
            continue
        port_d(w,a)
        # Study 329. The printed F-to-E column is blank here. Keep
        # independent walks from the forward cabins and the linen stair.
        w.end(b,3.73,6)
        # Study 327. Close the old port marker and replace its assembly
        # here, preserving the published order. Both stair routes remain.
        w.end(56.0092,4.31,7)
        from slides287 import outer_bath
        outer_bath(w.q,w.batches,w.deck)
        for a,b,l,r in [(22.08,22.1764,D_WALL,5.05),(38.6356,38.82,4.31,6),
                        (55.88,56.0092,4.31,6),(56.0092,56.18,4.31,7)]:
            w.slab(a,b,l,r);w.side(l,a,b);w.side(r,a,b)
        w.path([(4.43,14.32),(4.43,20.40),(D_CENTRE,21.32),(D_CENTRE,22.87),(4.43,23.1),(LANE,23.1),(LANE,38.19)])
        w.path([(4.61,39.05),(4.61,42.45),
                (5.155,42.45),(5.155,55.2)])
        w.path([(5.655,56.94),(5.655,69.7),(6.54,69.7),(6.54,72.65)])

def stern_e(ctx):
    for hand in (-1,1):
        w=Wing(ctx,'N',hand,2.42)
        w.area(209,209.44,2.55,3.49)
        w.slab(209.32,212.66,2.32,3.72)
        w.end(212.66,2.32,3.72);w.side(3.72,209.32,212.66)
        # Study 169. Comparative E plate, centreline strip about 70 px.
        # Retain the explored side bays. No entry into the central volume.
        w.slab(209.32,212.66,.72,2.32)
        w.side(.72,209.32,212.66)
        if hand>0:
            w.piece(209.32,212.66,-.72,.72,-.085,.085,'deck')
            w.piece(209.32,212.66,-.72,.72,2.42,.04)
            w.end(212.66,-.72,.72)
            # Forward end shares the existing 80 mm landing wall.
            w.nav["obstacles"].append(["N",209.28,209.36,-2.43,2.43])
            for s in (210.44,211.98):w.end(s,-.683,.683)
        w.end(212.66,.72,2.32)
        # The printed divisions near columns 828 and 754 indicate
        # seams. Their construction and the use behind them are unknown.
        for s in (210.44,211.98):
            w.piece(s-.027,s+.027,.757,.778,.112,2.308,'deck')
        w.side(2.32,209.32,210.54);w.side(2.32,211.4,212.66)
        name=w.room(209.32,212.66,.72,2.32,'After compartment',[(3.08,207.7),(3.08,210.97),(1.32,210.97)])
        w.opening(210.97,2.32,True,-1,name)
        w.area(204.63,205.57,3.36,3.98)
        # Study 173. Keep the existing return walks and jamb stations,
        # but end the aft pair before the narrowing run of the hull.
        stop=208.27
        w.slab(203.82,stop,3.72,4.82)
        w.end(stop,3.72,4.82)
        start=[(3.08,207.7),(3.08,205.1),(4.27,205.1)]
        w.row(203.82,206.32,4.82,5.71,1,'Linen locker',start,4.27)
        w.slab(206.32,stop,4.82,5.71)
        w.side(5.71,206.32,stop)
        w.end(stop,4.82,5.71)
        s=207.57
        w.side(4.82,206.32,s-.43)
        w.side(4.82,s+.43,stop)
        name=w.room(206.32,stop,4.82,5.71,'Linen locker',start+[(4.27,s),(5.265,s)])
        w.opening(s,4.82,True,1,name)
        if hand<0:
            w.end(203.82,3.72,4.82)
            continue
        # Split the old chord at the sheer control so its seam with
        # the new return is flush at the after end of the hatch.
        w.slab(194.29,199,3.72,4.82)
        w.slab(199,203.82,3.72,4.82)
        # E port already reaches 2.90 m. Meet the opposite coaming
        # with a local starboard return. End panelling is in hatch602.
        u,v=w.q.cargo37[5][6:8]
        w.side(3.72,194.29,u)
        w.side(3.72,v,202.38)
        w.slab(u,v,2.90,3.72)
        w.nav['obstacles'].append(['N',u,v,2.859,2.941])
        for s in (u,v):
            w.nav['obstacles'].append(['N',s-.037,s+.037,2.90,3.72])
        w.end(194.29,3.72,4.82)
        w.row(194.29,198.94,4.82,8.37,2,'After third-class room',[(3.08,205.1),(4.27,205.1)],4.27)
        w.row(199.02,203.74,4.82,7.07,2,'After third-class room',[(3.08,205.1),(4.27,205.1)],4.27)
        for u in (198.94,203.74):w.side(4.82,u,u+.08)

def watches(ctx):
    # Fore crew inspection. Keep a 4.5 m wide clearance for No. 1, wider
    # than its 14 ft mouth. See crew37 for the paired spiral wells.
    import watch448
    watch448.install(ctx)
    import watch452
    watch452.install(ctx)
    import watch456
    watch456.install(ctx)
