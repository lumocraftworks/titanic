"""Outboard D pantry returns. See studies 47 and 254 for controls."""

OUT=13.34
DIV=10.62
# Hand, number, name, forward, aft and door station. Positive starboard.
ROOMS=[(-1,73,'Wine steward',109.33,111.78,110.56),
       (1,74,'First-class saloon bar',109.09,112.74,110.92),
       (-1,75,'Salad pantry',122.67,124.51,123.55),
       (1,76,'Glass pantry',121.63,124.51,123.05)]
PASSES=(109.0,116.25)

def rooms(q,nav,slab,block):
    a,b=q.galley['bands'][:2]
    front=q.passenger['dining'][1]
    w=q.galley['width']
    nav['pantryRooms']=ROOMS
    nav['pantryEdges']=[]
    paths=nav['pantryWalks']=[]
    for hand in (-1,1):
        def span(l,r):return sorted((hand*l,hand*r))
        def path(*points):paths.append([[hand*x,s,'d'] for x,s in points])
        def wall(x,u,v):block(*span(x-.05,x+.05),u,v)
        def cut(x,u,v,s,r):
            wall(x,u,s-r)
            wall(x,s+r,v)
            block(*span(x-.05,x+.05),s-r,s+r,.57,2.15,'chalk',False)
        slab(front,b,*span(w,OUT))
        wall(OUT,front,b)
        block(*span(w,OUT),b-.05,b+.05)
        for u,v,s in [(front,a,PASSES[0]),(a,b,PASSES[1])]:
            cut(w,u,v,s,.68)
            nav['pantryEdges'].append([hand*w,s])
            path((q.galley['saloonDoor'],105),(q.galley['saloonDoor'],s),(9.51,s))
        path((9.51,PASSES[0]),(9.51,123.55))
        path((9.51,116.25),(11.68,116.25))
        for side,num,name,u,v,s in ROOMS:
            if side!=hand:continue
            cut(DIV,u,v,s,.46)
            # The forward pair stands clear of the saloon back wall.
            # At the after end the common galley wall already closes both shops.
            for edge in (u,v):
                if edge!=b:
                    block(*span(DIV,OUT),edge-.05,edge+.05)
            path((9.51,s),(11.68,s))

def fit(nav,part,table):
    from detail33 import turn
    from joinery import door
    from doors29 import leaves
    for hand,num,name,u,v,s in ROOMS:
        # Use the galley datum throughout the taper and bind each leaf separately.
        d=part('PantryDoor',hand*DIV,s,axis=(0,hand))
        d.name='PantryLeaf'
        door(d,.88,2.04)
        leaves[-1].update(label=name,level='d',turn=1,kind='public')
        length=v-u-.36
        p=table(hand*12.86,(u+v)/2,.67,length,'PantryDresser')
        # Leave both tiers of D side lights clear above continuous counters.
        # Use the gap between the lights for the two bottle racks.
        if num in (73,74):
            start=110.64
            stop=v-.18 if num==73 else 112.15-.34
            centre=(u+v-start-stop)/2  # positive local Y points forward
            length=stop-start
        else:centre=0
        for j in (-1,1):p.box('deck',0,centre+j*(length/2-.045),.9,.61,.064,1.27,True)
        for h in (1.45,2.1):
            p.box('deck',0,centre,h,.6,length,.045,True)
            p.rod('buff',(-hand*.28,centre-length/2,h+.104),(-hand*.28,centre+length/2,h+.104),.013,True)
        count=int((length-.25)/.32)
        for j in range(count):
            y=centre+(j-(count-1)/2)*.32
            for h in (.904,1.495):
                if num in (73,74):
                    turn(p,'port',0,y,[(h,.059),(h+.22,.059),(h+.27,.024),(h+.36,.024)],12)
                    turn(p,'buff',0,y,[(h+.34,.029),(h+.374,.029)],12)
                elif num==75:
                    turn(p,'chalk',0,y,[(h,.07),(h+.1,.145),(h+.12,.145),(h+.12,.131),(h+.02,.069)],16)
                else:
                    turn(p,'chalk',0,y,[(h,.045),(h+.015,.045),(h+.02,.01),(h+.09,.01),
                         (h+.13,.051),(h+.2,.044),(h+.2,.038),(h+.14,.04),(h+.11,.01)],12)
    for hand in (-1,1):
        for s in (114.48,118.25):
            p=table(hand*12.06,s,2.01,.86,'PlateBench')
            for i in range(-2,3):
                for j in range(5):
                    z=.904+j*.023
                    p.rod('chalk',(i*.36,0,z),(i*.36,0,z+.021),.151,True,20)
