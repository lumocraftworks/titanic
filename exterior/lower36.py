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
