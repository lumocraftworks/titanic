"""Four plain cabin returns and two provisional heater positions, study 183."""
from fittings import Parts
from skin import zone
from math import cos, sin, pi


def fit(nav,batches,deck):
    nav['heaters183']=[]
    for name in ('C-40','C-42','C-44','C-46'):
        _,a,b,l,r,_=next(row for row in nav['accommodation'] if row[0]==name)
        _,s,x,w,_,axis=next(row for row in nav['roomDoors'] if row[4]==name)
        bed,=[row for row in nav['fit28'] if row[:2] in ([name,'Bed'],(name,'Bed'))]
        _,_,X,S,W,L,hand,across=bed
        assert hand==1 and not across and axis=='s' and s in (a,b)
        region=f'room-{zone(S)}-{int(S//16)}'
        # The rails follow both sheer and camber. Project at most 24 mm
        # below the rail line so the basin case can sit behind its mirror.
        def run(u,v,dx,ds,length,levels):
            part=Parts(batches,'Return183',region,(u,v,deck(u,v,'C')),(dx,ds))
            def end(t,h,d):
                z=deck(u+t*dx+d*ds,v+t*ds-d*dx,'C')-deck(u,v,'C')
                return t,d,z+h
            for h,d,H in levels:
                part.sweep('chalk',[[end(t,y,z) for y,z in
                    ((h,-.001),(h,d),(h+H,d),(h+H,-.001))] for t in (0,length)],True)
        skirt=[(-.002,.016,.142),(.14,.023,.016)]
        crown=[(2.374,.018,.042),(2.416,.033,.031),(2.447,.049,.025),(2.472,.065,.067)]
        for u,d in ((l+.05,1),(r-.05,-1)):
            run(u,a+.05 if d==1 else b-.05,0,d,b-a-.1,skirt+crown)
        for v,d in ((a,-1),(b,1)):
            v0=v-.05*d
            run(l+.05 if d==1 else r-.05,v0,d,0,r-l-.10,crown)
            ends=((l+.05,x-w/2-.078),(x+w/2+.078,r-.05)) if v==s else ((l+.05,r-.05),)
            for L0,R0 in ends:
                if R0-L0>.005:
                    run(L0 if d==1 else R0,v0,d,0,R0-L0,skirt)
        # Leave both shorter rooms pending. The clear head-end pocket in
        # them is only 60 mm. Retain all bed, light and washstand positions.
        gap=b-.05-S-L/2
        if name in ('C-40','C-42'):
            # Study 265. The crossing moved forward of the singles.
            gap=S-L/2-a-.05
            assert .409<gap<.411
            heater(nav,batches,deck,name,region,l+.405,a+.245)
        else:
            assert .059<gap<.061


    from centre187 import fit as centre_pair
    centre_pair(nav,batches,deck,heater)


def heater(nav,batches,deck,name,region,x,s,hand=1,study='183'):
    # Face the open grille toward the aisle, clear of the pillow.
    nav['heaters'+study].append([name,x,s,.154,.30])
    nav['obstacles'].append(['C',s-.15,s+.15,x-.077,x+.077])
    level=deck(x,s,'C')
    t=Parts(batches,'Heater'+study,region,(x,s,level),(0,hand))
    box,rod=t.box,t.rod
    # Fig 128. Rounded plinth and shallow overhanging stepped cap.
    def corners(w,d):
        for i,(sx,sy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
            for j in range(4):
                a=i*pi/2+j*pi/6
                yield sx*(w-.012)+.012*cos(a),sy*(d-.012)+.012*sin(a)
    t.sweep('iron',[[(u,v,deck(x+v*hand,s+u*hand,'C')-level-.002) for u,v in corners(.131,.065)],
                    [(u,v,.026) for u,v in corners(.131,.065)]],True)
    for low,high,w,d in [(.026,.036,.139,.071),(.036,.042,.135,.068),
                         (.373,.381,.139,.072),(.381,.39,.148,.076)]:
        t.sweep('buff',[[(u,v,z) for u,v in corners(w,d)] for z in (low,high)],True)
    box('iron',0,-.057,.041,.257,.018,.333,True)
    box('iron',0,.005,.044,.218,.084,.324,True)
    for sign in (-1,1):
        box('deck',sign*.12,0,.041,.022,.13,.334,True)
        for u in (.113,.131):
            rod('buff',(u*sign,.063,.041),(u*sign,.063,.374),.004,True)
        box('buff',sign*.116,0,.39,.007,.112,.009,True)
    # Divided upper bank and uninterrupted lower openings.
    for h in (.049,.154,.359,.369):
        box('deck',0,.061,h-.006,.229,.012,.012,True)
        for i in range(-8,9):
            rod('buff',(i*.013,.066,h),(i*.013,.071,h),.0036,True)
    for sign in (-1,1):
        for j in range(11):
            box('chalk',sign*.056,.056,.163+.017*j,.103,.02,.012,True)
    rod('buff',(0,.066,.154),(0,.066,.36),.0048,True,12)
    for j in range(4):
        box('buff',0,.056,.063+.023*j,.218,.021,.009,True)
    # A vent grille raised over the top lip.
    box('iron',0,0,.39,.226,.115,.003,True)
    for i in range(-12,13):
        rod('buff',(i*.009,-.056,.396),(i*.009,.056,.396),.0025,True)
