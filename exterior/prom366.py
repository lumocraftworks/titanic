"""Covered forward promenade, both sides of Nos. 2 and 3. See study 366."""
from math import cos,sin,tau
from fittings import Parts

BEAMS=tuple(.47+1.8288*i for i in range(9))
TRUNK=10*.3048

def build(q,batches,deck):
    # Parts +v points forward. Sample the actual deck under each shoe.
    def pt(x,s,h):return (x,-s,deck(x,s,'U')+h)
    def level(x,s):return deck(x,s,'U')
    frame=Parts(batches,'HatchBands366','well',(0,0,0))
    detail=Parts(batches,'Detail.HatchRivets366','well',(0,0,0))
    # Reuse the existing four corner angles. The band ends meet the
    # flanges. Leave the cargo trunks separate from the circulation model.
    for i,feet in [(1,16.5),(2,12)]:
        centre=q.hatchStations[i]
        half=feet*.3048/2
        for k in (-1,1):
            x=k*(TRUNK+.016)
            a,b=centre-half+.24,centre+half-.24
            for h,w,H in [(.084,.03,.16),(.173,.058,.018),(2.52,.05,.115)]:
                frame.girder('chalk',pt(x,a,h),pt(x,b,h),w,H,True)
            # Angle stiffeners on the two exposed long sides.
            for t in [centre-half/3,centre+half/3]:
                for X,W,S,D in [(x,.03,t,.105),(x+k*.04,.06,t-.043,.019)]:
                    frame.box('chalk',X,-S,level(X,S)+.182,W,D,2.28,True)
                for j in range(8):
                    u=t+.022
                    detail.rod('iron',pt(x+k*.012,u,.30+j*.29),
                               pt(x+k*.027,u,.30+j*.29),.014,True,6)
            for hand in (-1,1):
                t=centre+hand*(half-.12)
                for j in range(9):
                    detail.rod('iron',pt(x+k*.008,t,.135+j*.28),
                               pt(x+k*.022,t,.135+j*.28),.015,True,6)
            # Across each short side follow the crown in four chords.
            for j in range(4):
                ab=[-TRUNK+.24+(TRUNK-.24)*m/2 for m in (j,j+1)]
                for h,w,H in [(.084,.03,.16),(.173,.054,.018),(2.52,.05,.115)]:
                    t=centre+k*(half+.016)
                    frame.girder('chalk',*(pt(v,t,h) for v in ab),w,H,True)
    # Fit the missing top flange and knee to each beam at its own
    # station. Bridge the clear spans across the centre only outside hatches.
    steel=Parts(batches,'BeamKnees366','well',(0,0,0))
    wires=Parts(batches,'Detail.Circuit366','well',(0,0,0))
    for k in (-1,1):
        for t in BEAMS:
            side=9.94 if t<6 else 11.22
            A,B=k*TRUNK,k*side
            steel.girder('chalk',pt(A,t,2.603),pt(B,t,2.603),.116,.023,True)
            inside=k*(side-.107)
            # Small triangular web between the side and beam underside.
            steel.sweep('chalk',[[pt(inside,t+v,1.995),pt(inside,t+v,2.359),
                       pt(inside-k*.39,t+v,2.359)] for v in (-.012*k,.012*k)],True)
            if all(abs(t-q.hatchStations[i])>d*.1524+.07 for i,d in [(1,16.5),(2,12)]):
                for h,w,H in [(2.488,.033,.21),(2.371,.128,.024),(2.603,.116,.023)]:
                    steel.girder('chalk',pt(0,t,h),pt(A,t,h),w,H,True)
            # Branch cables beneath the beam, outside the ladder openings.
            x=k*8.66
            wires.box('iron',x,-t,level(x,t)+2.303,.132,.048,.056,True)
            for sign in (-1,1):
                X=x+.038*sign
                wires.rod('buff',pt(X,t,2.296),pt(X,t,2.304),.012,True,6)
        for u,v in zip(BEAMS,BEAMS[1:]):
            for offset in (-.017,.017):
                x=k*8.66+offset
                wires.rod('iron',pt(x,u+.024,2.32),pt(x,v-.024,2.32),.011,True,6)
        for t in BEAMS[1::3]:
            # Unlit fitting. Socket and guard inferred, not an illumination source.
            x=k*8.66
            d=Parts(batches,'Detail.Guard366','well',(x,t,level(x,t)+2.30))
            d.rod('iron',(0,0,0),(0,0,-.05),.081,True,12)
            d.rod('deck',(0,0,-.05),(0,0,-.11),.052,True,10)
            def ring(r,z):return [(r*cos(i*tau/12),r*sin(i*tau/12),z) for i in range(12)]
            d.sweep('chalk',[ring(r,z) for r,z in [(.016,-.232),(.052,-.202),(.056,-.145),(.034,-.104)]],True)
            for i in range(6):
                a=i*tau/6
                d.pipe('iron',[(cos(a)*r,sin(a)*r,z) for r,z in [(.068,-.05),(.075,-.20),(.036,-.246),(.006,-.25)]],.004,True,5)
    guards(q,batches,deck)

def guards(q,batches,deck):
    """Two aft ladder openings. The forward ends must stay open."""
    a,b,_=q.lower['afterPair']
    half=q.wellStairs['fore']['width']+.0275
    posts=Parts(batches,'LadderGuard366','well',(0,0,0))
    def pt(x,s,h):return (x,-s,deck(x,s,'U')+h)
    for k in (-1,1):
        c=k*q.lower['offset']
        for sign in (-1,1):
            x=c+sign*half
            # Existing inclined handrail already supplies the forward post.
            for j in range(4):
                t=a+(b-a)*j/3
                if j:posts.rod('iron',pt(x,t,.04),pt(x,t,.99),.024,True,10)
                for h,r,H in [(0,.064,.029),(.029,.043,.075),(.46,.036,.046),(.93,.038,.065)]:
                    posts.rod('iron',pt(x,t,h),pt(x,t,h+H),r,True,10)
            for h,r in [(.48,.016),(.96,.025)]:
                posts.rod('iron',pt(x,a,h),pt(x,b,h),r,True,10)
            posts.girder('chalk',pt(x,a,.054),pt(x,b,.054),.028,.108,True)
        for h,r in [(.48,.016),(.96,.025)]:
            posts.rod('iron',pt(c-half,b,h),pt(c+half,b,h),r,True,10)
        posts.girder('chalk',pt(c-half,b,.054),pt(c+half,b,.054),.028,.108,True)
