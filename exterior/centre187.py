"""Graded joinery around the crossing, heater trials in C-113 and C-120."""
from fittings import Parts
from skin import zone


def fit(nav,batches,deck,heater):
    nav['heaters187']=[]
    for hand,name in ((1,'C-113'),(-1,'C-120'),(1,'C-111'),(-1,'C-118')):
        forward=name in ('C-111','C-118')
        _,a,b,l,r,_=next(row for row in nav['accommodation'] if row[0]==name)
        entries={s:(x,w) for k,s,x,w,_,axis in nav['roomDoors']
                 if k=='C' and axis=='s' and s in (a,b) and l<x<r}
        assert len(entries)==(1 if forward else 2)
        pieces={row[1]:row[2:] for row in nav['fit28'] if row[0]==name}
        beds=sorted((t[2:] for t in nav['fit28'] if t[:2] in ([name,'Bed'],(name,'Bed'))),key=lambda t:abs(t[0]))
        (_,bs,_,length,d,axis),(_,outer,_,span,other,_)=beds
        assert other==-hand and d==hand and not axis
        region=f'room-{zone(bs)}-{int(bs//16)}'
        if not forward:
            _,cs,_,width,*_=pieces['Press' if hand>0 else 'Basin']
            # Allow separate fore and aft margins. The after furniture differs.
            station=94.575
            assert station-.15>=bs+length/2+.144 and station+.15<=cs-width/2-.144
            heater(nav,batches,deck,name,region,hand*.175,station,hand,'187')

        def run(u,v,dx,ds,length,inside,fielded=False):
            z0=deck(u,v,'C')
            t=Parts(batches,'Return187',region,(u,v,z0),(dx,ds))
            def rail(start,end,h,D,H,mitres=True):
                def row(at,sign):
                    def point(d,z):
                        m=at+sign*d if mitres else at
                        return m,d,z+deck(u+m*dx+d*ds,v+m*ds-d*dx,'C')-z0
                    return [point(-.001,h),point(D,h),point(D,h+H),point(-.001,h+H)]
                t.sweep('chalk',[row(start,1),row(end,-1)],True)
            for h,D,H in ((2.374,.018,.042),(2.416,.033,.031),
                          (2.447,.049,.025),(2.472,.065,.067)):
                rail(0,length,h,D,H)
            for lo,hi in inside:
                for h,D,H in ((-.002,.016,.142),(.14,.023,.016)):
                    rail(lo,hi,h,D,H)
            if fielded:
                # Study 191. Leave the lamp and rack on a single field.
                # The local run direction points toward the selected pillow.
                assert ds==(d if forward else other)
                start=((bs if forward else outer)-v)*ds-span/2
                rest=(span-.88)/2
                for pitch in (rest,rest,.88):
                    lo,hi=start+.048,start+pitch-.048
                    start+=pitch
                    for z in (.992,2.297):
                        rail(lo,hi,z,.012,.018,False)
                    for p in (lo,hi-.018):
                        rail(p,p+.018,1.01,.012,1.287,False)

        L,R,A,B=l+.05,r-.05,a+.05,b-.05
        for u,direction in ((L,1),(R,-1)):
            run(u,A if direction==1 else B,0,direction,B-A,[(0,B-A)],(abs(u)>1)!=forward)
        for v,direction in ((a,-1),(b,1)):
            if v not in entries:
                run(R,A,-1,0,R-L,[(0,R-L)])
                continue
            x,w=entries[v]
            u=L if direction==1 else R
            p=(x-u)*direction
            jamb=w/2+.078
            run(u,v-direction*.05,direction,0,R-L,[(0,p-jamb),(p+jamb,R-L)])
