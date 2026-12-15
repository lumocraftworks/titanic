"""C Deck, port. Court exhibit 14b, numbered C row. See docs/sprint26.md."""
from fittings import Parts

def rooms(q,nav,floor,wall,box):
    p=q.passenger
    a,b,c,d,e,f=p['cabinBounds']
    alley=p['alley'][0]+p['alley'][1]/2
    shell,ward,bath=p['cabinWidths']
    mid=(b+c)/2
    split=c-.94
    hall=(ward+bath)/2
    nav['suiteDoors']=[]
    nav['suiteRooms']=[]
    def room(name,u,v,l=alley,r=shell):
        nav['suiteRooms'].append([name,u,v,-r,-l])
    for n,u,v in [(74,a,b),(76,c,d),(78,d,e),(80,e,f)]:room('C-'+str(n),u,v)
    room('C-74 wardrobe',b,mid,alley,ward)
    room('C-76 wardrobe',mid,c,alley,ward)
    room('Bath passage',b,c,ward,bath)
    room('Private bath',b,split,bath,shell)
    room('Private WC',split,c,bath,shell)
    floor('C',a,f,-shell,-alley)
    box('shell','chalk',-(shell+alley)/2,(a+f)/2,q.levels['C']+2.537,shell-alley,f-a,.055)
    def run(x,l,r,doors=(),axis=False):
        wall('C',x,l,r,doors,axis,'suiteDoors')
    run(-alley,59.8,128.95,[(b-.64,.84,'C-74'),(c+.64,.84,'C-76'),
                            (e-.64,.84,'C-78'),(f-.64,.84,'C-80')],True)
    run(-shell,a,f,axis=True)
    for u in (a,f):run(u,-shell,-alley)
    for u,n in [(b,74),(c,76)]:
        run(u,-shell,-alley,[(-hall,.775,'Bath passage '+str(n)),(-9.45,.76,'Wardrobe '+str(n))])
    for u,n in [(d,78),(e,80)]:run(u,-shell,-alley,[(-hall,.8,'Communicating C-'+str(n))])
    run(mid,-ward,-alley)
    run(-ward,b,c,axis=True)
    run(-bath,b,c,[((b+split)/2,.75,'Private bath'),((split+c)/2,.72,'Private WC')],True)
    run(split,-shell,-bath)

def fit(q,nav,batches,deck):
    from joinery import frame
    p=q.passenger
    a,b,c,d,e,f=p['cabinBounds']
    shell,ward,bath=p['cabinWidths']
    def part(name,x,s,axis=(1,0),dz=0):
        return Parts(batches,'Cabin26'+name,'amidships',(x,s,deck(x,s,'C')+dz),axis)
    def block(x,s,w,l):nav['obstacles'].append(['C',s-l/2,s+l/2,x-w/2,x+w/2])
    for u,v,side in [(a,b,1),(c,d,-1),(d,e,1),(e,f,1)]:
        # Two berths against the outer bulkhead with individual bedsteads.
        for sign in (-1,1):
            x=1.13-shell
            s=u+.66 if sign<0 else v-.66
            t=part('Bed',x,s)
            block(x,s,2.04,1.01)
            for z,h,w,l,m in [(.25,.13,2,.98,'deck'),(.38,.17,1.96,.96,'chalk'),(.55,.076,1.39,.98,'chalk')]:
                t.box(m,.26 if z==.55 else 0,0,z,w,l,h,True)
            t.box('chalk',-.708,0,.553,.41,.74,.116,True)
            for h in [-1,1]:
                z=.98 if h<0 else .687
                t.box('deck',h*.99,0,.31,.048,.93,z-.36,True)
                for j in [-1,1]:
                    t.rod('deck',(h*.99,j*.464,0),(h*.99,j*.464,z),.034,True)
                    t.rod('buff',(h*.99,j*.464,z),(h*.99,j*.464,z+.049),.043,True)
                for j in range(-3,4):t.box('deck',h*.99+.026,j*.124,.42,.018,.032,z-.49,True)
        s=(v+u)/2
        for k in (-1,1):
            t=part('Sidelight',.06-shell,s+k*.48,(0,1),1.23)
            frame(t,.5588,.4318,False,1)
            t.box('deck',0,.082,.5,.77,.155,.052,True)
        x=-8.78
        s-=side*.56
        t=part('Sofa',x,s)
        block(x,s,.72,1.68)
        t.box('deck',0,0,.13,.61,1.63,.2,True)
        t.box('deck',.261,0,.27,.13,1.64,.61,True)
        for j in [-1,1]:
            t.box('deck',-.063,j*.36,.33,.575,.698,.13,True)
            t.box('deck',0,j*.774,.26,.66,.12,.39,True)
            for k in [-1,1]:t.box('deck',k*.22,j*.7,0,.087,.083,.14,True)
        s=(u+.37 if side>0 else v-.37)
        x=-9.754
        t=part('Vanity',x,s)
        block(x,s,.918,.56)
        t.box('deck',0,0,.05,.87,.48,.76,True)
        t.box('chalk',0,0,.81,.912,.526,.052,True)
        for z,r in [(.855,.186),(.89,.202),(.93,.222)]:
            t.rod('chalk',(0,0,z),(0,0,z+.043),r,True,16)
        t.box('deck',0,.256*side,1.08,.677,.034,.798,True)
        t.box('glass',0,.234*side,1.119,.606,.023,.708,True)
        for j in [-1,1]:
            t.pipe('buff',[(j*.13,.2*side,.85),(j*.13,.2*side,1.046),(j*.13,.106*side,1.046)],.016,True)
        # Free-standing table and chair in the clear space between bed feet and sofa.
        x=-10.02
        s=(u+v)/2-.13*side
        t=part('Table',x,s)
        block(x,s,.625,.625)
        for z,r,h in [(0,.21,.06),(.06,.054,.614),(.674,.31,.044)]:t.rod('deck',(0,0,z),(0,0,z+h),r,True,16)
        s-=side*.625
        t=part('Seat',x,s)
        block(x,s,.49,.49)
        t.box('deck',0,0,.401,.47,.46,.07,True)
        for j in [-1,1]:
            for k in [-1,1]:t.box('deck',j*.2,k*.2,0,.038,.038,.92 if k==side else .41,True)
        for z in [.62,.734,.85]:t.box('deck',0,side*.2,z,.44,.036,.078,True)
    mid=(b+c)/2
    for side in [-1,1]:
        x=-8.63
        s=mid+side*.63
        block(x,s,.402,1.09)
        t=part('Wardrobe',x,s)
        for z in [.13,.46,1.98]:t.box('deck',0,0,z,.416,1.12,.051,True)
        t.rod('buff',(0,-.54,1.79),(0,.54,1.79),.016,True)
        for j in [-1,0,1]:
            y=j*.265
            t.pipe('deck',[(0,y,1.79),(0,y,1.68),(-.165,y,1.56),(.165,y,1.56),(0,y,1.68)],.014,True)
    x=.535-shell
    s=b+.82
    block(x,s,.77,1.44)
    t=part('Bath',x,s,(0,1))
    for j in [-1,1]:
        t.box('chalk',0,j*.342,.114,1.44,.059,.45,True)
        t.box('chalk',j*.687,0,.114,.066,.63,.45,True)
        for k in [-1,1]:t.box('buff',j*.556,k*.252,0,.08,.08,.14,True)
    t.box('chalk',0,0,.11,1.4,.7,.07,True)
    t.pipe('buff',[(-.677,0,.55),(-.677,0,.78),(-.52,0,.78),(-.52,0,.71)],.022,True)
    x=.587-shell
    s=c-.47
    t=part('WC',x,s)
    block(x,s,.87,.533)
    for z,r,h in [(0,.151,.266),(.266,.207,.16),(.426,.23,.038)]:t.rod('deck' if z>.42 else 'chalk',(0,0,z),(0,0,z+h),r,True,16)
    t.box('chalk',-.307,0,.452,.19,.48,.44,True)
    t.rod('iron',(-.307,0,.13),(-.307,0,.45),.04,True)
    for _,s,x,w,name,axis in nav['suiteDoors']:
        t=part('Threshold',x,s,(0,1) if axis=='x' else (1,0))
        t.box('buff',0,0,.002,w,.122,.011,True)
        if name not in ("C-74","C-76","C-78","C-80"):continue
        sign=-1 if name=='C-76' else 1
        S=s+sign*(w/2-.028)
        t=part('Door',x-.45,S)
        block(x-.45,S,.81,.063)
        t.box('deck',0,0,.026,.806,.044,2.06,True)
        for side in (-1,1):
            for z,h in [(.16,.57),(.91,1.016)]:
                t.box('deck',0,side*.022,z,.61,.024,h,True)
            t.rod('buff',(-.31,0,.94),(-.31,side*.074,.94),.025,True)
            t.rod('buff',(-.31,side*.074,.94),(-.19,side*.074,.94),.016,True)
