"""Measured in metres aft and outboard. Reversible fits, not surveyed room positions."""
from doors29 import leaves
from fittings import Parts
from joinery import door
from skin import zone
from passage import height

class Wing:
    """One side of a passage. Paths start on a previously tested landing."""
    def __init__(self,ctx,level,hand,head):
        self.q,self.nav,self.box,self.batches,self.deck,self.navface=ctx
        self.k,self.hand,self.head=level,hand,head
        self.d={'h':'F','i':'G','l':'F','n':'G','f':'F','g':'G','m':'F','E':'E'}[level]
    def x(self,u):return self.hand*u
    def bounds(self,l,r):return sorted((self.x(l),self.x(r)))
    def z(self,s):return height(self.q,s) if self.k=='E' else self.q.levels[self.k]
    def piece(self,a,b,l,r,z,h,mat='chalk'):
        if b-a<.00001 or r-l<.00001:return
        # E's port and starboard passage grades follow the same frame breaks.
        cuts=[a]+([s for s,_ in self.q.passage['profile'] if a<s<b] if self.k=='E' else [])+[b]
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
    def opening(self,s,u,along,sign,label,w=.86):
        x=self.x(u)
        z=self.deck(x,s,self.k)+self.z(s)-self.q.levels[self.k]
        part=Parts(self.batches,'LowerLeaf',zone(s),(x,s,z),(0,1) if along else (self.hand,0))
        door(part,w-.035,1.96)
        leaves[-1].update(kind='public',level=self.k,label=label,turn=self.hand*sign*(1 if along else -1))
        a,b=(w/2,.045) if along else (.045,w/2)
        self.piece(s-a,s+a,u-b,u+b,2.013,self.head-2.013)
    def room(self,a,b,l,r,name,path):
        name=self.d+' Deck · '+name
        self.nav['lowerRooms'].append([self.k,a,b,*self.bounds(l,r),name])
        self.path(path)
        return name
    def path(self,path):
        self.nav['lowerPaths'].append([[self.x(x),s,self.k] for x,s in path])
    def row(self,a,b,l,r,count,name,start,lane,existing=False):
        """Direct openings along a common passage wall."""
        self.slab(a,b,l,r)
        self.side(r,a,b)
        self.end(a,l,r)
        for i in range(count):
            u=a+(b-a)*i/count
            v=a+(b-a)*(i+1)/count
            s=(u+v)/2
            self.end(v,l,r)
            label=self.room(u,v,l,r,name,start+[(lane,s),(min(l+1.15,(l+r)/2),s)])
            if not existing:
                self.side(l,u,s-.43);self.side(l,s+.43,v)
            self.opening(s,l,True,1,label)
    def branches(self,a,b,l,r,n,depth,name,start,lane):
        """Paired compartments off each short transverse return."""
        self.slab(a,b,l,r)
        self.side(r,a,b)
        self.end(a,l,r)
        for i in range(n):
            u=a+(b-a)*i/n
            v=a+(b-a)*(i+1)/n
            s=(u+v)/2
            self.end(v,l,r)
            self.side(l,u,s-.56);self.side(l,s+.56,v)
            for sign in [-1,1]:
                t=s+sign*.56
                A,B=sorted((t,u if sign<0 else v))
                for j in range(depth):
                    L=l+(r-l)*j/depth
                    R=l+(r-l)*(j+1)/depth
                    x=(L+R)/2
                    if j:self.side(L,A,B)
                    self.end(t,L,x-.43);self.end(t,x+.43,R)
                    label=self.room(A,B,L,R,name,start+[(lane,s),(x,s),(x,(A+B)/2)])
                    self.opening(t,x,False,sign,label)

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
            w.slab(a,b,2.49,3.73)
            w.side(2.49,a,b)
            w.end(a,2.49,3.73)
            start=[(3.08,207.7),(3.08,203)]
            w.path(start+[(3.08,a+.46)])
            w.row(a,198.32,3.73,limit+.93,2,'After third-class room',start,3.08)
            w.row(198.40,b,3.73,limit,2,'After third-class room',start,3.08)
            w.side(3.73,198.32,198.40)
        w=Wing(ctx,'l',hand,2.32)
        # Casing-side alley steps out beyond M, with a transverse connection
        # to the library stair. Retain an independent approach aft of N.
        for station in [163.32,181.42]:
            w.area(station-.55,station+.55,2.48,3.14)
        w.slab(158.43,177.56,2.9,4.33)
        w.slab(177.70,193.94,2.9,4.33)
        for u,v in [(165.9,177.56),(177.7,179.65),(187.15,193.94)]:w.side(2.9,u,v)
        for s in [177.56,177.70,193.94]:w.end(s,2.9,4.33)
        fore=[(1.85,162.6),(1.85,163.32)]
        aft=[(1.85,181.72),(1.85,181.42)]
        w.branches(160.04,177.56,4.33,11.82,3,2,'Second-class room',fore+[(3.58,163.32)],3.58)
        w.branches(177.7,187.98,4.33,9.73,2,2,'Second-class room',aft+[(3.58,181.42)],3.58)
        w.side(4.33,187.98,188.06)
        w.row(188.06,193.94,4.33,8.32,2,'Sanitary compartment',aft+[(3.58,181.42)],3.58)
        w.slab(158.43,160.04,4.33,7.5)
        w.end(158.43,2.9,6.08);w.end(160.04,4.33,7.5);w.side(7.5,158.43,160.04)
        w.slab(141.24,158.43,6.08,7.5)
        w.side(6.08,141.24,158.43);w.end(141.24,6.08,7.5)
        w.branches(141.24,158.43,7.5,13.36,3,2,'Second-class room',
                   fore+[(3.58,163.32),(3.58,159.21),(6.78,159.21)],6.78)
    working(ctx)
    service(ctx)
    forward(ctx)
    after_g(ctx)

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
        (122.61,128.96,13.5,2,'Storekeepers'),(129.04,140,13.5,1,'Engine staff mess'),
        (140.08,146.71,13.5,1,'Engineers’ mess'),(146.88,151,13.5,1,'Engineers’ mess return'),
        (151.08,157,13.5,2,'Medical service'),(157.08,161.82,13.3,1,'Potato store'),
        (165.26,177.5,12.18,4,'Third-class after cabin'),(177.74,189.21,10.6,4,'Third-class after cabin'),
        (189.3,198.87,8.62,3,'Third-class after cabin')]:
        l=7.0754 if a<122.5 or 146.8<a<165 else 9.8354 if a<146.8 else 6.7
        # The outer lining remains outboard across the entire turn.
        if a==146.88:
            yield -1,a,149.29,9.8354,r,1,name
            continue
        yield -1,a,b,l,r,n,name
    for a,b,r,n,name in [
        (21.62,24.92,11.8,1,'Third-class permanent room'),
        (25,47.92,12.35,8,'Alternate first or second class'),
        (48,55.82,13.22,1,'First class'),(56,78.92,13.35,3,'First class'),
        (79,118.92,13.5,10,'Second class'),(119,122.38,13.5,1,'Second class'),
        (122.63,140.94,13.5,4,'Second class'),(141.05,146.72,13.5,1,'Second class'),
        (148.26,161.82,13.32,3,'Second class'),
        (165.26,177.5,12.18,4,'Third-class after cabin'),(177.74,182.56,11.4,2,'Third-class after cabin')]:
        yield 1,a,b,(8.98 if 122.5<a<146.8 else 7.52),r,n,name

def e_openings(x,start,end):
    for hand,a,b,l,r,count,name in e_banks():
        if abs(x-hand*l)>.0001:continue
        for i in range(count):
            s=a+(i+.5)*(b-a)/count
            if start<s-.43 and s+.43<end:yield s-.43,s+.43

def working(ctx):
    for hand,a,b,l,r,count,name in e_banks():
        w=Wing(ctx,'E',hand,2.39)
        if hand<0:
            lane=5.78 if l<8 else 8.54
            start=14.32 if a<122.5 else 123.8 if a<146.8 else 148.1 if a<165 else 181.42
        else:
            lane=6.85 if l<8 else 8.31
            start=57.1 if a<122.5 else 123.17 if a<146.8 else 147.47 if a<162 else 181.42
        w.row(a,b,l,r,count,name,[(lane,start)],lane,True)

def service(ctx):
    # Pantry access at the aft end of the third-class dining rooms.
    # Retain the closed centre casing and the divisional bulkhead at K.
    for hand in [-1,1]:
        w=Wing(ctx,'m',hand,2.39)
        a,b=109.74,119.86
        w.slab(a,b,3.44,5.24)
        w.side(3.44,a,b);w.end(b,3.44,5.24)
        start=[(6.91,109.12),(4.32,109.12)]
        w.path(start+[(4.32,119.3)])
        if hand==1:
            w.row(a,115.04,5.24,13.32,1,'Third-class galley',start,4.32)
            w.row(115.12,b,5.24,13.32,2,'Bakery and preparation',start,4.32)
        else:
            w.row(a,113.21,5.24,13.32,1,'Third-class pantry',start,4.32)
            w.row(113.29,b,5.24,13.32,2,'Third-class stewards',start,4.32)

def forward(ctx):
    # The two forward flats flank the No. 2 trunk. Do not route a passenger
    # through its vertical reservation or through the racquets enclosure.
    for k in ('f','g'):
        w=Wing(ctx,k,1,2.21)
        a,b=-.78,6.56
        w.slab(a,b,3.52,4.95)
        w.area(-1.17,a+.1,3.7,4.86)
        w.side(3.52,a,b)
        start=[(3.91,-1.41),(4.23,-1.41)]
        w.row(a,b,4.95,7.68,3,'Forward third-class cabin',start,4.23)
        if k=='g':
            w.end(b,3.52,4.95)
            continue
        w.slab(b,12.46,3.52,4.95)
        w.side(3.52,b,12.46)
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
    w.slab(11.58,22.04,3.18,5.41)
    w.side(3.18,11.58,22.04)
    w.end(11.58,3.18,5.41);w.end(22.04,3.18,5.41)
    w.slab(17.88,22.04,5.41,6.59)
    w.end(22.04,5.41,6.59)
    w.area(16.82,17.94,5.41,6.59)
    w.piece(14.02,17.88,5.41,6.59,-.085,.085,'deck')
    w.piece(13.97,14.04,5.41,6.59,0,w.head)
    w.side(5.41,11.58,12.27);w.side(5.41,13.13,17.88)
    w.side(6.59,14.02,17.88)
    w.side(6.59,17.88,17.96)
    w.row(17.96,22.04,6.59,10.16,1,'Sea post office',[(6,18.65)],6)
    w.path([(6,18.65),(4.11,18.65),(4.11,12.23)])
    w.slab(11.58,14.02,5.41,9.64)
    w.end(11.58,5.41,9.64);w.end(14.02,5.41,9.64)
    w.side(9.64,11.58,14.02)
    label=w.room(11.58,14.02,5.41,9.64,'Mail sorting room',[(4.11,18.65),(4.11,12.7),(7.1,12.7)])
    w.opening(12.7,5.41,True,1,label)
    # Port third-class landing, forward and aft approaches.
    w=Wing(ctx,'f',-1,2.21)
    for a,b,s,start in [(-.62,9.08,9.55,[(4.43,9.55)]),(15.24,22.08,14.32,[(4.43,14.32)])]:
        w.slab(a,b,3.65,5.05)
        w.side(3.65,a,b)
        w.area(b if s>b else s,s if s>b else a,4.06,4.92)
        if s>b:
            w.end(a,3.65,5.05)
            w.row(a,6.52,5.05,7.59,3,'Forward third-class cabin',start,4.43)
            w.row(6.60,b,5.05,9.56,1,'Third-class forward berths',start,4.43)
            w.side(5.05,6.52,6.60)
        else:
            w.end(b,3.65,5.05)
            w.row(a,b,5.05,10.93,3,'Third-class forward berths',start,4.43)

def after_g(ctx):
    for hand in [-1,1]:
        w=Wing(ctx,'n',hand,2.21)
        w.area(180.86,181.98,2.48,3.18)
        w.slab(177.78,193.91,2.9,4.23)
        w.side(2.9,177.78,179.65);w.side(2.9,187.15,193.91)
        w.end(177.78,2.9,4.23);w.end(193.91,2.9,4.23)
        start=[(1.85,181.72),(1.85,181.42),(3.55,181.42)]
        w.branches(177.78,183.47,4.23,10.02,1,2,'Third-class cabin',start,3.55)
        w.branches(183.55,188.82,4.23,8.53,1,2,'Third-class cabin',start,3.55)
        w.row(188.90,193.91,4.23,7.37,2,'Third-class cabin',start,3.55)
        for s in (183.47,188.82):w.side(4.23,s,s+.08)
