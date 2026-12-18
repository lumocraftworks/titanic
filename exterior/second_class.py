"""Second-class passenger circuit. All dimensions in metres, +x starboard."""
def rooms(q,nav,wall,solid,area,box):
    key='secondRooms'
    nav[key]=[]
    cfg=q.secondClass
    for level,name,title in [('B','smoke','Smoking room'),('C','library','Library')]:
        a,b,w,door=cfg[name]
        def pair(end):
            return [(hand*door,1.48,title+' '+end+(' port' if hand<0 else ' starboard')) for hand in [-1,1]]
        wall(level,a,-w,w,pair('forward'),group=key)
        if level=='C':wall(level,b,-w,w,pair('aft'),group=key)
        else:
            # Separate working doors serve the bar and lavatory beside hatch 4.
            for l,r in [(-w,-door-.43),(-door+.43,door-.43),(door+.43,w)]:
                wall(level,b,l,r,group=key)
            for hand in (-1,1):box('shell','chalk',hand*door,b,2.12,.86,.12,.50)
        for hand in [-1,1]:
            wall(level,w*hand,a,b,axis=True,group=key)
            if level=='C':
                solid('C',175.9,b,*sorted([hand*6,hand*w]),2.71)
        box('shell','chalk',0,(a+b)/2,q.levels[level]+2.55,2*w,b-a,.095)
    a,b,w,door=cfg['saloon']
    low,x=cfg['service']
    z=q.levels['j']
    def deck(start,end,l,r):
        area('j',start,end,l,r)
        box('shell','deck',(l+r)/2,(start+end)/2,z-.13,r-l,end-start,.13)
    deck(a,157.9,-w,w)
    deck(164.6,b,-w,w)
    deck(b,179.65,-2.9,2.9)
    area('j',179.6,181,-2.62,2.62)
    area('j',161.5,164.6,-3,3)
    wall('j',a,-w,w,[(x,1.4,'Saloon service lobby')],group=key)
    wall('j',b,-w,w,[(0,1.72,'After saloon lobby')],group=key)
    wall('j',164.6,-3,3,[(0,1.68,'Forward saloon lobby')],group=key)
    deck(low,a,-4.88,3.88)
    wall('j',low,*q.galley['lobby'],[(x,1.36,'Pantry to service lobby')],group='serviceD')
    wall('j',-4.88,low,a,axis=True)
    # The d side builds the lintel at the medical passage.
    for u,v in [(low,152.67),(153.61,a)]:
        # Keep collision on this side of the seam too.
        wall('j',3.88,u,v,axis=True)
    box('shell','chalk',-.5,(low+a)/2,z+2.68,8.76,a-low,.09)
    for hand in [-1,1]:
        deck(157.9,164.6,*sorted([hand*2.9,hand*w]))
        wall('j',3*hand,157.9,164.6,[(door,1.52,'Dining '+('port' if hand<0 else 'starboard'))],True,key)
        wall('j',hand*w,a,b,axis=True)
        box('shell','chalk',hand*(3+w)/2,(a+b)/2,z+2.68,w-3,b-a,.09)
    for u,v in [(a,157.9),(164.6,179.65)]:
        box('shell','chalk',0,(u+v)/2,z+2.68,6,v-u,.09)
    import returns306
    returns306.build(q,nav,area,solid,box)
    # The stair back divides the forward dining bay from the half landing.
    nav['obstacles'].append(['j',157.82,157.98,-3,3])

from math import pi,cos,sin,ceil
from fittings import Parts

def tables():
    # Two transverse banks. The 1911 capacity is a constraint, not a seating plan.
    for sign in [-1,1]:
        for i,s in enumerate([157,159.36,161.72,164.92,167.27,169.62,171.97,174.32]):
            n=10 if i<3 else 8 if i==3 else 15
            width=n*.706
            # The two shorter tables have end chairs beside the window sills.
            edge=12.06 if n==8 else 12.26
            yield sign,s,sign*(edge-width/2),width,n

def furnish(q,nav,batches,deck,register,sheer):
    from joinery import frame
    def part(name,x,s,level,axis=(1,0)):
        return Parts(batches,'Second.'+name,'after' if s<184 else 'stern',(x,s,deck(x,s,level)),axis)
    def block(level,x,s,w,l):
        nav['obstacles'].append([level,s-l/2,s+l/2,x-w/2,x+w/2])
    for name,lo,hi,x,a,b,w,*other in nav['stairs']:
        if not name.startswith(('Second class','Library ','Aft entrance ')):continue
        rise=q.levels[hi]-q.levels[lo]
        n=ceil(rise/q.maxRiser)
        for j in [-1,1]:
            X=x+j*w/2
            d=part('Handrail',X,a,lo)
            top=deck(X,b,hi)-deck(X,a,lo)
            d.rod('deck',(0,0,.996),(0,a-b,top+.996),.043,True,10)
            for i in range(n+1):
                t=i/n
                z=top*t
                y=(a-b)*t
                radius=.049 if i in (0,n) else .017
                d.rod('deck',(0,y,z),(0,y,z+.98),radius,True)
                for h in [.18,.74]:
                    d.rod('buff',(0,y,z+h),(0,y,z+h+.055),radius*1.42,True)
                if i in (0,n):
                    d.box('deck',0,y,z,.12,.12,.24,True)
                    d.box('deck',0,y,z+.92,.145,.145,.11,True)
                    d.rod('buff',(0,y,z+1.03),(0,y,z+1.115),.052,True)
    # Fixed lift gates. J is the intermediate landing without an A Deck stop.
    for level in ['T','B','C','j','k','l']:
        # Gate, handles and the adjacent inner newels at x ±1.03.
        # Leave both 1.85 m stair axes clear at each served deck.
        block(level,0,161.54,2.21,.24)
        d=part('Lift',0,161.5,level)
        for i in range(-7,8):
            d.box('deck',i*.11,-.035,0,.032,.05,2.07,True)
        for i in range(6):
            for sign in [-1,1]:
                d.rod('buff',(-sign*.77,-.07,.1+i*.29),(sign*.77,-.07,.1+(i+1)*.29),.013,True)
        for j in [-1,1]:
            d.box('deck',j*.84,-.056,0,.12,.14,2.22,True)
            d.rod('buff',(j*.07,-.12,.94),(j*.07,-.12,1.25),.019,True)
        for h in [.09,1.95,2.12]:
            d.box('deck',0,-.055,h,1.8,.12,.085,True)
    for sign,s,x,w,n in tables():
        d=part('LongTable',x,s,'j')
        block('j',x,s,w,1.86)
        d.box('deck',0,0,.715,w,.86,.057,True)
        for j in [-1,1]:
            d.box('deck',0,j*.376,.616,w,.052,.106,True)
            for i in range(n):
                u=w*((i+.5)/n-.5)
                d.rod('chalk',(u,j*.265,.773),(u,j*.265,.79),.107,True,12)
                d.rod('glass',(u+.17,j*.148,.773),(u+.17,j*.148,.877),.035,True)
        for i in range(4):
            u=w*(i/3-.5)*.9
            d.rod('deck',(u,0,0),(u,0,.716),.082,True)
            d.box('deck',u,0,.012,.18,.61,.085,True)
        if n==8:
            block('j',x+sign*(w/2+.38),s,.556,.48)
            d.rod('chalk',(sign*(w/2-.148),0,.773),(sign*(w/2-.148),0,.79),.107,True,12)
            d.rod('glass',(sign*(w/2-.345),sign*.095,.773),(sign*(w/2-.345),sign*.095,.877),.035,True)
    for hand,key in [(-1,'port'),(1,'starboard')]:
        for s,z,w in register[key]['ports']:
            if 154.9<s<175.76 and -4.6<z<-4:
                d=part('DiningLight',hand*12.88,s,'j',(0,-hand))
                d.origin.z=sheer(s)+z-.61
                frame(d,w,1.22,False,2)
        for level,room in [('B','smoke'),('C','library')]:
            a,b,r,_=q.secondClass[room]
            for i in range(6):
                s=a+1.04+i*1.69
                d=part('PictureWindow',hand*(r-.063),s,level,(0,-hand))
                d.origin.z+=.79
                frame(d,1.16,1.35,level=='C',3)
            for i in range(7):
                s=a+.195+i*1.69
                d=part('Panelling',hand*(r-.084),s,level)
                d.box('deck',0,0,0,.085,.115,2.51,True)
                for h in [.08,.65,2.32]:
                    d.box('deck',0,-.63 if i<6 else 0,h,.095,1.69 if i<6 else .55,.064,True)
            for x in [1.79,6.18]:
                for s in ([166.95,172.95] if level=='B' else [168.11,173.34]):
                    X=hand*x
                    d=part('WritingTable' if level=='C' else 'CardTable',X,s,level)
                    block(level,X,s,1.24,2.18)
                    d.box('deck',0,0,.719,1.14,.74,.055,True)
                    for edge in [-1,1]:
                        d.box('buff',0,edge*.34,.671,1.11,.048,.05,True)
                        if level=='C':
                            d.box('chalk',.12*edge,0,.778,.223,.31,.036,True)
                        else:
                            d.rod('buff',(.31*edge,0,.774),(.31*edge,0,.806),.086,True,12)
                    for j in [-1,1]:
                        for k in [-1,1]:
                            d.box('deck',j*.48,k*.29,0,.062,.062,.73,True)
                        d.box('deck',0,j*.77,.32,.64,.56,.15,True)
                        d.box('deck',0,j*1.02,.44,.64,.105,.5,True)
                        d.box('iron',0,j*.74,.465,.54,.46,.058,True)
                        d.box('iron',0,j*.963,.52,.54,.036,.36,True)
                        for k in [-1,1]:
                            d.rod('deck',(k*.26,j*.51,.63),(k*.26,j*1.02,.71),.034,True)
                            d.rod('deck',(k*.26,j*1.02,.93),(k*.26,j*1.02,1.00),.035,True)
                        for k in [-1,1]:
                            d.box('deck',k*.31,j*.79,.42,.075,.54,.245,True)
                            for m in [-1,1]:d.box('deck',k*.26,j*.77+m*.21,0,.064,.064,.36,True)
            for s in [168.72,171.31]:
                X=hand*2.88
                d=part('Pillar',X,s,level)
                block(level,X,s,.31,.31)
                for h,H,radius in [(0,.2,.16),(.2,2.06,.092),(2.26,.19,.14),(2.45,.11,.21)]:
                    d.rod('chalk' if level=='C' else 'deck',(0,0,h),(0,0,h+H),radius,True,12)
        for s in [156,163.24,166.09,170.8,175.48]:
            for X in [hand*7.42,hand*11.1]:
                d=part('SaloonPost',X,s,'j')
                block('j',X,s,.22,.22)
                d.rod('deck',(0,0,0),(0,0,2.61),.076,True)
                for h in [.08,2.36,2.53]:d.box('deck',0,0,h,.225,.225,.12,True)
    # Raised panels on transverse walls. Stop every rail at a real opening.
    def panels(level,s,left,right,facing):
        count=ceil((right-left)/1.16)
        w=(right-left)/count
        for i in range(count):
            d=part('Dado',left+w*(i+.5),s+facing*.066,level)
            for z,h in [(.035,.116),(.803,.073),(2.29,.114),(2.44,.045)]:
                d.box('deck',0,0,z,w,.069,h,True)
            for z,height in [(.22,.5),(.983,1.17)]:
                for k in [-1,1]:d.box('deck',k*(w/2-.106),0,z,.034,.038,height,True)
                for h in [z,z+height]:d.box('deck',0,0,h,w-.18,.038,.028,True)
            d.box('deck',-w/2,0,0,.086,.087,2.48,True)
    for level,key in [('B','smoke'),('C','library')]:
        a,b,r,x=q.secondClass[key]
        for s,facing in [(a,1),(b,-1)]:
            edge=6 if level=='C' and s==b else r
            intervals=[(-edge,-x-.88),(-x+.88,x-.88),(x+.88,edge)]
            if level=='B' and s==b:intervals=[(-edge,-x-.48),(-x+.48,x-.48),(x+.48,edge)]
            for l,u in intervals:panels(level,s,l,u,facing)
        for i in range(4):
            s=a+1.06+2.78*i
            d=part('Ceiling',0,s,level)
            d.box('chalk',0,0,2.387,2*r,.21,.175,True)
            d.box('deck',0,0,2.372,2*r,.227,.025,True)
    for side in [-1,1]:
        for s in [164.6,176.03]:
            l,r=sorted([side*1.03,side*(3 if s<170 else 12.9)])
            panels('j',s,l,r,1 if s<170 else -1)
        for s in [156,163.24,166.09,170.8,175.48]:
            d=part('DiningBeam',side*8,s,'j')
            d.box('deck',0,0,2.55,9.95,.17,.175,True)
    # Panel the blind return at the after stair, separate from the lift gates.
    for level in ['j','k','l','n']:
        panels(level,183.18,-.86,.86,-1)
    for level in ['B','C','j','k','l','n']:
        aft=level in ['j','k','l','n']
        for hand in [-1,1]:
            d=part('LandingNewel',hand*.94,183.18 if aft else 161.5,level)
            for h,r,H in [(.01,.081,.21),(.22,.054,.68),(.9,.079,.112),(1.015,.049,.097)]:
                d.rod('deck',(0,0,h),(0,0,h+H),r,True,10)
            d.rod('buff',(0,0,1.105),(0,0,1.149),.055,True,12)
    # Keep the starboard medical approach clear.
    for x in [-4.39]:
        d=part('ServiceDresser',x,153.06,'j')
        block('j',x,153.06,.76,2.28)
        for h in [.18,.89,1.39,1.88]:
            d.box('deck',0,0,h,.76,2.28,.059,True)
            for y in [-.76,-.38,0,.38,.76]:
                for i in range(4):
                    H=h+.059+i*.023
                    d.rod('chalk',(0,y,H),(0,y,H+.022),.135,True,12)
        for y in [-1.11,1.11]:d.box('deck',0,y,0,.74,.056,2.03,True)
    panels('j',157.9,-2.92,2.92,-1)
    for level in ['B','C']:
        for hand in [-1,1]:
            x=(q.secondClass['smoke' if level=='B' else 'library'][2]-.35)*hand
            d=part('Settee',x,170.1,level)
            block(level,x,170.1,.62,2.75)
            d.box('deck',0,0,.09,.56,2.7,.29,True)
            for y in [-.87,0,.87]:
                d.box('iron',0,y,.38,.56,.848,.116,True)
                d.box('iron',hand*.22,y,.495,.12,.848,.524,True)
            for y in [-1.33,1.33]:d.box('deck',0,y,.33,.56,.09,.36,True)
    # Library forward bookcase, clear of the paired door reveals.
    s=q.secondClass['library'][0]+.32
    block('C',0,s,5.16,.54)
    d=part('Bookcase',0,s,'C')
    d.box('deck',0,.20,0,5.16,.08,2.36,True)
    for i in range(7):d.box('deck',(i-3)*.843,0,0,.065,.464,2.35,True)
    for i in range(7):
        h=.23+i*.344
        d.box('deck',0,0,h,5.18,.48,.05,True)
        if i==6:continue
        for j in range(6):
            for k in range(11):
                x=(j-2.5)*.843+(k-5)*.067
                d.box(['buff','iron','deck','chalk'][(k+j*3+i)%4],x,-.083,h+.05,.062,.238,.197+.015*((i+j+k)%6),True)

def seats(deck,scene,objects,materials):
    import bpy
    data={}
    d=Parts(data,'SwivelChair','shell',(0,0,0))
    for z,h,r in [(0,.06,.172),(.06,.33,.053),(.39,.078,.225)]:
        d.rod('deck',(0,0,z),(0,0,z+h),r,n=14)
    for i in range(-3,4):
        t=i*.34
        d.rod('deck',(.204*cos(t),.204*sin(t),.45),(.24*cos(t),.24*sin(t),.877),.016,n=6)
    d.pipe('deck',[(.24*cos(i*.34),.24*sin(i*.34),.877) for i in range(-3,4)],.032,n=7)
    mesh=bpy.data.meshes.new('SwivelChair')
    verts,faces=data[('shell','deck','SwivelChair')]
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    mesh.materials.append(materials['deck'])
    def add(x,s,angle):
        o=bpy.data.objects.new('SwivelChair',mesh)
        o.location=(x,-s,deck(x,s,'j'))
        o.rotation_euler.z=angle
        scene.collection.objects.link(o)
        objects.append(o)
    for sign,s,x,w,n in tables():
        for j in [-1,1]:
            # Keep the rail inside the 930 mm half-depth of the group.
            # On the forward side of the first row it must also clear the posts.
            offset=.580 if s==157 and j==1 else .650
            for i in range(n):add(x+w*((i+.5)/n-.5),s-j*offset,j*pi/2)
        if n==8:add(x+sign*(w/2+.38),s,0 if sign>0 else pi)
