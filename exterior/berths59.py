"""Third-class fitting trials. Keep occupancy assumptions separate from the atlas."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone
from third104 import edge,fit as mount,hardware
from craft34 import cushion

LENGTH=1.95
DEPTH=.64
OFFSET=.40

def stack(t,floor,head,base=None):
    # Fit the four feet to the local floor, keeping the frames square.
    for i in (-1,1):
        for j in (-1,1):
            u,v=i*.944,j*.288
            foot=floor(u,v)
            t.rod('iron',(u,v,foot),(u,v,1.77),.021,True)
            t.rod('iron',(u,v,foot-.01),(u,v,foot+.024),.031,True)
            t.rod('iron',(u,v,1.77),(u,v,1.80),.026,True)
    for z in (.33,1.23):
        if base:base(t,z)
        else:t.box('iron',0,0,z,LENGTH,.605,.058,True)
        cushion(t,'chalk',0,0,z+.058,1.87,.574,.112)
        cushion(t,'chalk',head*.69,0,z+.17,.38,.47,.092)
        for i in (-1,1):
            t.rod('iron',(i*.944,-.288,z+.28),(i*.944,.288,z+.28),.014,True)
        t.rod('iron',(-.944,-.288,z+.30),(.944,-.288,z+.30),.014,True)
        # Shared Olympic/Titanic brochure, Library of Congress page 22.
        # Raised sideboards and a handle below the pillow end.
        t.box('deck',0,.296,z-.021,1.93,.035,.237 if z>1 else .18,True)
        u=head*.614
        t.rod('buff',(u-.08,.317,z+.067),(u+.08,.317,z+.067),.012,True,6)
        for j in (-1,1):
            t.box('buff',u+j*.075,.312,z+.046,.021,.014,.04,True)

def wash(t):
    # Elevated tank and tap above the bowl, framed mirror, hooks and floor grille.
    t.box('deck',0,0,.54,.5,.053,1.01,True)
    t.box('chalk',0,.088,1.115,.404,.156,.31,True)
    for z in (1.12,1.39):
        t.box('chalk',0,.09,z,.434,.18,.034,True)
    t.rod('buff',(0,.129,1.12),(0,.129,1.025),.014,True)
    t.rod('buff',(0,.129,1.025),(0,.268,1.025),.014,True)
    t.rod('buff',(0,.268,1.025),(0,.268,.986),.014,True)
    t.sweep('chalk',[[(r*cos(i*tau/16),.218+.79*r*sin(i*tau/16),h)
                      for i in range(16)] for r,h in [(.075,.54),(.202,.723),(.214,.77),(.193,.77),(.17,.713),(.065,.56)]],True)
    t.box('deck',0,0,1.563,.29,.04,.355,True)
    t.box('glass',0,.022,1.59,.24,.011,.302,True)
    from mirrors220 import plate
    plate(t,.0275,1.59,.24,.302,'Tank washstand','glass')
    for j in (-1,1):
        t.rod('iron',(j*.307,.015,1.687),(j*.307,.079,1.717),.014,True)
    t.box('chalk',0,0,.025,.447,.17,.164,True)
    for i in range(-4,5):
        t.box('iron',i*.043,.09,.047,.022,.013,.112,True)

def fit(w,a,b,l,r,door=0):
    """door is zero for a side entry or the direction from a branch into a room."""
    # 466. Limit adjustments to the forward F bank. Keep all other rooms on
    # the standard layout, including the G Deck cabins under these rooms.
    forward=w.k=='f' and not door and b<=22.08
    court=forward and w.hand<0 and r==10.93
    def place(x,s,dx,ds):
        width,depth=(LENGTH,DEPTH) if dx else (DEPTH,LENGTH)
        assert l+.05<=x-width/2 and x+width/2<=r-.05
        assert a+.05<=s-depth/2 and s+depth/2<=b-.05
        X=w.x(x)
        def level(u,v):
            return w.deck(u,v,w.k)+w.z(v)-w.q.levels[w.k]
        z=level(X,s)
        def floor(u,v):
            return level(X+u*dx+v*ds,s+u*ds-v*dx)-z
        t=Parts(w.batches,'ThirdBerth59',zone(s),(X,s,z),(dx,ds))
        head=ds*door if door and ds else dx*w.hand if dx and not door else 1
        if court and a==19.67 and dx==1:head=1  # #294, only the aft stack
        stack(t,floor,head)
        if w.k in ('n','g'):edge(w.batches,(X,s,z),(dx,ds))
        # Avoid merging E hardware into G Deck's streamed object.
        if w.k=='E':edge(w.batches,(X,s,z),(dx,ds),'BerthEdge135')
        if w.k=='f':edge(w.batches,(X,s,z),(dx,ds),'BerthEdge139')
        w.nav.setdefault('thirdBerths59',[]).append([w.k,X,s,width,depth])
        w.nav['obstacles'].append([w.k,s-depth/2,s+depth/2,X-width/2,X+width/2])

    if not door and r-l>=3 and (b-a>=2.25 or (court and b==19.67)):
        x,s=w.x(r-.15),(a+b)/2
        # 501. Four starboard E tanks would cover the profile lights
        # at their former, repeated centre-of-wall position.
        after=w.k=='E' and w.hand>0 and round(a,2) in (165.26,167.89,170.52,178.01)
        transverse=after or (forward and w.hand<0 and r==9.56)
        if after:
            x,s=8.80,a+.15
            w.nav.setdefault('transverse501',[]).append([w.k,x,s])
        elif transverse:
            x,s=-6.93,a+.15  # #204. A full rail cannot fit beside the port.
            w.nav['transverse466']=[w.k,x,s]
        elif forward and w.hand>0 and r==9.64:
            s=8.48 if a<9 else 11.20  # #206 and #222
        if court:assert b-a>=2*(OFFSET+DEPTH/2)+.654
        level=w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
        axis=(-1,0) if transverse else (0,-w.hand)
        wash(Parts(w.batches,'ThirdWash59',zone(s),(x,s,level),axis))
        if transverse:
            hardware(Parts(w.batches,'WashMount135' if after else 'WashMount139',zone(s),(x,s,level),axis),s-a-.037)
        elif w.k in ('E','f'):
            # Share the basin datum through Scotland Road and the forward grade.
            group='WashMount135' if w.k=='E' else 'WashMount139'
            mount(w.nav,w.batches,lambda u,v,k:level,w.k,x,s,group)
        w.nav.setdefault('thirdWash59',[]).append([w.k,x,s])
        if transverse:
            w.nav['obstacles'].append([w.k,s-.10,s+.40,x-.327,x+.327])
        else:
            X=w.x(r-.30)
            w.nav['obstacles'].append([w.k,s-.327,s+.327,X-.25,X+.25])
    if door and r-l<2.7:
        # Opposite the door. A second stack would pinch off the threshold.
        place((l+r)/2,b-OFFSET if door>0 else a+OFFSET,door,0)
    elif door:
        for j in (-1,1):
            place(l+OFFSET if j<0 else r-OFFSET,(a+b)/2,0,-j*w.hand)
    elif w.k=='g' and abs(l-4.95)<.001 and abs(r-7.68)<.001 and b<=6.561:
        # Study 176. Retain the six working bays and their doors. Place a
        # pair of stacks on each side of the hatch's mid-length, keeping
        # clear of the comparative cross division and each door swing.
        x=r-LENGTH/2-.083
        # 470. The fully open starboard leaves touch the fore stacks.
        # Retain the head direction and clear the deeper moving trim.
        if a>0:place(x,a+OFFSET-(.025 if w.hand>0 else 0),-1,0)
        if b<6:place(x,b-OFFSET,1,0)
    elif r-l<3.0:
        station=(a+b)/2
        if forward and 4<a<4.2:station=5.16 if w.hand>0 else 5.17  # #194/196
        place(r-OFFSET,station,0,-w.hand)
    else:
        for j in (-1,1):
            place(r-LENGTH/2-.13,a+OFFSET if j<0 else b-OFFSET,j,0)
