"""Comparative D plate: unnumbered two- and four-berth groups between branches 1 and 2."""
from math import pi,cos,sin,tau
from branches308 import BRANCHES

BEAM=11.90
WIDTH=.70
JAMB=WIDTH/2+.042
MID=183.90
INNER=6.64
OUT=9.07
W=.04

def bank(k):
    one,two,_=[r for r in BRANCHES if r.hand==k]
    return one.b,two.a

def layout():
    """Name, shortcut, side, clear rectangles (positive offsets), hinge details."""
    for k in (-1,1):
        side='P' if k<0 else 'S'
        a,b=bank(k)
        for i,j in [(0,1),(4,-1)]:
            at=a if j==1 else b
            end=at+j*2.79
            def span(u,v):return sorted((u,v))
            for slot,(low,high,x,count) in enumerate([(4.3,INNER-W,5.15,2),(INNER+W,OUT-W,7.855,4),(OUT+W,BEAM,10.48,4)]):
                tag=side+str(i+slot+1)
                name='Second-class cabin '+tag+' · '+str(count)+' berths'
                stop=at+j*(2.34-W) if slot==0 else MID-j*W if slot==1 else end-j*W
                boxes=[[*span(at,stop),low,high]]
                if slot==1:boxes.append([*span(end+j*W,stop),high,BEAM])
                yield name,'SC364'+tag,k,boxes,(k*x,at-j*.05,'fore' if j>0 else 'aft',k)
        tag=side+'4'
        yield 'Second-class cabin '+tag+' · 2 berths','SC364'+tag,k,[[a+2.34+W,b-2.34-W,4.30,INNER-W]],(k*4.25,183.57,'alley',1)

def doors():
    for name,_,k,_,door in layout():yield (name,k,*door)

def schedule():
    from rooms365 import doors as later
    from rooms367 import doors as fore
    from rooms368 import doors as inner
    for study,fn in [(364,doors),(365,later),(367,fore),(368,inner)]:
        for row in fn():yield study,row

def build(q,nav,area,solid,box):
    z=q.levels['j']
    nav['rooms364']=[]
    nav['fit364']=[]
    nav['starts364']=[]
    for k in (-1,1):
        def span(l,r):return sorted((l*k,r*k))
        a,b=bank(k)
        def slab(l,r,u,v):
            box('shell','deck',k*(l+r)/2,(u+v)/2,z-.12,r-l,v-u,.12)
        # Avoid the E Deck crossing, corridor and return at the end of the starboard strip.
        outer=6.70 if k<0 else 7.52
        inner=4.86 if k<0 else 6.18
        stop=b if k<0 else 182.68
        slab(4.25,inner,a,180.76)
        slab(4.25,inner,182.08,stop)
        slab(outer,BEAM,a,stop)
        if stop<b:slab(4.25,BEAM,stop,b)
        for l,r in [(4.25,INNER),(INNER,OUT),(OUT,BEAM)]:
            for u,v in [(a,MID),(MID,b)]:
                box('shell','chalk',k*(l+r)/2,(u+v)/2,z+2.68,r-l,v-u,.09)
        area('j',a,b,*span(4.25,BEAM))
        nav['obstacles'].append(['j',a,b,*span(BEAM-.018,BEAM+.02)])
        def wall(u,v,l,r):solid('j',u,v,*span(l,r),2.68)
        wall(a,b,INNER-W,INNER+W)
        wall(MID-W,MID+W,INNER+W,BEAM)
        for at,j in [(a,1),(b,-1)]:
            t=at+j*2.34
            wall(t-W,t+W,4.30,INNER-W)
            t=at+j*2.79
            wall(t-W,t+W,OUT-W,BEAM)
            wall(*sorted((at,t-j*W)),OUT-W,OUT+W)
    for name,code,k,boxes,(x,s,side,hinge) in layout():
        for u,v,l,r in boxes:nav['rooms364'].append([name,u,v,*sorted((k*l,k*r))])
        a,b,l,r=boxes[0]
        def fit(label,X,S,w,d):
            assert l<X-w/2<X+w/2<r and a<S-d/2<S+d/2<b,(name,label)
            nav['fit364'].append([name,label,k*X,S,w,d])
            nav['obstacles'].append(['j',S-d/2,S+d/2,k*X-w/2,k*X+w/2])
        if side=='alley':
            nav['starts364'].append([code,name,x+k*1.04,s,k*pi/2])
            fit('Transverse pair',(l+r)/2,b-.36,1.96,.68)
            fit('Basin',r-.31,a+.51,.53,.70)
            continue
        j=1 if side=='fore' else -1
        at=a if j>0 else b
        nav['starts364'].append([code,name,x,s+j*1.04,pi if j>0 else 0])
        if code[-1] in '15':
            fit('Pair',r-.37,at+j*1.14,.68,1.96)
            fit('Basin',l+.37,at+j*1.996,.68,.51)
        elif code[-1] in '26':
            for X in (l+.366,r-.366):
                fit('Pair',X,at+j*1.055,.68,1.96)
            fit('Basin',l+.37,(b if j>0 else a)-j*.313,.68,.51)
        else:
            fit('Pair',l+.365,at+j*1.005,.68,1.96)
            fit('Transverse pair',r-1.06,at+j*2.375,1.96,.68)
            fit('Basin',r-.39,at+j*.315,.68,.51)

def washstand(part,w,d):
    """Olympic E-89/E-90 comparison. Face positive local Y."""
    def box(m,x,y,z,W,D,H):part.box(m,x,y,z,W,D,H,True)
    box('deck',0,0,-.013,w-.035,d-.041,.785)
    box('chalk',0,0,.772,w,d,.055)
    part.sweep('chalk',[[(a*cos(tau*i/12),b*sin(tau*i/12),z) for i in range(12)]
                         for a,b,z in ((.172,.11,.826),(.23,.16,.904),(.208,.14,.904),(.123,.08,.837))],True)
    from mirrors220 import plate
    box('deck',0,-.188,.827,w-.03,.048,1.112)
    box('iron',0,-.156,1.183,.324,.016,.692)
    plate(part,-.148,1.183,.324,.692,'Second-class D washstand')
    if w>=.552:
        for h in (-1,1):
            for z in (1.312,1.539):box('deck',h*(w/2-.06),-.108,z,.092,.132,.024)
    for z in (.203,.477):
        box('deck',0,d/2-.010,z,w-.081,.021,.213)
        box('buff',0,d/2+.002,z+.093,.092,.022,.024)
    part.pipe('buff',[(0,-.154,.832),(0,-.154,1.019),(0,-.012,1.019),(0,-.012,.988)],.014,True,5)

def outfit(q,nav,batches,deck):
    from fittings import Parts
    from doors29 import leaves,record
    from skin import zone
    for study,(name,k,x,s,side,hinge) in schedule():
        origin=(x,s,deck(x,s,'j'))
        axis=(0,hinge) if side=='alley' else (hinge,0)
        leaf=Parts(batches,'TandemLeaf331',zone(s),origin,axis)
        record(leaf,WIDTH,2.025,name,'public')
        turn=hinge*(k if side=='alley' else -1 if side=='fore' else 1)
        leaves[-1].update(level='j',turn=turn,study=study)
        nav['leaves'].append(leaves[-1])
        frame=Parts(batches,'SecondFrame364',zone(s),origin,axis)
        frame.box('chalk',0,0,2.025,WIDTH+.10,.128,.08,True)
        leaf.box('deck',0,0,.026,WIDTH,.045,1.999,True)
        for hand in (-1,1):
            frame.box('chalk',hand*(WIDTH/2+.024),0,0,.044,.124,2.04,True)
            for z in (.117,.82,1.88):
                leaf.box('deck',0,hand*.026,z,WIDTH-.085,.012,.064,True)
            for u in (-1,1):leaf.box('deck',u*(WIDTH/2-.057),hand*.026,.117,.044,.012,1.827,True)
            leaf.rod('buff',(.26,hand*.026,.99),(.26,hand*.073,.99),.017,True,6)
            leaf.rod('buff',(.26,hand*.073,.99),(.15,hand*.073,.99),.014,True,6)
    for name,label,x,s,w,d in nav['fit364']:
        p=Parts(batches,'SecondFit364',zone(s),(x,s,deck(x,s,'j')))
        def case(X,S,z,W,D,H,m='deck'):
            p.box(m,X,-S,z,W,D,H,True)
        if label=='Basin':
            axis=(0,-1 if x>0 else 1) if d>w else (1 if (s<MID)!=(abs(x)>10) else -1,0)
            unit=Parts(batches,'SecondFit364',zone(s),(x,s,deck(x,s,'j')),axis)
            washstand(unit,max(w,d),min(w,d))
            continue
        long=d>w
        def member(u,v,z,L,B,H,m='deck'):
            case(*((v,u,z,B,L,H,m) if long else (u,v,z,L,B,H,m)))
        for sign in (-1,1):
            for hand in (-1,1):member(sign*.956,hand*.315,-.016,.043,.043,1.93)
            member(sign*.956,0,1.865,.047,.662,.065)
            member(sign*.956,0,.786,.047,.66,.07)
            for z in (.856,1.93):member(sign*.956,0,z,.047,.411,.04)
        # Curtain rod and drawer fronts face the cabin aisle.
        side=(1 if abs(x)<6.64 or 8<abs(x)<9 else -1)*(1 if x<0 else -1) if long else (-1 if abs(x)<7 or s<MID else 1)
        for sign in (-1,1):
            member(sign*.92,side*.312,2.42,.022,.022,.26,'buff')
            member(sign*.46,side*.316,.088,.895,.023,.227)
            member(sign*.46,side*.332,.21,.113,.015,.024,'buff')
        member(0,side*.312,2.412,1.878,.023,.023,'iron')
        member(0,0,.049,1.86,.613,.306)
        for z in (.354,1.46):
            member(0,0,z,1.88,.656,.075)
            member(0,0,z+.075,1.852,.621,.116,'chalk')
            member(-.729,0,z+.191,.328,.48,.079,'chalk')

def reveals(skin,register,sheer,deck,absolute):
    for k in (-1,1):
        start,end=bank(k)
        ports=register['port' if k<0 else 'starboard']['ports']
        for s,a,b in [(181.6 if k<0 else 181.65,start,start+2.79),
                      (183.45,start+2.79,MID),(184.35,MID,end-2.79),(186.20,end-2.79,end)]:
            x=k*BEAM
            datum=deck(x,s,'j')-sheer(s)
            [(h,D)]=[(h,D) for t,h,D in ports if t==s and 1.30<h-datum<1.80]
            z=sheer(s)+h
            radius=1.14*.383*D
            rows=[]
            for i in range(24):
                u,v=cos(i*tau/24),sin(i*tau/24)
                m=max(abs(u),abs(v))
                t=s+u/m*((b-s) if u>0 else s-a)
                edge=(x,t,deck(x,t,'j')+1.325+1.445*v/m)
                collar=(k*(skin.x(s+radius*u,z+radius*v)-.036),s+radius*u,z+radius*v)
                def ring(r,depth):return x-k*depth,s+r*u,z-.09+r*v
                rows.append([collar,ring(.27,0),ring(.28,.016),ring(.29,0),edge])
            for prev,curr in zip(rows[-1:]+rows[:-1],rows):
                for j,mat in enumerate(('chalk','deck','deck','chalk')):
                    absolute(mat,[prev[j],prev[j+1],curr[j+1],curr[j]][::k])
