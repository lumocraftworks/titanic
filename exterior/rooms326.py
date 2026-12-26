"""First-class inner cabins either side of the forward uptake on D.
Love 006, columns 1932–2894. Compartment details remain adjustable.
"""
from csv import DictReader
from pathlib import Path
from forward299 import height,PORT,STBD

WIDTH=.70
GAP=WIDTH+.084
LIMITS={-1:(PORT[1],-3.04),1:(STBD[0],3.02)}

def registration():
    with (Path(__file__).resolve().parents[1]/'docs/spaces/d291.csv').open() as f:
        for row in DictReader(f):
            name=row['ref']
            if not name.startswith('D-') or not 42<=int(name[2:])<=50:continue
            k=-1 if row['side']=='P' else 1
            def station(key):
                u=int(row[key])
                return round(75.00149-.01664439*u if k<0 else 74.77324-.01653399*u,3)
            a=26.88 if name=='D-42' else station('box_fore_u')
            b=station('box_aft_u')
            # Fit the jambs to clear the full bed.
            t=min(b-.67,max(a+2.405,station('entry_u')))
            wall,back=LIMITS[k]
            yield name,k,wall,back,a,b,round(t,3)

ROOMS=tuple(registration())

def solid_runs(k,start,end):
    for name,hand,_,_,_,_,t in sorted(ROOMS,key=lambda r:r[-1]):
        if hand!=k:continue
        yield start,t-GAP/2
        start=t+GAP/2
    yield start,end

def layout(nav):
    nav['rooms326']=[]
    nav['fit326']=[]
    for name,k,wall,back,a,b,s in ROOMS:
        assert a+2.40<=s<=b-.65,(name,s-a,b-s)
        nav['rooms326'].append([name,a,b,*sorted((wall,back)),wall,s])
        def place(kind,x,t,w,d):
            nav['fit326'].append([name,kind,x,t,w,d])
            nav['obstacles'].append(['d',t-d/2,t+d/2,x-w/2,x+w/2])
        place('Berth',wall-k*.478,a+1.042,.77,1.954)
        place('Settee',back+k*.327,a+1.005,.515,1.83)
        place('Washstand',back+k*.34,b-.489,.542,.79)
        place('Dressing table',wall-k*1.30,a+.265,.71,.39)
        place('Wardrobe',wall-k*.39,b-.17,.61,.21)

def build(q,nav,area,side,end,block,base,top,cover,floor,edge):
    layout(nav)
    for name,k,wall,back,a,b,s in ROOMS:
        l,r=sorted((wall,back))
        area('d',a,b,l,r)
        floor(max(l,edge),r,a,b)
        cover(l,r,a,b)
        # The gentlemen's lavatory already supplies part of the inner face.
        if b>30.41:side(back,max(a,30.41),b)
        if name=='D-43':end(a,l,r)
        end(b,l,r)
        block('chalk',wall-.04,wall+.04,s-GAP/2,s+GAP/2,lambda v:base(v)+2.04,top)

def outfit(q,nav,batches,deck):
    from fittings import Parts
    from craft34 import cushion
    from doors29 import leaves,record
    from math import cos,sin,tau
    def base(x,s):return deck(x,s,'d')+height(q,s)-q.levels['d']
    for name,k,wall,back,a,b,s in (*ROOMS,nav['room346'],nav['room353']):
        notch=name=='D-41'
        study=346 if notch else 353 if name=='D-40' else 326
        origin=(wall,s,base(wall,s))
        t=Parts(batches,'InnerLeaf326','bridge',origin,(0,-1))
        record(t,WIDTH,2.025,name,'public')
        leaves[-1].update(level='d',turn=k,study=study)
        j=Parts(batches,'InnerFrame326','bridge',origin,(0,-1))
        t.box('deck',0,0,.027,WIDTH,.041,1.998,True)
        j.box('chalk',0,0,2.023,GAP+.10,.118,.10,True)
        for sign in [-1,1]:
            j.box('chalk',sign*(WIDTH/2+.03),0,0,.044,.124,2.04,True)
            for z in [.119,.71,1.91]:t.box('deck',0,sign*.024,z,WIDTH-.08,.008,.056,True)
            for u in [-.307,.307]:t.box('deck',u,sign*.024,.174,.044,.008,1.74,True)
            # Study 490. Seat each spindle in the core and keep both
            # grips clear of the after cupboard at full opening.
            t.rod('buff',(.265,.019*sign,.99),(.265,.070*sign,.99),.021,True,8)
            t.rod('buff',(.265,.070*sign,.99),(.172,.070*sign,.99),.015,True,8)
        for ident,kind,x,s,w,d in nav['fit'+str(study)]:
            if ident!=name:continue
            # Local +Y is outboard. The bed and the couch have their
            # longer dimensions fore and aft on both sides.
            if notch:k=-1 if kind=='Settee' else 1
            t=Parts(batches,'D'+str(study)+kind.replace(' ',''),'bridge',(x,s,base(x,s)),(0,k))
            def leg(u,v,h):
                z=base(x+k*v,s+k*u)-t.origin.z
                t.rod('deck',(u,v,z-.003),(u,v,h),.024,True,8)
            if kind=='Berth':
                t.box('deck',0,0,.217,d-.06,w-.06,.116,True)
                cushion(t,'chalk',0,0,.33,d-.05,w-.045,.18)
                cushion(t,'chalk',-.22*k,0,.51,1.34,w-.065,.061)
                cushion(t,'chalk',.67*k,0,.51,.39,.603,.105)
                for hand in [-1,1]:
                    high=.91 if hand==k else .72
                    u=hand*(d/2-.033)
                    t.box('deck',u,0,.236,.04,w-.04,high-.24,True)
                    for v in [-.34,.34]:
                        leg(u,v,high+.02)
                        t.rod('deck',(u,v,high),(u,v,high+.037),.034,True,8)
                    t.pipe('deck',[(u,.34*n/4,high+.07*(1-(n/4)**2)) for n in range(-4,5)],.022,True)
            elif kind=='Settee':
                t.box('deck',0,0,.135,d-.03,w-.038,.191,True)
                cushion(t,'deck',0,0,.326,d-.057,w-.034,.115)
                cushion(t,'deck',0,-.186,.441,d-.019,.126,.357)
                for hand in [-1,1]:
                    t.rod('deck',(hand*(d/2-.049),-.196,.59),(hand*(d/2-.049),.203,.545),.037,True,8)
                    for v in [-.18,.18]:leg((d/2-.09)*hand,v,.159)
            elif kind=='Washstand':
                t.box('deck',0,0,.104,d-.05,w-.044,.628,True)
                t.box('chalk',0,0,.732,d,w,.054,True)
                t.sweep('chalk',[[(r*cos(j*tau/16),.72*r*sin(j*tau/16),z) for j in range(16)]
                             for r,z in [(.157,.782),(.241,.844),(.248,.865),(.223,.873),(.122,.813),(.035,.802)]],True)
                t.rod('iron',(0,0,.799),(0,0,.807),.021,True,10)
                t.box('deck',0,-.22,1.086,d-.075,.076,.724,True)
                t.box('iron',0,-.171,1.124,d-.167,.021,.625,True)
                from mirrors220 import plate
                plate(t,-.1605,1.124,d-.167,.625,name+' washstand' if study!=326 else 'D Deck inner washstand')
                for j in [-1,1]:
                    t.pipe('buff',[(j*.14,-.178,.786),(j*.14,-.178,.942),(j*.14,-.09,.942),(j*.14,-.09,.91)],.013,True)
                    t.box('deck',j*.18,.244,.148,.321,.021,.53,True)
                    for v in [-.20,.20]:leg(j*.31,v,.116)
            elif kind=='Dressing table':
                t.box('deck',0,0,.737,d,w,.048,True)
                t.box('deck',0,0,.598,d-.048,w-.026,.136,True)
                t.rod('buff',(.18*k,0,.673),(.213*k,0,.673),.021,True,8)
                for u in [-.15,.15]:
                    for v in [-.304,.304]:leg(u,v,.642)
            elif notch:
                # The small wardrobe in the step faces forward, clear of
                # the basin on its port side. The opening hand is unknown.
                t.box('deck',0,0,.041,d-.024,w,1.794,True)
                t.box('deck',0,0,1.835,d,w,.051,True)
                t.box('deck',-d/2,.0,.155,.016,w-.053,1.591,True)
                t.rod('buff',(-d/2,.12,.95),(-d/2-.036,.12,.95),.013,True,8)
            else:
                t.box('deck',0,0,.041,d-.024,w,1.794,True)
                t.box('deck',0,0,1.835,d,w,.051,True)
                t.box('deck',0,-.304,.155,d-.053,.016,1.591,True)
                t.rod('buff',(.058,-.309,.95),(.058,-.335,.95),.013,True,8)
