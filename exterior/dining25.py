"""Shipbuilder fig. 76 comparative seating. u in the 1000px plate, not a table number."""
from math import pi,cos,sin,atan2
from dataclasses import dataclass

@dataclass
class Table:
    key:str
    row:str
    u:float
    x:float
    s:float
    kind:str
    w:float
    length:float
    chairs:list  # deck offsets dx, ds and back direction in Blender

    def bounds(self):
        # A chair extends 0.27 m past its centre at the crest.
        return [self.s+min(y for x,y,a in self.chairs)-.275,
                self.s+max(y for x,y,a in self.chairs)+.275,
                self.x+min(x for x,y,a in self.chairs)-.275,
                self.x+max(x for x,y,a in self.chairs)+.275]

def setting(n,kind,hand):
    if kind=='round':
        return 1.34,1.34,[(.895*cos(i*pi/4),-.895*sin(i*pi/4),i*pi/4) for i in range(8)]
    if kind=='oval':
        length=2.54 if n==12 else 2.04
        seats=[]
        for j in (-1,1):
            seats.append((0,j*(length/2+.215),-j*pi/2))
            m=n//2-1
            for i in range(m):
                y=(i-(m-1)/2)*.535
                x=j*(.88-.21*(2*y/length)**2)
                seats.append((x,y,atan2(-y*.42,x)))
        return 1.36,length,seats
    if n==2:return .51,.7,[(0,j*.563,-j*pi/2) for j in (-1,1)]
    # The plate has pairs on opposite faces and single end chairs on some tables.
    w,L=1.09,(1.1 if n==8 else .78)
    seats=[]
    for j in (-1,1):
        for x in [-.274,.274]:seats.append((x,j*(L/2+.209),-j*pi/2))
        if n==8 or n==6 or n==5 and j==hand:
            for y in ([-.275,.275] if n==8 else [0]):seats.append((j*(w/2+.21),y,0 if j>0 else pi))
    return w,L,seats

# Study 279. Preserve drawing columns and place settings. The chairs are
# shown tucked under the table edge for inspection, without occupants.
def fit(row,i,s,x,chairs):
    if row=='outer':
        s+={2:-.12,4:.09,7:.25,9:-.20,10:-.03,11:.03,12:-.12,14:.20}.get(i,0)
        if len(chairs)>2:
            chairs=[(u-(.09 if u>0 else -.09) if abs(u)>.7 else u,
                     v-(.11 if v>0 else -.11) if v else v,a) for u,v,a in chairs]
    elif row=='aisle':
        s+={6:.37,8:-.37,10:.07}.get(i,0)
        if i==6:x+=.05
        if i in (11,12):x-=.11
        chairs=[(u-(.035 if u>0 else -.035) if abs(u)>.7 else u,
                 v-(.09 if v>0 else -.09) if abs(v)>.45 else v,a) for u,v,a in chairs]
    elif row=='bay':
        if i==3:
            chairs=[(u,v-(.14 if v>0 else -.14) if abs(v)>1 else v,a) for u,v,a in chairs]
        if i==5:s+=.26
    elif row=='screen inner' and i in (1,4):
        x+=.06
    return s,x,chairs

def schedule(p):
    start,end,_=p['dining']
    def at(u):return end-(u-34)*(end-start)/640
    for hand,side in [(-1,'P'),(1,'S')]:
        for row,x,columns,counts in [
            ('wall',12.78,[57,236,298,416,478,653],[2]*6),
            ('outer',11.27,[52,93,145,198,242,272,298,354,411,440,471,509,562,618,661],
                [4,5,6,6,4,4,5,6,5,4,4,6,6,5,2]),
            ('bay',9.40,[107,170,355,538,602,658],[8,8,10,8,8,4]),
            ('screen outer',9.86,[227,282,427,483],[2]*4),
            ('screen inner',8.94,[227,282,427,483],[2]*4),
            ('aisle',7.21,[63,118,150,195,254,309,355,402,460,514,560,593,648],
                [8,4,4,8,6,8,4,8,6,8,4,4,8]),
            ('inboard',2.41,[254,304,355,404,457,507],[4,5,2,5,5,4])]:
            assert len(columns)==len(counts)
            for i,(u,n) in enumerate(zip(columns,counts)):
                kind=('oval' if n==10 else 'round') if row=='bay' and n>=8 else 'rectangle'
                s=at(u)
                if row=='inboard':s=96.25-(u-254)*.056
                X=x
                if row=='outer':
                    X=11.67 if n==6 else 11.42
                    # Keep the comparative source pixel u in the register.
                    # Fit the two ends to the finished panel faces (study 262).
                    s=at({52:55,242:235,272:274,298:309,411:402,440:436,471:474,509:511,661:654}.get(u,u))
                if row=='aisle' and u==118:s+=.095
                if row=='bay' and n==4:s=74.49
                w,length,chairs=setting(n,kind,hand)
                s,X,chairs=fit(row,i+1,s,X,chairs)
                yield Table(f'{side}-{row.replace(" ","-")}-{i+1:02}',row,u,hand*X,s,kind,w,length,chairs)
    for i,(u,s,n) in enumerate([(226,96.83,4),(280,94.14,4),(355,90.4,12),(431,86.34,4),(490,83.14,6)]):
        kind='oval' if n==12 else 'rectangle'
        yield Table(f'C-{i+1:02}','centre',u,0,s,kind,*setting(n,kind,1))

def dividers(p):
    start,end,_=p['dining']
    return [end-(u-34)*(end-start)/640 for u in (255,455)]

def furnish(p,batches,deck):
    from fittings import Parts
    for t in schedule(p):
        d=Parts(batches,'Dining25','amidships',(t.x,t.s,deck(t.x,t.s,'d')))
        for sign in ([-1,1] if t.kind=='oval' else [0]):
            y=sign*t.length*.23
            for z,h,r in [(0,.04,.236),(.04,.084,.124),(.124,.492,.063),(.616,.08,.116),(.696,.022,.175)]:
                d.rod('deck',(0,y,z),(0,y,z+h),r,True,10)
        if t.kind=='rectangle':
            for z,h,inset in [(.65,.068,.095),(.718,.046,0)]:
                d.box('deck',0,0,z,t.w-inset,t.length-inset,h,True)
        else:
            d.sweep('deck',[[(t.w*.5*cos(i*pi/16),t.length*.5*sin(i*pi/16),z)
                             for i in range(32)] for z in (.718,.764)],True)
        # Pull the settings farther in around the curved shoulders.
        inset=.43 if t.kind=='oval' else .357
        # Retain the original cover positions independent of chair setback.
        _,_,places=setting(len(t.chairs),t.kind,1 if t.x>=0 else -1)
        for x,s,a in places:
            X=x-inset*cos(a)
            Y=-s-inset*sin(a)
            for z,r,h in [(.764,.112,.012),(.776,.087,.006)]:
                d.rod('chalk',(X,Y,z),(X,Y,z+h),r,True,12)
            u,v=X-.14*sin(a),Y+.14*cos(a)
            d.rod('glass',(u,v,.764),(u,v,.861),.029,True)
            for j in [-1,1]:
                d.girder('iron',(X+j*.122*sin(a),Y-j*.122*cos(a),.771),
                         (X+j*.122*sin(a)+.095*cos(a),Y-j*.122*cos(a)+.095*sin(a),.771),.012,.012,True)
    for side in [-1,1]:
        for s in dividers(p):
            d=Parts(batches,'SaloonBay','amidships',(side*9.4,s,deck(side*9.4,s,'d')))
            d.box('chalk',0,0,0,.076,5.24,1.18,True)
            for h in [.095,.86,1.18]:
                d.box('deck',0,0,h,.132,5.33,.056,True)
            for i in range(-3,4):
                d.box('chalk',0,i*.862,0,.145,.083,1.24,True)
            for j in [-1,1]:
                d.box('deck',0,j*2.62,0,.16,.16,1.32,True)
                d.rod('buff',(0,j*2.62,1.32),(0,j*2.62,1.41),.074,True)


def armchair(d):
    """D only. Olympic comparison and fitted clearances in study 279."""
    d.box('deck',0,0,.40,.427,.439,.066)
    for hand in (-1,1):
        # Turned legs continue through the seat to the arm and back.
        for end in (-1,1):
            rows=[]
            profile=[(-.005,.022),(.095,.014),(.18,.027),(.40,.019)]
            if end<0:profile.extend([(.53,.025),(.614,.016)])
            else:profile.append((.674,.018))
            for z,r in profile:
                x=end*(.175 if z<.46 else .195)
                rows.append([(x+i*r,.187*hand+j*r,z)
                             for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]])
            d.sweep('deck',rows)
        d.box('deck',0,.187*hand,.119,.35,.029,.03)
        # Rolled nose below the apron, concave rail rising to the back.
        d.sweep('deck',[[(x,.187*hand+i*r,z+j*r)
                         for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                        for x,z,r in [(-.212,.61,.027),(-.164,.615,.019),
                                      (.016,.602,.016),(.21,.681,.021)]])
    d.box('deck',0,0,.119,.029,.374,.03)
    # Scalloped upholstered back with a raised middle and low shoulders.
    outline=[(-.188,.621),(.188,.621),(.207,.856),(.19,.877),(.133,.859),
             (.073,.88),(0,.898),(-.073,.88),(-.133,.859),(-.19,.877),(-.207,.856)]
    d.sweep('deck',[[(x+.15*(z-.621),y,z) for y,z in outline] for x in (.17,.212)])
