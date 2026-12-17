"""C Deck, port. Court exhibit 14b, numbered C row. See docs/sprint26.md."""
from craft34 import cushion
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
    nav['suiteDoors']=[['C',round(s,5),-alley,.84,'C-'+str(n),'x'] for n,s in
                       [(74,b-.64),(76,c+.64),(78,e-.64),(80,f-.64)]]
    # The perforated lining is emitted by lights27. Keep the collision plane.
    nav['obstacles'].append(['C',a,f,-shell-.05,-shell+.05])
    for u,n in [(b,74),(c,76)]:
        run(u,-shell,-alley,[(-hall,.775,'Bath passage '+str(n)),(-9.45,.76,'Wardrobe '+str(n))])
    for u,n in [(d,78),(e,80)]:run(u,-shell,-alley,[(-hall,.8,'Communicating C-'+str(n))])
    run(mid,-ward,-alley)
    run(-ward,b,c,axis=True)
    run(-bath,b,c,[((b+split)/2,.75,'Private bath'),((split+c)/2,.72,'Private WC')],True)
    run(split,-shell,-bath)

def fit(q,nav,batches,deck):
    p=q.passenger
    a,b,c,d,e,f=p['cabinBounds']
    shell,ward,bath=p['cabinWidths']
    def part(name,x,s,axis=(1,0),dz=0):
        return Parts(batches,'Cabin26'+name,'amidships',(x,s,deck(x,s,'C')+dz),axis)
    def block(x,s,w,l):nav['obstacles'].append(['C',s-l/2,s+l/2,x-w/2,x+w/2])
    for u,v,side in [(a,b,1),(c,d,-1),(d,e,1),(e,f,1)]:
        # Study 110. Fore bed wall and outboard settee only in the C-80 comparison.
        special=u==e
        if special:side=-1  # washstand against after wall
        for sign in (-1,1):
            x=1.13-shell
            s=u+.66 if sign<0 else v-.66
            if special:
                x,s=(-11.72 if sign<0 else -9.0),u+1.12
                block(x,s,1.01,2.04)
            else:block(x,s,2.04,1.01)
            t=part('Bed',x,s,(0,1) if special else (1,0))
            for z,h,w,l,m in [(.25,.13,2,.98,'deck'),(.38,.17,1.96,.96,'chalk'),(.55,.076,1.39,.98,'chalk')]:
                cushion(t,m,.26 if z==.55 else 0,0,z,w,l,h)
            cushion(t,'chalk',-.708,0,.55,.41,.74,.119)
            bedstead(t)
        s=(v+u)/2
        x=-8.78
        s-=side*.56
        if special:x,s=.45-shell,(u+v)/2+.18
        t=part('Sofa',x,s,(-1,0) if special else (1,0))
        block(x,s,.72,1.68)
        t.box('deck',0,0,.13,.61,1.63,.2,True)
        t.box('deck',.261,0,.27,.13,1.64,.61,True)
        for j in [-1,1]:
            t.box('deck',-.063,j*.36,.33,.575,.698,.13,True)
            t.box('deck',0,j*.774,.26,.66,.12,.39,True)
            for k in [-1,1]:t.box('deck',k*.22,j*.7,0,.087,.083,.14,True)
        s=(u+.37 if side>0 else v-.37)
        x=-9.754
        inset=.03 if special else 0
        if special:x,s=-11.74,v-.345
        t=part('Vanity',x,s)
        block(x,s,.918,.56-2*inset)
        t.box('deck',0,0,.05,.87,.48-2*inset,.76,True)
        t.box('chalk',0,0,.81,.912,.526-2*inset,.052,True)
        for z,r in [(.855,.186),(.89,.202),(.93,.222)]:
            t.rod('chalk',(0,0,z),(0,0,z+.043),r,True,16)
        t.box('deck',0,(.256-inset)*side,1.08,.677,.034,.798,True)
        t.box('glass',0,(.234-inset)*side,1.119,.606,.023,.708,True)
        for j in [-1,1]:
            t.pipe('buff',[(j*.13,.2*side,.85),(j*.13,.2*side,1.046),(j*.13,.106*side,1.046)],.016,True)
        # Free-standing table and chair in the clear space between bed feet and sofa.
        x=-10.02
        # Study 98. Keep the chair at least 50 mm clear of the vanity.
        # On the shorter plans move the table and chair together.
        s=(u+v)/2-side*min(.13,(v-u)/2-.65-.245-.625-.05)
        if special:x,s=-9.89,u+.49
        t=part('Table',x,s)
        block(x,s,.625,.625)
        for z,r,h in [(0,.21,.06),(.06,.054,.614),(.674,.31,.044)]:t.rod('deck',(0,0,z),(0,0,z+h),r,True,16)
        s-=side*.625
        # Study 94. Keep the back inboard, leaving the open side toward the beds.
        t=part('Seat',x,s,(0,side))
        block(x,s,.49,.49)
        t.box('deck',0,0,.401,.47,.46,.07,True)
        for j in [-1,1]:
            for k in [-1,1]:t.box('deck',j*.2,k*.2,0,.038,.038,.92 if k==side else .41,True)
        upholstered(t,side)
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

def upholstered(t,side):
    # Padded back within the existing chair envelope.
    t.box('deck',0,side*.191,.526,.41,.071,.366,True)
    t.box('deck',0,side*.18,.886,.364,.062,.046,True)
    cushion(t,'deck',0,0,.464,.43,.396,.054)
    for j in [-1,1]:
        t.rod('deck',(j*.182,side*.188,.891),(j*.182,side*.188,.92),.027,True)

def bedstead(t):
    # Olympic C-76 comparative profile, head to local -X.
    for end in [-1,1]:
        top=.992 if end<0 else .793
        u=end*.984
        t.box('deck',u,0,.29,.047,.925,top-.29,True)
        for face in [-1,1]:
            t.box('deck',u+face*.027,0,.365,.013,.789,top-.448,True)
            for v in [-.396,.396]:
                t.box('deck',u+face*.034,v,.348,.012,.026,top-.41,True)
        t.box('deck',u,0,top-.027,.078,.926,.054,True)
        for j in [-1,1]:
            v=j*.46
            for z,h,r in [(0,.08,.041),(.08,top-.08,.028),(.21,.06,.044),
                          (top-.11,.054,.042),(top,.038,.046),(top+.038,.046,.031)]:
                t.rod('deck',(u,v,z),(u,v,z+h),r,True,10)
            # The padded ends taper toward the mattress.
            rows=[]
            for i in range(11):
                a=i/10
                x=end*(.954-.245*a)
                high=.595+(top-.595)*(1-a*a)**.5
                rows.append([(x,v+offset,z) for offset,z in
                    [(-.031,.548),(.031,.548),(.031,high-.014),(.016,high),(-.016,high),(-.031,high-.014)]])
            t.sweep('deck',rows,True)
    for j in [-1,1]:
        t.box('chalk',0,j*.445,.046,1.88,.026,.241,True)
        for i in range(-13,14):
            t.box('chalk',i*.068,j*.463,.049,.036,.021,.228,True)
        t.box('chalk',0,j*.47,.253,1.87,.027,.036,True)
    t.sweep('deck',[[(x,i*.1,z) for x,z in [(-1.008,.993),(-.96,.993),(-.96,1.012+.075*(1-(i/4)**2)),(-1.008,1.012+.075*(1-(i/4)**2))]] for i in range(-4,5)],True)
    t.pipe('deck',[(-.984,i*.1,1.012+.075*(1-(i/4)**2)) for i in range(-4,5)],.025,True)
