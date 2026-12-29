"""E Deck access beside K and L. See docs/sprint50.md for plate registration."""
from fittings import Parts
from skin import zone
import fittings180,turbine565

# Name, side, fore, aft, inner limit, outer lining, station, existing marker.
BAYS=[
 ('Service pantry',1,117.5,119.88,2.52,6.18,118.72,1160),
 ('Engine inspection landing',-1,138.58,140.84,3.1,7.2446,139.55,1106),
 ('Cooks’ quarters',-1,141.24,144.19,3.32,7.2446,142.58,1151),
 ('Crew wash and sanitary room',-1,144.19,146.76,3.32,7.2446,145.45,0),
 # Study 184. The pair of printed 4s has its own division and two
 # forward-hinged doors towards the aft ends. Keep the working alley bend.
 ('Third-class cabin forward of turbine store',1,141.24,143.76,3.32,7.64,143.16,1152),
 ('Third-class cabin beside turbine store',1,143.76,146.76,3.32,7.64,145.80,0),
 ('Service store beside turbine casing',-1,146.84,149.35,-1.56,4.4846,147.98,1213)]
WIDTH=.92

def fit(ctx):
    from lower36 import Wing
    class CasingWing(Wing):
        def piece(self,a,b,l,r,z,h,mat='chalk'):
            # The broad store crosses the crown. Keep slab, end walls and
            # overhead on the same short chords without altering the alley.
            if r-l>1.25 and mat in ('chalk','deck'):
                m=(l+r)/2
                self.piece(a,b,l,m,z,h,mat)
                self.piece(a,b,m,r,z,h,mat)
                return
            super().piece(a,b,l,r,z,h,mat)
    q,nav,box,batches,deck,face=ctx
    nav['casing50']=BAYS
    for name,hand,a,b,l,r,s,ref in BAYS:
        w=CasingWing(ctx,'E',hand,2.4) if ref==1213 else Wing(ctx,'E',hand,2.4)
        landing=ref==1106
        w.slab(a,b,l,r)
        if not landing:w.side(l,a,b)
        # Only the forward room builds each shared partition.
        if not any(t[1]==hand and t[3:6]==(a,l,r) for t in BAYS):
            if ref==1213:turbine565.entrance(w)
            else:w.end(a,l,r)
        w.end(b,l,r)
        lane=(6.85 if hand>0 else 5.78) if r<7 else (8.31 if hand>0 else 8.54)
        start=117 if r<7 and hand>0 else 148.1 if r<7 else 139.52 if hand<0 else 140.08
        path=[(lane,start),(lane,s),(r-1.25,s),(l+.99,s)]
        if 'cabin' in name:
            # Turn clear of the aft berth before heading inboard.
            path[-1:]=[(r-1.25,(a+b)/2),(l+.99,(a+b)/2)]
        if ref==1213:path.append((l+.99,148.65))
        label=w.room(a,b,l,r,name,path)
        w.opening(s,r,True,-1,label,WIDTH)
        def fixture(key,x,t,width,length):
            kind={'Cooks180':'tiered berth','CasingBasin180':'basin','Pantry180':'pantry rack','Shelf180':'rack'}[key]
            nav.setdefault('casing180',[]).append(['E',w.x(x),t,width,length,kind])
            w.nav['obstacles'].append(['E',t-length/2,t+length/2,*w.bounds(x-width/2,x+width/2)])
            z=deck(w.x(x),t,'E')+w.z(t)-q.levels['E']
            return Parts(batches,key,zone(t),(w.x(x),t,z))
        if landing:
            # Inferred transverse landing. Keep each shoulder guarded.
            foot,head=-.99,-2.05
            nav['escape51']=[foot,head,s]
            nav['plantWalks'].append([[.45,138.83,'ER'],[foot,138.83,'ER'],[foot,s,'ER']])
            nav['lowerPaths'].append([[-4.09,s,'E'],[head,s,'E']])
            w.area(s-.32,s+.32,1.78,l+.01)
            w.piece(s-.55,s+.55,1.5,l,-.085,.085,'port')
            Z=deck(head,s,'E')+w.z(s)-q.levels['E']
            H=Z-q.levels['ER']
            d=Parts(batches,'Escape51',zone(s),(0,s,Z))
            for j in (-1,1):
                start=j*.55
                end=(s-a-.03 if j>0 else s-b+.03)
                nav['obstacles'].append(['E',*sorted([s-start,s-end]),-3.18,-3.10])
                for x,y in [(-3.14,end),(-3.14,start),(-1.51,start)]:
                    d.rod('iron',(x,y,0),(x,y,1.09),.032,True)
                for h in [.07,.54,1.055]:
                    d.pipe('iron' if h<.1 else 'buff',[(-3.14,end,h),(-3.14,start,h),(-1.51,start,h)],.031,True)
                d.box('iron',-.57,j*.34,-H,.063,.061,H+1.06)
                d.rod('iron',(-.57,j*.34,1.04),(-1.51,start,1.04),.032,True)
                for i in range(1,5):
                    d.box('port',-.57,j*.34,-i*H/5,.09,.079,.15,True)
            for i in range(1,37):
                h=H*(i/36-1)
                d.rod('iron',(-.57,-.34,h),(-.57,.34,h),.026,True)
            fittings180.guards(d)
            nav['obstacles'].append(['ER',s-.38,s+.38,-.62,-.52])
            # Enclose the other three sides of the casing cut above the shaft.
            w.piece(a,b,-3.15,-3.1,-.59,2.99)
            for t in (a,b):w.piece(t-.03,t+.03,-3.1,3.1,-.59,2.99)
            w.piece(a,b,-3.1,3.1,2.4,.04)
        elif 'cabin' in name:
            from berths63 import fit as fit_cabin
            fit_cabin(w,a,b,l,r,name,reverse=True)
            fittings180.passenger(w,a,b,l)
        elif ref==1151:
            for t,dx in [(a+.46,-1),(b-.46,1)]:
                fittings180.cooks(w,fixture('Cooks180',l+1.16,t,2.05,.79),dx)
        elif 'wash' in name:
            for t in [a+.51,b-.51]:
                fittings180.basin(fixture('CasingBasin180',l+.48,t,.71,.8))
        elif ref==1213:
            turbine565.landing(w)
            # Refit the conjectural open shelving clear of the casing swing.
            d=fixture('Shelf180',-.135,a+.32,2.59,.45)
            fittings180.rack(w,d,2.59,False)
        else:
            d=fixture('Pantry180',(l+r)/2,a+.32,r-l-.26,.45)
            fittings180.rack(w,d,r-l-.26,ref==1160)
