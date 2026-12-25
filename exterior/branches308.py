"""D after side passages and the splayed reveals of the six existing shell ports."""
from collections import namedtuple
from csv import DictReader
from math import cos,sin,tau
from pathlib import Path

# Use the measured register for geometry, atlas extents and route probes.
Branch=namedtuple('Branch','key hand s a b lining eye left right')
def load():
    with (Path(__file__).resolve().parents[1]/'docs/spaces/d307.csv').open() as f:
        for row in DictReader(f):
            key=row['branch']
            v=[float(row[k] or 0) for k in ('station','fore_face','aft_face','lining_x','eye_x',
                                          'shared_inner_x','shared_outer_x')]
            assert abs(v[0]-(v[1]+v[2])/2)<.0001 and v[1]<v[2]
            yield Branch(key,-1 if key.startswith('P') else 1,*v)

BRANCHES=tuple(load())
WALL=.10
def passages(q,nav,area,solid,box,hand,entry,fore,aft):
    from rooms364 import schedule,JAMB
    openings=[(abs(x),s,side) for study,(_,k,x,s,side,_) in schedule() if k==hand]
    z=q.levels['j']
    def span(l,r):return sorted((hand*l,hand*r))
    def block(mat,l,r,u,v,h,H):
        box('shell',mat,hand*(l+r)/2,(u+v)/2,z+h,r-l,v-u,H)
    def run(u,v,start_trim=0,end_trim=0):
        for x,s,side in openings:
            if side!='alley' or not u<s<v:continue
            assert u<s-JAMB<s+JAMB<v and abs(x-entry)<.001
            rail(u,s-JAMB,start_trim,.030)
            block('chalk',entry-.05,entry+.05,s-JAMB,s+JAMB,2.04,.73)
            u,start_trim=s+JAMB,.030
        rail(u,v,start_trim,end_trim)
    def rail(u,v,start_trim,end_trim):
        # Stop the rail and skirting before the first pair of casings.
        solid('j',u,v,*span(entry-.05,entry+.05),2.77)
        for h,H,w in [(0,.112,.023),(.91,.052,.066)]:
            block('deck',entry-.05-w,entry-.05,max(u+start_trim,fore+.06),min(v-end_trim,aft-.048),h,H)
    last,trim=fore,0
    entries=nav.setdefault('branches308',[])
    for d in BRANCHES:
        if d.hand!=hand:continue
        a,b,x=d.a,d.b,d.lining
        assert last<a<b<aft
        entries.append([d.key,hand*entry,d.s,hand*d.eye,hand*x,b-a-2*WALL])
        u,v=a+WALL,b-WALL
        case=.065 if d.key.endswith('1') else 0
        run(last,u,trim,case)
        last,trim=v,case
        if case:
            # The forward pair alone has transverse marks at the mouths.
            # Keep the thresholds open pending closure and swing evidence.
            block('chalk',entry-.05,entry+.05,u,v,2.18,.50)
            for m,n in [(u-case,u),(v,v+case)]:
                block('deck',entry-.073,entry-.05,m,n,0,2.18)
            block('deck',entry-.073,entry-.05,u-case,v+case,2.18,case)
        area('j',a,b,*span(entry,x))
        # Reuse E's passage ceiling. It already carries the D floor at the
        # three port branches and the first starboard branch only.
        for l,r in ([(entry,d.left),(d.right,x)] if d.left else [(entry,x)]):
            assert l<r
            block('deck',l,r,a,b,-.12,.12)
        for l,r in [(entry,(entry+x)/2),((entry+x)/2,x)]:
            block('chalk',l,r,a,b,2.68,.09)
        for u,v,k in [(a,a+WALL,1),(b-WALL,b,-1)]:
            edge=v if k==1 else u
            start=entry+.05
            cuts=sorted(t for t,s,side in openings if side!='alley' and abs(s-(u+v)/2)<.001)
            for t in cuts:
                assert start<t-JAMB<t+JAMB<x
                solid('j',u,v,*span(start,t-JAMB),2.68)
                block('deck',start,t-JAMB,*sorted((edge,edge+k*.020)),0,.105)
                block('chalk',t-JAMB,t+JAMB,u,v,2.04,.64)
                start=t+JAMB
            solid('j',u,v,*span(start,x),2.68)
            block('deck',start,x,*sorted((edge,edge+k*.020)),0,.105)
        # The lining itself is built around the real shell aperture below.
        nav['obstacles'].append(['j',a,b,*span(x-.018,x+.02)])
    run(last,aft,trim)

def reveals(skin,register,sheer,deck,absolute):
    # Match study 244's 24-sided lip. The round room mouth is lower and
    # wider to keep both seated and standing centre rays off the sill.
    for d in BRANCHES:
        k,s,x=d.hand,d.s,d.lining
        ports=register['port' if k<0 else 'starboard']['ports']
        datum=deck(k*x,s,'j')-sheer(s)
        [(h,diameter)]=[(h,D) for u,h,D in ports if u==s and 1.30<h-datum<1.80]
        z=sheer(s)+h
        r=1.14*.383*diameter
        assert diameter<.60
        rows=[]
        for i in range(24):
            a,b=cos(i*tau/24),sin(i*tau/24)
            norm=max(abs(a),abs(b))
            # Square boundary follows common sheer and camber. All points
            # passed to absolute are already at their final elevation.
            t=s+a*(d.b-d.a)/2/norm
            edge=(k*x,t,deck(k*x,t,'j')+1.325+1.445*b/norm)
            lip=(k*(skin.x(s+r*a,z+r*b)-.036),s+r*a,z+r*b)
            assert abs(lip[0])>x+.05
            def ring(R,depth):return k*(x-depth),s+R*a,z-.090+R*b
            rows.append([lip,ring(.300,0),ring(.308,.018),ring(.328,0),edge])
        for prev,curr in zip(rows[-1:]+rows[:-1],rows):
            for j,m in enumerate(('chalk','deck','deck','chalk')):
                absolute(m,[prev[j],prev[j+1],curr[j+1],curr[j]][::k])
