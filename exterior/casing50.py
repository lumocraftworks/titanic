"""E Deck access beside K and L. See docs/sprint50.md for plate registration."""
from fittings import Parts
from skin import zone

# Name, side, fore, aft, inner limit, outer lining, station, existing marker.
BAYS=[
 ('Service pantry',1,117.5,119.88,2.52,6.18,118.72,1160),
 ('Engine inspection landing',-1,138.58,140.84,3.1,7.2446,139.55,1106),
 ('Cooks’ quarters',-1,141.24,144.19,3.32,7.2446,142.58,1151),
 ('Crew wash and sanitary room',-1,144.19,146.76,3.32,7.2446,145.45,0),
 ('Third-class cabin forward of turbine store',1,141.24,144.19,3.32,7.64,142.52,1152),
 ('Third-class cabin beside turbine store',1,144.19,146.76,3.32,7.64,145.47,0),
 ('Service store beside turbine casing',-1,146.84,149.35,-1.56,4.4846,147.98,1213)]
WIDTH=.92

def fit(ctx):
    from lower36 import Wing
    q,nav,box,batches,deck,face=ctx
    nav['casing50']=BAYS
    for name,hand,a,b,l,r,s,ref in BAYS:
        w=Wing(ctx,'E',hand,2.4)
        landing=ref==1106
        w.slab(a,b,l,r)
        if not landing:w.side(l,a,b)
        if a!=144.19:w.end(a,l,r)
        w.end(b,l,r)
        lane=(6.85 if hand>0 else 5.78) if r<7 else (8.31 if hand>0 else 8.54)
        start=117 if r<7 and hand>0 else 148.1 if r<7 else 139.52 if hand<0 else 140.08
        path=[(lane,start),(lane,s),(r-1.25,s),(l+.99,s)]
        if ref==1213:path.append((l+.99,148.65))
        label=w.room(a,b,l,r,name,path)
        w.opening(s,r,True,-1,label,WIDTH)
        def fixture(key,x,t,width,length):
            w.nav['obstacles'].append(['E',t-length/2,t+length/2,*w.bounds(x-width/2,x+width/2)])
            z=deck(w.x(x),t,'E')+w.z(t)-q.levels['E']
            return Parts(batches,key,zone(t),(w.x(x),t,z))
        if landing:
            bar=fixture('InspectionRail',l+.04,(a+b)/2,.105,b-a)
            for t in [-1.04,0,1.04]:
                bar.rod('iron',(0,t,0),(0,t,1.08),.034,True)
                bar.rod('iron',(0,t,0),(0,t,.09),.078,True)
            for z in [.52,1.06]:bar.rod('buff',(0,-1.11,z),(0,1.11,z),.029,True)
            bar.box('iron',0,0,0,.064,b-a,.11,True)
            # Enclose the other three sides of the casing cut above the shaft.
            w.piece(a,b,-3.15,-3.1,-.59,2.99)
            for t in (a,b):w.piece(t-.03,t+.03,-3.1,3.1,-.59,2.99)
            w.piece(a,b,-3.1,3.1,2.4,.04)
        elif 'cabin' in name or ref==1151:
            for t in [a+.46,b-.46]:
                d=fixture('CasingBunks',l+1.16,t,2.05,.79)
                for i in [-1,1]:
                    for j in [-1,1]:
                        d.rod('iron',(i*.97,j*.36,0),(i*.97,j*.36,2.04),.026,True)
                for z in [.43,1.35]:
                    d.box('iron',0,0,z,2,.77,.07,True)
                    d.box('chalk',0,0,z+.07,1.91,.69,.137,True)
                    d.box('chalk',-.67*hand,0,z+.208,.43,.56,.092,True)
                    d.rod('iron',(-.97,.36,z+.29),(.97,.36,z+.29),.023,True)
        elif 'wash' in name:
            for t in [a+.51,b-.51]:
                d=fixture('WashStand',l+.48,t,.71,.8)
                d.box('deck',0,0,0,.62,.77,.8,True)
                d.rod('chalk',(0,0,.8),(0,0,.91),.32,True,20)
                d.pipe('buff',[(.26,0,.82),(.26,0,1.17),(0,0,1.17),(0,0,1.09)],.023,True)
        else:
            d=fixture('ServiceShelving',(l+r)/2,a+.32,r-l-.26,.45)
            for j in [-1,0,1]:d.box('deck',j*((r-l)/2-.18),0,0,.06,.45,2.09,True)
            for h in [.12,.68,1.24,1.8]:
                d.box('deck',0,0,h,r-l-.26,.44,.045,True)
                d.box('iron',0,-.212,h,.04+r-l-.3,.03,.09,True)
