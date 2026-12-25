"""Squash court and spectator route. Stations in metres aft of the break."""
from fittings import Parts
import forward299,branches320
from detail33 import turn

def build(q,nav,area,solid,box,face):
    D,E,F,G='d','CourtE','Gallery','Racquet'
    z=q.levels
    a,b,r,edge,c=q.racquets
    end=22.1764
    import notch346 as upper
    nav['stairs'].extend([['Racquets D',E,D,upper.AXIS,upper.FOOT,upper.TOP,upper.WIDTH],
                          ['Racquets E',F,E,3.98,16.65,19.92,1.16],
                          ['Racquets F',G,F,c,-1.92,1.38,1.06,'x']])
    def slab(d,u,v,l,h,walk=True):
        if walk:area(d,u,v,l,h)
        box('shell','deck',(l+h)/2,(u+v)/2,z[d]-.11,h-l,v-u,.11)
    def side(d,x,u,v,h):
        solid(d,u,v,x-.04,x+.04,h)
    def cross(d,s,l,t,h):
        solid(d,s-.04,s+.04,l,t,h)
    forward299.build(q,nav,area,face)
    h=z[E]-z[F]-.11
    side(F,5.29,15.4,end,h)
    for s in (15.4,end):cross(F,s,r,5.29,h)
    # Guard the narrow return beside both flights.
    for d in (E,F):solid(d,16.65,19.92,4.54,4.6,1,'deck')
    slab(E,15.4,16.65,3.32,5.95)
    slab(E,16.65,19.92,4.56,5.95)
    slab(E,19.92,21.42,3.32,5.95)
    slab(F,15.4,end,r,5.29)
    slab(F,edge,b,-r,r)
    slab(F,b,end,1.38,r)
    slab(G,a,end,-r,r)
    slab(E,a,end,-r,r,False)
    slab(E,21.42,end,r,5.95,False)
    area(E,21.42,upper.FOOT,3.32,5.95)
    slab(E,15.4,21.42,r,3.32,False)
    height=z[E]-z[G]-.11
    low=z[F]-z[G]-.11
    cross(G,a-.04,-r,r,height)
    side(G,-r-.04,a,end,height)
    side(G,r+.04,a,edge,height)
    side(G,r+.04,edge,end,low)
    cross(G,end,-r,r,height)
    for x in [-r,r]:nav['obstacles'].append([F,a,edge,x-.04,x+.04])
    nav['obstacles'].extend([[F,edge,edge+.06,-r,r],[F,edge,b,-r-.04,-r],
                             [F,end-.04,end,-r,r],[F,b-.03,b+.03,-r,1.38]])
    # Accessible through the port end of the rear wall beneath the gallery.
    cross(G,b,-r,-2.90,low)
    cross(G,b,-2.06,r,low)
    nav['leisureDoors'].append([G,-2.48,b,.84,'Squash court'])
    nav['leisureFit'].append([G,'Front board',0,a+.025,r*2,.05])
    box('shell','iron',0,a+.015,z[G],2*r,.03,.46)
    for s,h in [(a+.031,.46),(a+.018,1.78),(a+.018,4.26)]:
        box('shell','deck',0,s,z[G]+h,2*r,.035,.039)
    for j in [-1,1]:
        box('shell','deck',j*(r-.011),(a+b)/2,z[G],.022,b-a,.081)
    for i in range(4):
        s=a+(i+.5)*(b-a)/4
        box('shell','deck',0,s,z[E]-.205,2*r,.092,.095)
    # Service markings are shallow inserts following the deck camber.
    line=a+5.36
    box('shell','iron',0,line,z[G]+.003,2*r,.038,.004)
    box('shell','iron',0,(line+b)/2,z[G]+.002,.038,b-line,.004)
    for sign in [-1,1]:
        box('shell','iron',sign*(r-1.52),line+.76,z[G]+.002,.038,1.52,.004)
        box('shell','iron',sign*(r-.76),line+1.52,z[G]+.002,1.52,.038,.004)
    # A light gallery guard separates the spectators from play.
    for i in range(37):
        x=-r+2*r*i/36
        box('shell','deck',x,edge+.03,z[F],.024,.024,.95)
    box('shell','deck',0,edge+.03,z[F]+.93,2*r,.069,.055)
    for i in range(27):
        box('shell','deck',-r+(r+1.38)*i/26,b,z[F],.035,.035,.94)
    box('shell','deck',(-r+1.38)/2,b,z[F]+.94,r+1.38,.068,.055)
    box('shell','deck',0,edge,z[F]-.145,2*r,.068,.145)

def fit(q,batches,deck):
    a,b,r,edge,c=q.racquets
    def part(name,x,s,d='Gallery'):
        return Parts(batches,'Racquets.'+name,'bridge',(x,s,deck(x,s,d)))
    # Vertical rods, cap rail and turned posts follow the deck camber.
    for i in range(7):
        x=(i-3)*r/3
        p=part('Post',x,edge+.03)
        turn(p,'deck',0,0,[(0,.057),(.115,.057),(.17,.04),(.76,.03),(.81,.055),
                           (.93,.049),(.99,.051),(1.02,.036),(1.06,.049),(1.105,.023)],12)
        if i==6:continue
        p.rod('buff',(0,0,.988),(r/3,0,.988+deck(x+r/3,edge,'Gallery')-deck(x,edge,'Gallery')),.028,True,12)
    for x in [-r,r]:
        for i in range(4):
            s=a+(i+.5)*(b-a)/4
            p=part('Bracket',x,s,'Racquet')
            k=1 if x<0 else -1
            p.pipe('iron',[(0,0,4.01),(.06*k,0,4.21),(.19*k,0,4.37),(.44*k,0,4.53)],.029,True)
    # Provisional rail and skirting. Keep both cross-alley openings clear.
    from math import ceil
    import core363
    a,b=forward299.CROSS
    for left,right in (forward299.PORT,forward299.STBD):
        for wall,k in [(left,1),(right,-1)]:
            x=wall+k*.052
            inner=k*wall>0
            from cross353 import AFT,ROOM as port
            start=AFT+.04
            spans=[(start,a-.04)]+[(u+.06,v-.06) for u,v in core363.solid_runs(-1 if wall<0 else 1,b,48)] if inner else [(s+.06,t-.06) for s,t in branches320.spans(start,47.94)]
            if inner:
                from notch346 import ROOM
                door=(ROOM if wall>0 else port)[-1]
                spans[:1]=[(start,door-.48),(door+.48,a-.04)]
            for u,v in spans:
                # The D-43 return leaves only 8 mm between the two stops.
                if v-u<.06:continue
                n=ceil((v-u)/1.65)
                for i in range(n):
                    s,t=(u+(v-u)*j/n for j in (i,i+1))
                    def level(y):
                        return deck(x,y,'d')+forward299.height(q,y)-q.levels['d']
                    p=Parts(batches,'Racquets.Rail','bridge',(x,s,level(s)))
                    dz=level(t)-level(s)
                    p.rod('deck',(k*.053,0,.94),(k*.053,s-t,.94+dz),.03,True,10)
                    p.rod('buff',(0,0,.87),(k*.053,0,.92),.013,True)
                    p.box('deck',0,0,0,.023,.047,.84,True)
                    p.girder('deck',(0,0,.071),(0,s-t,.071+dz),.03,.14,True)
