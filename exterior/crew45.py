"""Under the forecastle, exhibit 14b. Stations are negative forward of the break."""
from doors29 import leaves
from fittings import Parts
from joinery import door
from break616 import FACE,GATE,HEAD as WARD,BEND,AXIS as AXIS616,front

FOOT,HEAD,AXIS,SPAN=-10.57,-8.24,5.10,1.10
ENTRY=3.59
LANE=3.36  # Avoid a half-decimetre tie in the route atlas.
INNER=2.32
OUTER=4.315
END=-18.55
HATCH=-15.65
# ID, use, name, forward, aft, port and starboard. Side strips end inside the shell.
ROOMS=[
 (2,'S','Chain handling and forepeak return',-25,END,-14,14),
 (3,'P','Seamen’s mess',HATCH,-8.55,-9.16,-OUTER),
 (4,'S','Crew galley',-8.55,-6.46,-10.05,-OUTER),
 (5,'P','Firemen’s mess',-13.55,-6.46,OUTER,9.55),
 (7,'R','Third-class port entrance',-6.46,0,-7.325,-OUTER),
 (8,'S','Galley store',-4.84,WARD,-INNER,0),
 (9,'R','Third-class starboard entrance',-6.46,0,OUTER,7.325),
 (10,'P','Firemen’s mess return',-6.46,0,7.325,9.55),
 (335,'S','Crew galley return',-6.46,-2.55,-10.05,-7.325),
 (360,'V','No. 1 hatch trunk',HATCH,-11.85,-INNER,INNER),
 (361,'R','Port crew passage',END,GATE,-OUTER,-INNER),
 (362,'R','Starboard crew passage',END,GATE,INNER,OUTER),
 (363,'S','Port crew hospital',WARD,FACE,-INNER,0),
 (364,'S','Starboard crew hospital',WARD,FACE,0,INNER),
 (365,'S','Crew surgery',-6.48,WARD,0,INNER),
 (366,'V','Crew stair enclosure',-6.48,-4.84,-INNER,0),
 (367,'V','Forward fan casing',-9.42,-6.48,-INNER,INNER),
 (368,'S','Carpenter’s shop',-11.85,-9.42,-INNER,INNER),
 (369,'C','Deck hands’ cabin',END,HATCH,-8.33,-OUTER),
 (370,'P','Greasers’ mess',HATCH,-13.55,OUTER,9.16),
 (371,'C','Lamp trimmer and storekeeper',END,HATCH,OUTER,8.33),
 (372,'R','Crew passage around No. 1',END,HATCH,-INNER,INNER)]
# Old marker, adjacent volumes, station. Openings onto each passage.
DOORS=[(1049,361,3,-11.42),(1050,361,4,-7.27),(1051,362,5,-7.27),
       (1052,361,8,-3.97),(1053,362,364,-2.39),(0,361,363,-2.39),
       (0,362,365,-4.22),(0,361,368,-10.52),(0,361,369,-17.26),
       (0,362,370,-14.45),(0,362,371,-17.26)]


def stairs(nav):
    for hand in (-1,1):
        nav['stairs'].append(['Crew mess stair','U','L',hand*AXIS,FOOT,HEAD,SPAN])


def build(q,nav,batches,deck,box):
    z=q.levels['L']
    nav['crew45']=ROOMS
    links=nav['crewLinks']=[]
    walks=nav['crewWalks']=[]
    fits=nav['crewFit']=[]
    front(nav,batches,deck,box,z,INNER,OUTER,AXIS616)
    def solid(a,b,l,r,h=0):
        if not h:nav['obstacles'].append(['L',a,b,l,r])
        box('shell','chalk',(l+r)/2,(a+b)/2,z+h,r-l,b-a,2.70-h)
    def wall(x,a,b,holes=()):
        for s in sorted(holes):
            solid(a,s-.45,x-.045,x+.045)
            solid(s-.45,s+.45,x-.045,x+.045,2.09)
            a=s+.45
        solid(a,b,x-.045,x+.045)
    def cross(s,l,r):solid(s-.045,s+.045,l,r)
    def leaf(x,s,label,turn,axis=(0,1)):
        d=Parts(batches,'CrewLeaf','bow',(x,s,deck(x,s,'L')),axis)
        if s>-4.5:d.crew616=turn
        door(d,.86,2.02)
        leaves[-1].update(label=label,kind='public',level='L',turn=turn)
    names={i:name for i,_,name,*_ in ROOMS}
    for i,k,name,a,b,l,r in ROOMS:
        if i in [2,7,9] or k=='V':continue
        nav['areas'].append(['L',a,b,l,r])
        # Cut only the two C stair openings. The D spiral stays within its trunk.
        cuts=sorted(set([a,b]+[s for s in (FOOT,HEAD) if a<s<b]))
        for u,v in zip(cuts,cuts[1:]):
            left,right=l,r
            if FOOT<=u and v<=HEAD and i in (3,4,5):
                if i==5:left=AXIS+SPAN/2
                else:right=-AXIS-SPAN/2
            box('shell','deck',(left+right)/2,(u+v)/2,z-.11,right-left,v-u,.11)
    for hand,p in [(-1,361),(1,362)]:
        x=hand*ENTRY
        leaf(hand*AXIS616,GATE,names[p],hand,(-hand,0))
        links.append([0,p,11,GATE,hand*AXIS616,.9])
        walks.append([[hand*4.05,5.93,'W'],[x,5.93,'W'],[x,1,'W'],[x,-.40,'L'],
                      [hand*AXIS616,-.40,'L'],[hand*AXIS616,-2.39,'L'],[hand*LANE,-2.39,'L'],[hand*LANE,-16.38,'L'],[0,-16.38,'L']])
        walks.append([[0,-16.38,'L'],[hand*LANE,-16.38,'L'],[hand*LANE,-17.26,'L']])
        # The original third-class bulkheads were only bounded by gaps in
        # the walking surface. The crew rooms now meet them on three sides.
        for u in (hand*OUTER,hand*7.325):
            nav['obstacles'].append(['L',-6.46,0,u-.045,u+.045])
        nav['obstacles'].append(['L',-6.508,-6.412,*sorted([hand*OUTER,hand*7.325])])
        links.append([0,p,372,-16.38,hand*INNER,2.9])
        for side in [-1,1]:
            u=hand*(OUTER if side==1 else INNER)
            holes=[]
            for old,c,i,s in DOORS:
                if c!=p or (i in (3,4,5,369,370,371))!=(side==1):continue
                holes.append(s)
                hinge=-1 if i in (4,5) else 1
                leaf(u,s,names[i],side*hand*hinge,(0,hinge))
                links.append([old,c,i,s,u,.9])
                walks.append([[hand*LANE,s,'L'],[u+side*hand*1.04,s,'L']])
            if side<0:wall(u,-11.85,FACE-BEND,holes)  # grating528 keeps the passage sides clear
            else:wall(u,END,-6.46,holes)
    # The windlass room bulkhead is in ends46.
    cross(HATCH,-9.16,-OUTER)
    cross(HATCH,OUTER,9.16)
    cross(-8.55,-10.05,-AXIS-SPAN/2)
    for hand in (-1,1):
        x=hand*AXIS
        wall(hand*(AXIS+SPAN/2+.05),FOOT,HEAD)
        # Solid return behind the opening. Keep the D exit clear beneath it.
        cross(FOOT,*sorted((hand*OUTER,hand*(AXIS+SPAN/2))))
        lo,hi=sorted([hand*2.16,hand*5.94])
        nav['areas'].append(['U',-11.72,FOOT,lo-.075,hi+.075])
        nav['obstacles'].extend([
            ['U',-11.72,HEAD,hand*5.94-.03,hand*5.94+.03],
            ['U',FOOT-.0225,FOOT+.0225,hand*3.35-1.19,hand*3.35+1.19]])
        Z=q.levels['U']
        # watch47 builds the forward partition with operable watch doors.
        box('shell','deck',(lo+hi)/2,(FOOT-11.72)/2,Z-.085,hi-lo,FOOT+11.72,.085)
        box('shell','chalk',hand*5.94,(HEAD-11.72)/2,Z,.055,HEAD+11.72,2.96)
        box('shell','chalk',hand*3.35,FOOT,Z,2.38,.045,2.96)
        walks.append([[hand*LANE,-7.27,'L'],[x,-7.27,'L'],[x,q.crew37['landing'],'U'],
                      [0,q.crew37['landing'],'U']])
    cross(-13.55,OUTER,9.55)
    wall(-10.05,-8.55,-2.55)
    wall(-9.16,HATCH,-8.55)
    wall(9.55,-13.55,0)
    wall(9.16,HATCH,-13.55)
    for x in (-8.33,8.33):wall(x,END,HATCH)
    for s in [-11.85,-9.42,-6.48,WARD]:cross(s,-INNER,INNER)
    cross(-4.84,-INNER,0)
    wall(0,-6.48,FACE-.045)
    links.extend([[1088,4,335,-6.46,-8.14,2.725],[0,5,10,-6.46,8.17,2.225]])
    walks.extend([[[-5.355,-7.27,'L'],[-8.12,-7.27,'L'],[-8.12,-3.42,'L']],
                  [[5.355,-7.27,'L'],[8.16,-7.27,'L'],[8.16,-1.22,'L']]])
    def item(name,x,s,w,h,height=.77):
        fits.append([name,x,s,w,h])
        nav['obstacles'].append(['L',s-h/2,s+h/2,x-w/2,x+w/2])
        def plank(u,v,b,W,H,t,m='deck'):
            box('bow',m,x+u,s+v,z+b,W,H,t)
        if name in ('Rack','Bread locker'):
            for j in range(5):plank(0,0,.14+.4*j,w,h,.045)
            for j in (-1,1):plank(0,j*(h/2-.03),0,w,.055,1.98)
        elif name=='Range':
            plank(0,0,.1,w,h,.82,'iron')
            for j in (-1,1):
                for k in (-1,0,1):plank(j*.2,k*.48,.92,.33,.35,.024,'port')
            plank(0,0,1.97,w+.1,h+.1,.15,'iron')
            for k in (-1,0,1):
                plank(w/2,k*.49,.21,.06,.42,.45,'port')
                plank(w/2+.05,k*.49,.56,.06,.24,.038,'buff')
            plank(-.24,0,2.12,.34,.38,.54,'iron')
        else:
            plank(0,0,height-.06,w,h,.06)
            for j in (-1,1):
                for k in (-1,1):plank(j*(w/2-.06),k*(h/2-.06),0,.07,.07,height)
            if name in ('Bench','Table'):
                if h>w:plank(0,0,.16,.075,h-.18,.064)
                else:plank(0,0,.16,w-.18,.075,.064)
                for j in (-1,1):
                    plank(0,j*(h/2-.065),height-.145,w-.06,.05,.085)
            if name=='Berth':
                plank(0,0,height,w-.05,h-.05,.13,'chalk')
                plank(0,-h/2+.26,height+.13,w-.15,.37,.09,'chalk')
                for k in (-1,1):plank(0,k*(h/2-.035),height,w,.055,.32)
    for hand in [-1,1]:
        item('Berth',hand*.57,(WARD+FACE)/2,.8,1.97,.47)
        for x in (6.37,7.64):item('Berth',hand*x,-17.09,.79,1.97,.47)
        station=-13.02 if hand<0 else -11.04
        for dx in (-.86,.86):item('Bench',hand*(6.66+dx),station,.33,3.32,.45)
        item('Table',hand*6.66,station,.83,3.45)
    item('Range',-9.43,-5.21,.87,1.61)
    item('Galley bench',-9.48,-7.42,.66,1.65)
    item('Rack',-9.59,-3.29,.48,1.13)
    item('Rack',-8.7,-12.47,.44,3.55)
    item('Bread locker',-4.65,-13.72,.44,2.56)
    item('Table',7.29,-14.68,1.9,.64)
    item('Bench',7.29,-15.32,1.8,.27,.45)
    item('Rack',-.4,-3.99,.48,1.38)
    item('Work bench',1.81,-10.63,.71,1.93)
    item('Rack',.46,-5.87,.52,.88)
    item('Examination table',.57,-4.32,.75,1.93)
    item('Rack',9.14,-2.24,.49,3.28)
