"""D Deck, two aft cabin rows and baths. Labels are local study IDs only."""
from branches308 import BRANCHES
from math import pi,tau,cos,sin

# Side branches own their 100 mm walls and the longitudinal alley lining.
MID=191.98
END=198.96
L=10.96
LAST=10.39
HALF=.04
def banks():
    for k in (-1,1):
        _,b,c=(row for row in BRANCHES if row.hand==k)
        yield k,b,c

def title(k,key):
    return 'Second-class '+('bath' if key in ('3D','3E') else 'cabin')+' · '+('port' if k<0 else 'starboard')+' '+key

def doors():
    for k,b,c in banks():
        for row,d,face,station in [('2',b,'fore',b.b-.05),('3',c,'aft',c.a+.05)]:
            for code,x in [('A',5.55),('B',7.75),('C',10.00)]:
                yield title(k,row+code),k,k*x,station,face,k
        yield title(k,'M'),k,k*4.25,MID,'alley',1
        # Study 376. The printed swings lie nearer the next partition.
        # Preserve the handle sweep at the head of the inner stack.
        for code,x in [('3D',5.55),('3E',7.51),('3F',9.37)]:
            yield title(k,code),k,k*x,c.b-.05,'fore',k

# Each B room continues in a short return behind the end wall of C.
def rooms():
    for k,b,c in banks():
        a,t=b.b,c.a
        yield k,'2A',a,190.81,4.30,6.51
        yield k,'M',190.89,193.07,4.30,6.51
        yield k,'3A',193.15,t,4.30,6.51
        yield k,'2B',a,MID-HALF,6.59,8.75
        yield k,'2B',191.07,MID-HALF,8.75,L
        yield k,'3B',MID+HALF,t,6.59,8.75
        yield k,'3B',MID+HALF,193.01,8.75,L
        yield k,'2C',a,190.99,8.83,L
        yield k,'3C',193.09,t,8.83,L
        yield k,'3D',c.b,END-.08,4.30,6.17
        yield k,'3E',c.b,END-.08,6.25,8.13
        yield k,'3F',c.b,END-.08,8.21,LAST

def build(q,nav,area,solid,box):
    nav['rooms365']=[]
    nav['fit365']=[]
    nav['starts365']=[]
    nav['routes365']=[]
    def span(u,v):return sorted((k*u,k*v))
    def wall(u,v,l,r):
        solid('j',u,v,*span(l,r),2.68)
    for k,b,c in banks():
        a,t=b.b,c.a
        for u,v,x in [(a,t,L),(c.b,END,LAST)]:
            area('j',u,v,*span(4.25,x))
            # Preserve the E passage roof between 4.86 and 6.70 on port.
            for l,r in ([(4.25,4.86),(6.70,x)] if k<0 else [(4.25,x)]):
                box('shell','deck',k*(l+r)/2,(u+v)/2,q.levels['j']-.12,r-l,v-u,.12)
            for l,r in [(4.25,7.55),(7.55,x)]:
                box('shell','chalk',k*(l+r)/2,(u+v)/2,q.levels['j']+2.68,r-l,v-u,.09)
            nav['obstacles'].append(['j',u,v,*span(x-.018,x+.02)])
        wall(a,t,6.51,6.59)
        for s in [190.85,193.11]:wall(s-HALF,s+HALF,4.30,6.51)
        wall(MID-HALF,MID+HALF,6.59,L)
        wall(a,190.99,8.75,8.83)
        wall(193.09,t,8.75,8.83)
        for s in [191.03,193.05]:wall(s-HALF,s+HALF,8.75,L)
        # Step the last plate back to the existing after entrance boundary.
        for x in [6.21,8.17]:wall(c.b,END-.08,x-HALF,x+HALF)
        wall(END-.08,END,4.30,LAST)
        # The outer lining of passage 3 stops 160 mm inside the earlier row.
        wall(t,t+.08,c.lining,L)
    for k,key,a,b,l,r in rooms():
        n=title(k,key)
        nav['rooms365'].append([n,a,b,*span(l,r)])
        if l==8.75:continue
        # Inferred stacked berths. 4 on the broad return supports
        # a second paired berth. Leave uncertain positions beside lights free.
        def place(label,x,s,w,d,face=1):
            assert l<x-w/2 and x+w/2<r and a<s-d/2 and s+d/2<b,(n,label)
            nav['fit365'].append([n,label,k*x,s,w,d,face*k])
            nav['obstacles'].append(['j',s-d/2,s+d/2,*span(x-w/2,x+w/2)])
        if key in ('3D','3E'):
            place('Bath',l+.411,a+1.13,.72,1.70)
            place('Basin',r-.46,b-.252,.726,.43)
        elif key=='M':
            place('Pair',r-.361,MID,.654,1.944,-1)
            place('Basin',l+.81,b-.251,.726,.43)
        else:
            forward=key[0]=='2' or key=='3F'
            s=a+1.065 if forward else b-1.065
            place('Pair',l+.364,s,.654,1.944)
            if key=='2C' and k<0:
                # The comparative plate shows a 4 on port only. Stagger
                # the outboard stack beyond the door arc and centre the
                # washstand on the aisle to keep both tier pairs usable.
                place('Pair',r-.34,a+1.412,.654,1.944,-1)
                place('Basin',9.907,b-.252,.726,.43)
            elif key.endswith('B'):
                s=a+1.862 if forward else b-1.862
                place('Pair',r-.364,s,.654,1.944,-1)
                place('Basin',r-.295,a+.26 if forward else b-.26,.54,.43)
            else:
                place('Basin',r-.46,b-.252 if forward else a+.252,.726,.43)
    for name,k,x,s,side,hinge in doors():
        key=name.split()[-1]
        code=('P' if k<0 else 'S')+key+'365'
        alley=k*3.65
        if side=='alley':
            X,S=x+k*1.0,s
            path=[[alley,s,'j'],[X,S,'j']]
            yaw=k*pi/2
        else:
            lane=s+(.455 if side=='aft' else -.455)
            X,S=x,s+(-1.02 if side=='aft' else 1.02)
            path=[[alley,lane,'j'],[x,lane,'j'],[X,S,'j']]
            yaw=.24*k if side=='aft' else pi-.24*k
        nav['starts365'].append([code,name,X,S,yaw])
        nav['routes365'].append(path)

def reveals(skin,register,sheer,deck,absolute):
    # Match the 24 vertices of each existing lip, keeping the 50 mm offset
    # between port and starboard in the narrow returns.
    for k,b,c in banks():
        for s,u,v,x in [(189.85,b.b,191.03,L),(191.65 if k<0 else 191.70,191.03,MID,L),
                        (192.60,MID,193.05,L),(194.30,193.05,c.a,L),(197.65,c.b,END,LAST)]:
            reveal(skin,register,sheer,deck,absolute,k,s,u,v,x)

def reveal(skin,register,sheer,deck,absolute,k,s,u,v,x):
    ports=register['port' if k<0 else 'starboard']['ports']
    datum=deck(k*x,s,'j')-sheer(s)
    [(h,d)]=[(h,d) for t,h,d in ports if t==s and 1.30<h-datum<1.80]
    z=h+sheer(s)
    lip=1.14*.383*d
    rows=[]
    for i in range(24):
        p,r=cos(tau*i/24),sin(tau*i/24)
        m=max(abs(p),abs(r))
        t=s+p/m*((v-s) if p>0 else (s-u))
        edge=(k*x,t,deck(k*x,t,'j')+1.325+1.445*r/m)
        collar=(k*(skin.x(s+lip*p,z+lip*r)-.036),s+lip*p,z+lip*r)
        def ring(W,H):return (k*(x-H),s+W*p,z-.097+W*r)
        rows.append([collar,ring(.226,0),ring(.233,.018),ring(.237,0),edge])
    for a,e in zip(rows[-1:]+rows[:-1],rows):
        for j,mat in enumerate(('chalk','deck','deck','chalk')):
            absolute(mat,[a[j],a[j+1],e[j+1],e[j]][::k])

def outfit(q,nav,batches,deck):
    from fittings import Parts
    for owner,kind,x,s,w,d,k in nav['fit365']:
        if kind=='Basin':
            # Backboard against the transverse wall, facing the occupant.
            key=owner.split()[-1]
            k=-1 if key in ('2B','3A','3C') else 1
        base=deck(x,s,'j')
        part=Parts(batches,'Second365'+kind,'stern',(x,s,base),(k,0))
        def box(m,X,Y,Z,W,D,H):part.box(m,X,Y,Z,W,D,H,True)
        if kind=='Pair':
            berth(part,w,d)
        elif kind=='Bath':
            # Curved enamel bath with a rolled rim and flared head.
            rings=[]
            for X,Y,H in [(.29,.76,.06),(.354,.846,.53),(.319,.794,.53),(.243,.677,.164)]:
                rings.append([(X*cos(i*tau/16),Y*sin(i*tau/16),H+.063*sin(i*tau/16)) for i in range(16)])
            part.sweep('chalk',rings,True)
            for h in (-1,1):
                box('iron',0,h*.48,-.025,.38,.105,.154)
                part.pipe('buff',[(.08*h,-.772,.45),(.08*h,-.772,.605),(.08*h,-.655,.605)],.018,True,6)
        else:
            from rooms364 import washstand
            washstand(part,w,d)

def berth(part,w,d):
    def box(m,X,Y,Z,W,D,H):part.box(m,X,Y,Z,W,D,H,True)
    # Olympic E-89 and E-90 show open tiers, raised ends and
    # a longitudinal privacy curtain runner. Length and rise fitted.
    box('deck',0,0,.042,w-.07,d-.12,.258)
    for j in (-1,1):
        box('deck',w/2-.033,j*.45,.065,.02,.868,.21)
        box('buff',w/2-.013,j*.45,.166,.019,.109,.023)
    for h in (.30,1.36):
        box('deck',0,0,h,w,d,.12)
        box('chalk',0,0,h+.12,w-.032,d-.064,.127)
        box('chalk',0,d/2-.251,h+.247,w-.111,.362,.087)
        for j in (-1,1):
            y=j*(d/2-.024)
            box('deck',0,y,h+.12,w,.046,.252)
            box('deck',0,y,h+.372,w*.56,.046,.071)
    for j in (-1,1):
        y=j*(d/2-.027)
        for u in (-1,1):box('deck',u*(w/2-.028),y,-.027,.052,.052,1.902)
        box('buff',w/2-.027,y,2.415,.024,.024,.235)
    part.rod('iron',(w/2-.027,-d/2+.02,2.42),(w/2-.027,d/2-.02,2.42),.013,True,6)
    from detail373 import curtain
    curtain(part,w,d)
