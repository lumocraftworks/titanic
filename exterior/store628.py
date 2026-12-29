"""Study 628. Orlop store between the tank roof and G.
The air pipe is attested, its station, hand and form are provisional.
"""
from math import cos,sin,tau
from fittings import Parts
from peaks52 import UPPER_A,PEAK526,ENDS
from roof562 import fill

# 140F at the adopted forward locker face. Plate V does not resolve
# the individual angles. Keep the web, bars and lead adjustable.
PITCH=24*.0254
AIR=(-1.185,round(UPPER_A[0]-6.5*PITCH,4))
FRONT=-34.26
REACH=.242
G_WIDTH=ENDS['L'][-1]
LOCKER=UPPER_A[0]
HALF=.037

def survey(nav):
    x,s=AIR
    nav['obstacles'].extend([
        ['Peak',LOCKER-HALF,LOCKER+HALF,-3,3],
        ['Peak',s-.135,s+.135,x-.135,x+.135],
        ['L',s-.135,s+.135,x-.135,x+.135]])
    nav['areas'].append(['Peak',FRONT,LOCKER,-2.5,2.5])
    turn=PEAK526[-1]
    nav['paths52'].extend([
        [[u,t,'Peak'] for u,t in [(-1.48,-26.85),(-1.48,turn),(.82,turn),(1.48,turn),(1.48,-26.85)]],
        [[u,t,'Peak'] for u,t in [(.82,turn),(.82,-28.55),(0,-28.55),(0,s),(0,-34.05)]]])

def build(q,nav,batches,hull,deck,rims):
    # Keep all the original G panels and the clearance for the ladder.
    fill(batches,hull,deck,'g','Store628',G_WIDTH,LOCKER+HALF)
    def width(line,t):
        for (s,w),(S,W) in zip(line,line[1:]):
            if s<=t<=S:return w+(W-w)*(t-s)/(S-s)
        raise ValueError(t)
    # Use the narrower of the two actual edges a body half-length ahead.
    # The store flares above its floor. Leave a further 35 mm inside the bars.
    nav['store628']=[[s,round(min(width(r,s-.21) for r in rims)-.245-REACH,5)]
                     for s in (FRONT,-34,-33,-32,-31,-30,-29,-28,-27,LOCKER)]
    def plane(k,w,x,s):
        z=deck(w,s,k)
        return z+(deck(3.3,s,k)-z)*max(0,abs(x)-w)/(3.3-w)
    def floor(x,s):return plane('Peak',PEAK526[3],x,s)
    def top(x,s):return plane('g',G_WIDTH,x,s)-.085

    # Two skins of a closed locker face. Clip each to the local hull
    # between the two deck planes. No inspection cover is located.
    vertices,faces=batches.setdefault(('shell','chalk','Store628'),([],[]))
    raw=[tuple(v.co) for v in hull.vertices]
    sections=[]
    for tri in hull.loop_triangles:
        points=[raw[i] for i in tri.vertices]
        if all(-y>LOCKER+HALF for x,y,z in points):continue
        if min(z for x,y,z in points)>-10 or max(z for x,y,z in points)<-17:continue
        sections.append(points)
    def section(s):
        walls={-1:{},1:{}}
        for points in sections:
            if min(-y for x,y,z in points)>s or max(-y for x,y,z in points)<s:continue
            for i,(x,y,z) in enumerate(points):
                X,Y,Z=points[i-1]
                if (-y<s)==(-Y<s):continue
                t=(s+y)/(y-Y)
                u,h=x+t*(X-x),z+t*(Z-z)
                walls[1 if u>0 else -1][round(h,8)]=abs(u)
        return {hand:sorted(edge.items()) for hand,edge in walls.items()}
    for side in [-1,1]:
        s=LOCKER+side*HALF
        walls=section(s)
        rim=[]
        for hand in (1,-1):
            edge=[]
            knots=[(h,hand*w) for h,w in walls[hand]]
            for (a,u),(b,v) in zip(knots,knots[1:]):
                for limit in (floor,top):
                    lo=a-limit(u,s)
                    hi=b-limit(v,s)
                    if lo<0<=hi:
                        x=u+(v-u)*lo/(lo-hi)
                        edge.append((x,-s,limit(x,s)))
                if floor(v,s)<b<top(v,s):edge.append((v,-s,b))
            assert len(edge)>=2
            assert abs(edge[0][2]-floor(edge[0][0],s))<1e-5
            assert abs(edge[-1][2]-top(edge[-1][0],s))<1e-5
            edge.insert(0,(hand*PEAK526[3],-s,floor(0,s)))
            edge.append((hand*G_WIDTH,-s,top(0,s)))
            rim.extend(edge[::hand])
        i=len(vertices)
        vertices.append((0,-s,(floor(0,s)+top(0,s))/2))
        vertices.extend(rim[::side])
        for j in range(len(rim)):
            faces.append((i,i+1+j,i+1+(j+1)%len(rim)))

    x,s=AIR
    vent(batches,x,s,floor(x,s),top(x,s),deck(x,s,'L'))
    frames(batches,section,floor,top,width)
    import store631
    store631.build(batches,section,width,top)

def frames(batches,section,floor,top,width):
    # Unlike the midship channels, two angles face opposite ways. The
    # doubled web only occupies their overlap. Ends meet the decks.
    v,f=batches.setdefault(('bow','iron','PeakFrame628'),([],[]))
    profile=[(.003,0),(.003,.076),(.015,.076),(.015,.010),
             (.17,.010),(.17,0),(REACH,0),(REACH,-.076),
             (REACH-.012,-.076),(REACH-.012,-.010),(.07,-.010),(.07,0)]
    n=len(profile)
    for i in range(1,15):
        s=round(LOCKER-i*PITCH,4)
        cross={a:section(s+a) for a in {a for d,a in profile}}
        for hand in [-1,1]:
            first=len(v)
            levels=[]
            for d,a in profile[::-hand]:
                line=cross[a][hand]
                ends=[]
                for plane in (floor,top):
                    h=plane(0,s+a)
                    for _ in range(3):
                        h=plane(width(line,h)-d,s+a)
                    ends.append(h)
                levels.append((line,d,a,*ends))
            # Follow the cuts of each loft triangle along the web,
            # including diagonal seams between successive waterlines.
            lower=max(row[-2] for row in levels)
            upper=min(row[-1] for row in levels)
            knots=[h for h,x in cross[0][hand] if lower+.001<h<upper-.001]
            for j in range(len(knots)+2):
                for line,d,a,lo,hi in levels:
                    h=[lo,*knots,hi][j]
                    v.append((hand*(width(line,h)-d),-s-a,h))
                if j:
                    for k in range(n):
                        l=first+(j-1)*n+k
                        r=first+(j-1)*n+(k+1)%n
                        f.append((l,r,r+n,l+n))

def vent(batches,x,s,z,head,c):
    # Outside envelopes only. The three plates stay solid at the seats.
    d=Parts(batches,'PeakAir628','bow',(x,s,0))
    radius=.072
    def ring(a,b,r,m='iron',n=12):
        d.rod(m,(0,0,a),(0,0,b),r,True,n)
    for foot,sign in [(z,1),(head,-1),(head+.085,1),(c-.11,-1),(c,1)]:
        # Let the foot enter the plate by 2–14 mm to seat across the sheer.
        ring(foot-.008*sign,foot+.032*sign,.13)
        ring(foot+.032*sign,foot+.067*sign,.087,'port')
        if sign==1 and foot!=head+.085:
            for i in range(6):
                u,v=.106*cos(i*tau/6),.106*sin(i*tau/6)
                d.rod('port',(u,v,foot+.032),(u,v,foot+.048),.012,True,6)
    for a,b in [(z+.067,head-.067),(head+.152,c-.177)]:
        ring(a,b,radius)
    # Plain discharge with a rolled lip under the forecastle. The hollow
    # upper end stops well above the solid deck. No head type is known.
    ring(c+.067,c+.75,radius)
    prev=None
    for r,h in [(radius,.75),(radius,.986),(.085,.986),(.085,1.018),
                (.059,1.018),(.059,.75)]:
        row=[(r*cos(i*tau/12),r*sin(i*tau/12),c+h) for i in range(12)]
        if prev:
            d.add('port' if r==.059 and h<1 else 'iron',prev+row,
                  [(i,(i+1)%12,(i+1)%12+12,i+12) for i in range(12)],True)
        prev=row
