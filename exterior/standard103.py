"""C-41 lining and selected pillow fittings, studies 103, 117 and 121."""
from fittings import Parts
from skin import zone
from math import cos, sin, tau


def build(q,nav,batches,deck):
    _,a,b,l,r,_=next(row for row in nav['accommodation'] if row[0]=='C-41')
    _,s,x,w,_,axis=next(row for row in nav['roomDoors'] if row[4]=='C-41')
    assert axis=='s' and s==a
    _,_,bx,bs,bw,length,hand,axis=next(row for row in nav['fit28'] if row[:2] in (['C-41','Bed'],('C-41','Bed')))
    assert hand==1 and not axis and bx-bw/2>l+.075
    section=zone(a)

    # Local Y always points into the room. Exclude the door and its casing.
    def lining(x,s,axis,span):
        t=Parts(batches,'Lining103',section,(x,s,deck(x,s,'C')),axis)
        def rail(z,depth,h):
            t.box('chalk',span/2,depth/2-.001,z,span,depth,h,True)
        for step in [(.018,.017,.122),(.14,.024,.016),(.865,.019,.038),
                     (.903,.026,.014),(2.374,.019,.042),(2.416,.034,.031),
                     (2.447,.05,.025),(2.472,.066,.028)]:
            rail(*step)
        count=max(1,round(span/.64))
        pitch=span/count
        for i in range(count):
            mid=(i+.5)*pitch
            for lo,hi in [(.225,.795),(.992,2.297)]:
                for z in (lo,hi):
                    t.box('chalk',mid,.005,z,pitch-.102,.014,.018,True)
                for j in (-1,1):
                    t.box('chalk',mid+j*(pitch/2-.06),.005,lo+.018,.018,.014,hi-lo-.018,True)
        return t

    L,R,A,B=l+.05,r-.05,a+.05,b-.05
    lining(R,B,(0,-1),B-A)
    lining(L,B,(1,0),R-L)
    lining(x-w/2-.072,A,(-1,0),x-w/2-.072-L)
    lining(L,A,(0,1),B-A)
    bedside(nav,batches,deck,'C-41',section,'103')
    from heater183 import fit
    fit(nav,batches,deck)
    for name in ('C-1','C-2','C-3','C-4','C-5','C-6'):
        # The optional unit above No. 1 occupies the outboard partition.
        _,_,_,station,*_=next(t for t in nav['fit28'] if t[0]==name and t[1]=='Bed')
        bedside(nav,batches,deck,name,f'room-{zone(station)}-{int(station//16)}','199')
    for name in ('C-9','C-10'):
        station=next(t[3] for t in nav['fit28'] if t[0]==name and t[1]=='Bed')
        bedside(nav,batches,deck,name,f'room-{zone(station)}-{int(station//16)}','207')
    for name in ('C-7','C-8'):
        station=next(t[3] for t in nav['fit28'] if t[0]==name and t[1]=='Bed')
        bedside(nav,batches,deck,name,f'room-{zone(station)}-{int(station//16)}','203')
    for name in ('C-111','C-118'):
        station=next(t[3] for t in nav['fit28'] if t[:2] in ([name,'Bed'],(name,'Bed')))
        bedside(nav,batches,deck,name,f'room-{zone(station)}-{int(station//16)}','195')
    # Inner berths use the side partition.
    for name in ('C-40','C-44','C-113','C-120','C-142','C-42','C-46'):
        _,_,_,station,*_=next(row for row in nav['fit28'] if row[0]==name and row[1]=='Bed')
        across=name in ('C-42','C-46')
        region=f'room-{zone(station)}-{int(station//16)}'
        bedside(nav,batches,deck,name,region,'121' if across else '117',across)
        if name in ('C-113','C-120'):
            bedside(nav,batches,deck,name,region,'191',outer=True)


def bedside(nav,batches,deck,name,section,study,across=False,outer=False):
    _,a,b,l,r,_=next(row for row in nav['accommodation'] if row[0]==name)
    beds=[row for row in nav['fit28'] if row[0]==name and row[1]=='Bed']
    if study=='207':
        bed,opposite=beds
        assert abs(bed[2])<abs(opposite[2]) and name in nav['upper29']
    elif study=='203':
        folded,bed=beds
        assert abs(folded[2])<abs(bed[2]) and name in nav['upper29']
    elif study=='199':
        folded,bed=beds
        assert abs(folded[2])>abs(bed[2]) and name in nav['pullman']
    elif name in ('C-111','C-118','C-113','C-120'):
        bed,=[row for row in beds if (abs(row[2])>1)==outer]
    else:
        bed,=beds
    _,_,x,s,w,length,d,axis=bed
    assert not axis and (study in ('203','207') or name not in nav['upper29'])
    if name in ('C-111','C-118'):
        # Keep reading fittings on the lower opposite the folded upper.
        assert name in nav['pullman'] and abs(beds[0][2])>2 and abs(x)<1
    elif study!='199':
        assert name not in nav['pullman']
    wall=l if d==1 else r
    assert .075<d*(x-wall)-w/2<.125
    # Both bed and fittings use local +X towards the pillow. Local Y
    # turns into the room on either side of the shared partition.
    head=s+d*length/2
    X=wall+.05*d
    def part(kind,offset):
        if across:
            # The port light precludes an unbroken bedside mount.
            # Centre the group across the bed, above the crowned panel.
            u=x+.47-offset
            station=b-.05
            assert d==1 and .05-1e-8<=station-head<.42 and l+.23<u<r-.23
            return Parts(batches,kind+study,section,(u,station,deck(u,station,'C')))
        station=head-d*offset
        assert a+.2<station<b-.2
        return Parts(batches,kind+study,section,(X,station,deck(X,station,'C')),(0,d))
    rack=part('Basket',.59)
    for z in (1.07,1.12,1.17):
        rack.pipe('buff',[(-.169,.015,z),(-.169,.11,z),(-.155,.126,z),(.155,.126,z),(.169,.11,z),(.169,.015,z)],.004,True)
    for i in range(-6,7):
        u=i*.025
        rack.pipe('buff',[(u,.021,1.17),(u,.021,1.071),(u,.126,1.071),(u,.126,1.17)],.0026,True)
    for j in (-1,1):
        rack.box('deck',j*.169,.011,1.036,.032,.025,.165,True)
    # Figure 109 shows the wire holder below the folded panel.
    if study=='207':return
    bell=part('Call',.234)
    for y,end,radius,m in [(0,.021,.054,'deck'),(.021,.031,.04,'buff'),(.031,.044,.019,'chalk')]:
        bell.rod(m,(0,y,1.145),(0,end,1.145),radius,True,16)
    lamp=part('Lamp',.234)
    lamp.rod('buff',(0,0,1.53),(0,.038,1.53),.06,True,16)
    lamp.pipe('buff',[(0,.03,1.53),(0,.125,1.53),(0,.166,1.507),(0,.173,1.47)],.012,True)
    lamp.rod('buff',(0,.173,1.43),(0,.173,1.475),.03,True,12)
    lamp.sweep('chalk',[[(radius*cos(i*tau/20),.173+radius*sin(i*tau/20),z)
                         for i in range(20)] for z,radius in [(1.328,.082),(1.34,.082),(1.412,.044),(1.432,.036)]],True)
