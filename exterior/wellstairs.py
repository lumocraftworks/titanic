"""Third-class entrances at the two well breaks. See docs/sprint11.md."""
from joinery import door
from fittings import Parts

def entrances(q,routes,box,width):
    # C is a single height, but L distinguishes the enclosed C space from
    # the walkable forecastle directly above it. U and V are D landings.
    levels=q.levels
    for end,low,high in [('fore','U','L'),('aft','V','C')]:
        spec=q.wellStairs[end]
        s,step,foot,limit=spec['stations']
        d=1 if foot>step else -1
        z=levels[high]
        floor=levels[low]
        half=spec['doorWidth']/2
        doorX=spec['doorX']
        gaps=[(-doorX-half,-doorX+half),(doorX-half,doorX+half)]
        if end=='fore':
            from detail33 import lamp_room
            lamp_room(q,routes,box)
            x,w=q.lamp[-2:]
            gaps.insert(0,(x-w/2,x+w/2))
            from crew45 import ENTRY
            gaps.extend((u-.45,u+.45) for u in (-ENTRY,ENTRY))
            gaps.sort()
            routes['crewEntry']=ENTRY
        def panel(a,b):
            n=max(1,round((b-a)/2))
            for i in range(n):
                w=(b-a)/n
                box('shell','chalk',a+w*(i+.5),s,z-.045,w,.092,-z+.045)
            routes['obstacles'].append([high,s-.046,s+.046,a,b])
        if end=='aft':
            from third34 import build
            build(q,routes,box,width)
            gaps.extend([(-9.9,-4.61),(4.61,9.9)])
            gaps.sort()
        left=-width(s)
        for a,b in gaps:
            panel(left,a)
            if b-a<2:box('shell','chalk',(a+b)/2,s,z+2.08,b-a,.092,-z-2.08)
            left=b
        panel(left,width(s))
        for center,count in spec['banks']:
            tread=spec['width']
            pitch=tread+.055
            span=(count-1)*pitch+tread
            l,r=center-spec['room']/2,center+spec['room']/2
            def slab(level,a,b,X,Y):
                if Y>X:
                    box('shell','deck',(X+Y)/2,(a+b)/2,levels[level]-.11,Y-X,abs(a-b),.11)
            routes['areas'].append([high,*sorted([s,step]),l+.27,r-.27])
            slab(high,s,step,l,r)
            slab(high,step,foot,l,center-span/2)
            slab(high,step,foot,center+span/2,r)
            if end=='fore':slab(high,foot,limit,l,r)
            for i in range(count):
                x=center+(i-(count-1)/2)*pitch
                routes['stairs'].append(['Fore third' if d<0 else 'Aft third',low,high,x,foot,step,tread])
                if i:
                    slab(high,step,foot,x-tread/2-.055,x-tread/2)
            for x in [l,r]:
                base=floor if end=='aft' else z
                box('shell','chalk',x,(s+limit)/2,base,.09,abs(limit-s),z-base if end=='aft' else -base)
            box('shell','chalk',center,limit,base,r-l,.096,z-base if end=='aft' else -base)
            if end=='aft':box('shell','chalk',center,s,floor,r-l,.096,z-floor)
            for x in [center-span/2,center+span/2]:
                for h in [.5,1.0]:
                    box('shell','iron',x,(step+foot)/2,z+h,.045,abs(foot-step),.043)
                for u in [foot,(step+foot)/2]:
                    box('shell','iron',x,u,z,.055,.055,1.02)
            for h in [.5,1.0]:
                box('shell','iron',center,foot,z+h,span,.045,.043)

    from lower import lower
    lower(q,routes,box)

def trim(q,batches,deck):
    for name,region in [('fore','well'),('aft','stern')]:
        spec=q.wellStairs[name]
        s,step,foot,limit=spec['stations']
        w=spec['doorWidth']
        direction=1 if name=='aft' else -1
        for side in [-1,1]:
            x=side*spec['doorX']
            if name=='aft':
                # The leaves were previously parked against the side walls.
                from doors29 import leaves
                from third34 import entrance
                entrance(batches,deck,'ThirdFront',x,s,(1,0),w-.04,side<0)
                leaves[-1].update(kind='public',level='C',label='Third-class after entrance',turn=side)
                continue
            d=Parts(batches,'Entrance',region,(x,s,deck(x,s,'C')),(direction,0))
            for j in [-1,1]:
                d.box('chalk',j*(w/2+.012),0,0,.072,.184,2.1,True)
                d.box('deck',j*(w/2+.042),.082,0,.074,.045,2.1,True)
            d.box('iron',0,0,0,w+.135,.21,.047,True)
            d.box('chalk',0,0,2.049,w+.17,.181,.082,True)
            # Park the leaf against the outer side of the entrance.
            j=side*direction
            d.box('deck',j*(w/2+.032),-w/2,.046,.063,w,1.997,True)
            for h in [.13,.91,1.94]:
                d.box('deck',j*w/2,-w/2,h,.046,w-.08,.079,True)
            for h in [.25,1.04,1.77]:
                d.rod('iron',(j*w/2,-.083,h),(j*w/2,-.083,h+.123),.022,True)
            d.rod('iron',(j*w/2,.12-w,1),(j*(w/2-.081),.12-w,1),.021,True)
            d.rod('iron',(j*(w/2-.081),.12-w,1),(j*(w/2-.081),.26-w,1),.016,True)
    from doors29 import leaves
    from detail33 import stock
    x,w=q.lamp[-2:]
    door(Parts(batches,'LampRoom','well',(x,0,deck(x,0,'C')),(-1,0)),w,2.02)
    leaves[-1].update(kind='lamp',label='Lamp room')
    stock(q,batches,deck)
