"""D Deck aft baths at the forward entrance. See study 363."""
from forward299 import PORT, STBD, HALF, height
from rooms326 import ROOMS, solid_runs as cabin_runs
from tandem331 import RETURN

A=43.84
U,V=45.78,46.70
MID=46.24
LADIES=45.25
WIDTH=.70
GAP=WIDTH+.084
L,R=-3.04,3.02
ENDS={k:max(row[5] for row in ROOMS if row[1]==k) for k in (-1,1)}
WINGS=((-1,PORT[1],L,43.34),(1,STBD[0],R,43.21))
# One record per printed space, including the unlabelled narrow port room.
def rooms():
    yield 'Ladies’ lavatory',LADIES,RETURN,L,R
    for k,wall,inner,s in WINGS:
        left,right=sorted((wall,inner))
        label='Port' if k<0 else 'Starboard'
        yield label+' bath passage',U,V,left,right
        yield label+' forward tub room',A,U,left,right
        yield label+' after tub room',V,RETURN,left,right
        yield 'Port recess · use unknown' if k<0 else 'Stewardess room',ENDS[k],A,left,right

def gates():
    # label, spaces, x, station, closed direction, turn, face
    for k,wall,inner,s in WINGS:
        n=1 if k<0 else 5
        side='Port' if k<0 else 'Starboard'
        alley='D007' if k<0 else 'D008'
        x=3.74*k
        yield side+' bath passage',alley,n,wall,MID,0,0,0,'p' if k<0 else 's'
        yield side+' forward tub room',n,n+1,x,U,k,0,k,'a'
        yield side+' after tub room',n,n+2,x,V,k,0,-k,'f'
        yield side+' entry to ladies’ lavatory',n,0,inner,MID,0,1,-k,'p' if k<0 else 's'
        yield ('Port recess · use unknown' if k<0 else 'Stewardess room'),alley,n+3,wall,s,0,1,-k,'p' if k<0 else 's'

def passages(k):
    if k>0:
        from core369 import STATION
        yield STATION-GAP/2,STATION+GAP/2
    yield next(s for hand,_,_,s in WINGS if hand==k)-GAP/2,next(s for hand,_,_,s in WINGS if hand==k)+GAP/2
    yield U+HALF,V-HALF

def solid_runs(k,a,b):
    # Walls, grab rails and skirting must share every alley opening.
    for start,stop in cabin_runs(k,a,b):
        for l,r in passages(k):
            if start<l<r<stop:
                yield start,l
                start=r
        yield start,stop

def build(nav,area,side,end,block,base,top,floor,edge):
    nav['rooms363']=list(rooms())
    for _,a,b,l,r in rooms():area('d',a,b,l,r)
    # At station 48 the existing entrance slab takes over. The port E
    # passage and C above are already decked. Keep the casing hollow.
    floor(edge,L,ENDS[-1],48)
    floor(R,STBD[0],ENDS[1],48)
    floor(L,R,LADIES,48)
    def header(l,r,a,b):
        block('chalk',l,r,a,b,lambda t:base(t)+2.04,top)
    for k,wall,inner,s in WINGS:
        l,r=sorted((wall,inner))
        header(wall-HALF,wall+HALF,s-GAP/2,s+GAP/2)
        end(A,l,r)
        for t in (U,V):
            x=k*3.74
            end(t,l,x-GAP/2)
            end(t,x+GAP/2,r)
            header(x-GAP/2,x+GAP/2,t-HALF,t+HALF)
        side(inner,ENDS[k],MID-GAP/2)
        side(inner,MID+GAP/2,RETURN-.0525)
        header(inner-HALF,inner+HALF,MID-GAP/2,MID+GAP/2)
    end(LADIES,L+HALF,R-HALF)
    # Comparative D plate. The passenger print leaves this whole box blank.
    # Carry only the division planes, without cutting the decks above/below.
    nav['trunks363']=[30.41,32.39,41.78,LADIES]
    for s in nav['trunks363'][1:3]:end(s,L+HALF,R-HALF)
    for a,b in ((30.41,32.39),(41.78,LADIES)):
        from core369 import WEBS
        for x in WEBS:side(x,a+HALF,b-HALF)

def outfit(q,nav,batches,deck):
    from fittings import Parts
    from doors29 import record,leaves
    from sanitary67 import bath
    from cabin221 import closet
    from math import cos,sin,tau
    def floor(x,s):return deck(x,s,'d')+height(q,s)-q.levels['d']
    from core369 import NAME, STATION
    # Reuse this casing and leaf type for the starboard return by D-43.
    extra=(NAME,None,None,STBD[0],STATION,0,1,-1,'s')
    for label,_,_,x,s,u,v,turn,_ in (*gates(),extra):
        if not turn:continue
        origin=(x,s,floor(x,s))
        p=Parts(batches,'BathLeaf363','bridge',origin,(u,v))
        record(p,WIDTH,2.025,label,'public')
        leaves[-1].update(level='d',turn=turn,study=369 if label==NAME else 363)
        nav['leaves'].append(leaves[-1])
        j=Parts(batches,'BathJamb363','bridge',origin,(u,v))
        j.box('chalk',0,0,2.025,GAP+.09,.114,.084,True)
        p.box('deck',0,0,.026,WIDTH,.041,1.999,True)
        for h in [-1,1]:
            j.box('chalk',h*(WIDTH/2+.023),0,0,.043,.114,2.04,True)
            for z in (.105,.77,1.91):p.box('deck',0,h*.024,z,WIDTH-.076,.009,.067,True)
            for t in (-1,1):p.box('deck',t*(WIDTH/2-.058),h*.024,.16,.052,.009,1.75,True)
            p.box('buff',.26,h*.028,.918,.057,.01,.165,True)
            p.rod('buff',(.26,h*.03,1),(.26,h*.075,1),.015,True,8)
            p.rod('buff',(.26,h*.075,1),(.164,h*.075,1),.012,True,8)
    # Isolate shared sanitary shapes from older mesh and fixture counts.
    store={}
    def part(kind,x,s,w,d,axis):
        nav['fit363'].append((kind,x,s,w,d))
        nav['obstacles'].append(['d',s-d/2,s+d/2,x-w/2,x+w/2])
        return Parts(store,kind,'bridge',(x,s,floor(x,s)),axis)
    nav['fit363']=[]
    for k in (-1,1):
        for s in ((A+U)/2,(V+RETURN)/2):
            bath(part('Tub',k*4.82,s,.69,1.63,(0,1)),.815,.345)
        # The two smaller marks on the back wall are wash basins.
        t=part('Basin',k*2.62,48.294,.59,.55,(1,0))
        t.box('chalk',0,0,.755,.59,.55,.055,True)
        t.box('chalk',0,-.243,.810,.59,.045,.168,True)
        for h in (-1,1):
            t.rod('iron',(h*.212,.195,0),(h*.212,.195,.755),.02,True,8)
            t.pipe('buff',[(h*.125,-.177,.81),(h*.125,-.177,.98),(h*.125,-.068,.98),(h*.125,-.068,.94)],.015,True,6)
            t.rod('buff',(h*.125-.04,-.177,1),(h*.125+.04,-.177,1),.013,True,6)
            t.rod('buff',(h*.125,-.177,.957),(h*.125,-.177,1),.012,True,6)
        t.sweep('chalk',[[(r*cos(i*tau/18),.036+.74*r*sin(i*tau/18),z) for i in range(18)]
                         for r,z in ((.15,.806),(.244,.89),(.24,.91),(.22,.91),(.034,.839))],True)
        t.pipe('iron',[(0,.036,.76),(0,.036,.48),(0,-.32,.48)],.023,True)
    for n in range(-2,3):
        closet(part('WC',n*.832,45.73,.57,.86,(-1,0)),.285,.38)
    for n in range(6):
        x=(n-2.5)*.832
        t=part('Partition',x,46.10,.048,1.6,(1,0))
        for v in (-.77,.77):
            z=floor(x,46.10-v)-t.origin.z
            t.box('deck',0,v,z,.048,.06,1.86-z,True)
        t.box('chalk',0,0,.144,.029,1.487,1.65,True)
        for z in (.1,1.794):t.box('deck',0,0,z,.048,1.6,.053,True)
    for (_,mat,kind),(points,polys) in store.items():
        v,f=batches.setdefault(('bridge',mat,'D363'+kind),([],[]))
        start=len(v)
        v.extend(points)
        f.extend(tuple(i+start for i in poly) for poly in polys)
