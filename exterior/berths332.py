"""D Deck first-class tandem rooms. Love 006. Study 332."""
from forward299 import height
from branches320 import lining

BED=1.974
SPAN=.741
# Width of the narrow compartment behind the washstand return.
RECESS=.86

def layout(nav):
    nav['fit332']=[]
    for name,key,a,b,l,r,wall,door,width,outer,hinge in nav['tandem331']:
        # u increases outboard, v runs from the inside face of the
        # entrance wall to the far end of the room, independently per room.
        k=1 if l>0 else -1
        j=1 if wall<a else -1
        length=b-a
        beam=r-l
        start=min(abs(l),abs(r))
        compact=length<3.1
        def place(label,u,v,w,d,facing):
            x=k*(start+u+w/2)
            s=(a if j>0 else b)+j*(v+d/2)
            assert 0<u<u+w<beam and 0<v<v+d<length,(name,label,u,v,w,d,beam,length)
            nav['fit332'].append([name,label,x,s,w,d,facing])
            nav['obstacles'].append(['d',s-d/2,s+d/2,x-w/2,x+w/2])
        # 1 and the folded upper 2 share the inboard wall. 3 is opposite.
        first=length-BED-.023 if not outer else .035
        place('Berths 1 and 2',.023,first,SPAN,BED,'out')
        if not outer:
            place('Berth 3',beam-SPAN-.026,.032,SPAN,BED,'in')
            w=.391 if compact else .581
            place('Wardrobe',.027,.023,.55,w,'out')
            place('Dressing table',.027,.047+w,.52,first-.071-w,'out')
            place('Washstand',.97,length-.515,.812,.485,'door')
            continue
        # Two W symbols stand together, beyond the inboard berth.
        near_shell=abs(door)-start>beam/2
        def width_at(v):
            return abs(lining(key,k,(a if j>0 else b)+j*v))-start
        # Leave an aisle between the basin and whichever outer piece
        # faces it. The forward starboard cabin has the least beam.
        edge=max(1.375,min(1.68,width_at(length)-2.15)) if near_shell else min(1.53,beam-2)
        pitch=min(.49,(edge-.485)/2) if near_shell else .42
        for i in range(2):
            if compact:
                place('Wardrobe',.035,2.035+.45*i,.535,.409,'out')
            else:
                place('Wardrobe',.03+pitch*i,length-1.42,pitch-.02,.505,'back')
        # The gap in the entrance wall alternates. So does the
        # dressing table. The branch side is independent of the berth head.
        table=.81 if near_shell else beam-1.55
        place('Dressing table',table,.03,.714,.44,'back')
        # The aftermost outer rooms stop short of the printed extent.
        # Keep the rear return by narrowing both the recess and the
        # end cupboards. The berth itself is still full length.
        if compact:
            place('Berth 3',beam-SPAN-.021,.41,SPAN,BED,'in')
            place('Wardrobe',beam-.58,.024,.54,.36,'in')
            place('Drawers',beam-.56,length-.434,.518,.405,'in')
            place('Return',1.63,length-.52,beam-1.65,.056,'door')
            place('Washstand',1.63,length-1.028,.812,.485,'door')
        else:
            # A straight frame must clear the narrow end of its
            # entire footprint, including its head beside the return.
            foot=.627 if near_shell else .035
            place('Berth 3',width_at(foot+BED)-SPAN-.021,foot,SPAN,BED,'in')
            at=.025 if near_shell else 2.06
            place('Wardrobe',width_at(at+.56)-.575,at,.535,.56,'in')
            place('Drawers',width_at(length)-.565,length-.794,.525,.738,'in')
            place('Return',edge,length-RECESS-.028,width_at(length-RECESS+.028)-edge-.02,.056,'door')
            place('Washstand',edge,length-RECESS-.536,.812 if near_shell else .748,.485,'door')

def outfit(q,nav,batches,deck):
    from math import cos,sin,tau
    from fittings import Parts
    from mirrors220 import plate
    def base(x,s):
        return deck(x,s,'d')+height(q,s)-q.levels['d']
    layout(nav)
    rooms={row[0]:row for row in (*nav['tandem331'],*nav['rooms357'],*nav['rooms360'],*nav['rooms361'])}
    for name,label,x,s,w,d,facing in (*nav['fit332'],*nav['fit357'],*nav['fit360'],*nav['fit361']):
        centre=rooms[name][1]=='centre'
        _,_,a,b,l,r,wall,*_=rooms[name]
        k=1 if x>0 else -1
        j=1 if wall<a else -1
        fx,fs={'out':(k,0),'in':(-k,0),'door':(0,-j),'back':(0,j)}[facing]
        kind=label.split()[0]
        part=Parts(batches,('D357' if centre else 'D361' if rooms[name][1]=='fore' else 'D360' if rooms[name][1].endswith('4') else 'D332')+kind,'bridge',(x,s,base(x,s)),(-fs,fx))
        span,depth=(d,w) if fx else (w,d)
        U,V=span/2,depth/2
        def box(m,u,v,z,width,deep,h):
            assert min(width,deep,h)>0,(name,label,width,deep,h)
            part.box(m,u,v,z,width,deep,h,True)
        def foot(u,v):
            return base(x-fs*u+fx*v,s+fx*u+fs*v)-part.origin.z-.003
        def plinth(stop):
            rows=[[(u,v,foot(u,v) if t==0 else stop) for u,v in
                  [(-U+.018,-V+.018),(U-.018,-V+.018),(U-.018,V-.043),(-U+.018,V-.043)]] for t in (0,1)]
            part.sweep('deck',rows,True)
        def cushion(u,z,wide,deep,h):
            i,t=wide/2,deep/2
            c=.041
            ring=[(-i+c,-t),(i-c,-t),(i,-t+c),(i,t-c),(i-c,t),(-i+c,t),(-i,t-c),(-i,-t+c)]
            part.sweep('chalk',[[(u+a,b,z+y) for a,b in ring] for y in (0,h)],True)
        if kind in ('Berths','Berth'):
            # The washstand end is the working pillow end.
            head=j*fx
            box('deck',0,0,.328,span-.044,depth-.024,.101)
            cushion(0,.429,span-.068,depth-.041,.134)
            cushion(head*(U-.237),.563,.334,.514,.092)
            for sign in (-1,1):
                u=sign*(U-.016)
                crest=.982 if sign==head else .817
                for v in (-V+.021,V-.021):
                    z=foot(u,v)
                    part.sweep('deck',[[(u+.016*r*p,v+.021*r*t,h) for p,t in
                                    [(-1,-1),(1,-1),(1,1),(-1,1)]]
                                    for h,r in ((z,1),(crest-.01,1),(crest+.011,.6),(crest+.049,1))],True)
                box('deck',u,0,.426,.025,depth-.06,.052)
                part.sweep('deck',[[(u+.016*p,v,crest+h) for p,h in
                                [(-1,lift),(1,lift),(1,-.048),(-1,-.048)]]
                                for v,lift in ((-V+.025,0),(-.086,.037),(.086,.037),(V-.025,0))],True)
                for n in range(-3,4):
                    box('deck',u,n*.079,.478,.017,.017,crest-.526)
            if kind=='Berths':
                # No. 2 is stowed above no. 1. Panel and catches face aisle.
                box('deck',0,-V+.052,1.427,span,.104,.702)
                for u in (-.466,.466):
                    box('deck',u,-V+.111,1.51,.826,.014,.531)
                    box('buff',u,-V+.126,2.064,.103,.025,.028)
        elif kind=='Return':
            part.sweep('chalk',[[(u,v,foot(u,v) if t==0 else 2.16)
                            for u,v in [(-U,-V),(U,-V),(U,V),(-U,V)]] for t in (0,1)],True)
            box('deck',0,0,2.16,span,depth,.029)
        elif kind=='Washstand':
            plinth(.091)
            box('deck',0,-.017,.091,span-.04,depth-.05,.706)
            for sign in (-1,1):
                box('deck',sign*.168,V-.033,.151,.297,.022,.553)
                box('buff',sign*.053,V-.013,.64,.026,.026,.049)
            box('chalk',0,0,.797,span,depth,.041)
            # Recessed water bowl with a continuous lip.
            ring=[(cos(i*tau/12),sin(i*tau/12)) for i in range(12)]
            part.sweep('chalk',[[(a*r,.04+b*r*.722,z) for a,b in ring] for r,z in
                       ((.182,.838),(.254,.925),(.233,.925),(.131,.844))],True)
            for u in (-.13,.13):
                part.pipe('buff',[(u,-.152,.838),(u,-.152,1.022),(u,-.036,1.022),(u,-.036,.988)],.014,True,5)
                box('buff',u,-.152,.964,.088,.019,.018)
            box('deck',0,-V+.021,.838,span-.044,.042,1.05)
            box('iron',0,-V+.05,1.112,.454,.016,.688)
            plate(part,-V+.058,1.112,.454,.688,'D Deck centre washstand' if centre else 'D Deck tandem washstand')
            for u in (-.291,.291):
                for z in (1.237,1.536):
                    box('deck',u,-V+.102,z,.109,.124,.024)
        elif kind=='Dressing':
            for u in (-U+.041,U-.041):
                for v in (-V+.05,V-.05):
                    z=foot(u,v)
                    box('deck',u,v,z,.042,.042,.637-z)
            box('deck',0,-.013,.637,span-.038,depth-.052,.124)
            box('buff',0,V-.02,.691,.112,.036,.019)
            box('deck',0,0,.761,span,depth,.036)
        else:
            high=1.978 if kind=='Wardrobe' else .758
            plinth(.087)
            box('deck',0,-.018,.087,span-.028,depth-.064,high-.121)
            box('deck',0,0,high-.034,span,depth,.034)
            count=1 if kind=='Wardrobe' else 3
            pitch=(high-.18)/count
            for i in range(count):
                z=.115+i*pitch
                box('deck',0,V-.039,z,span-.066,.022,pitch-.015)
                box('buff',U-.092 if count==1 else 0,V-.014,z+pitch*.5,.047 if count==1 else .11,.028,.024)
