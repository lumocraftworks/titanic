"""No. 1 through hatch. Symons 11370–11410, exhibit 14b and Plate V.
The observation establishes open grating at mid-hatch during the casualty.
The extent, bars, linings and securing details are fitted, no walking deck.
"""
def install(q,nav,box):
    centre=q.hatchStations[0]
    assert centre==-13.75  # register the neighbouring spiral with this trunk
    a,b=centre-6*.3048,centre+6*.3048
    w=7*.3048
    c,d,g=(q.levels[h] for h in ('L','U','g'))
    def plate(m,l,r,f,t,z,h):
        assert l<r and f<t and h>0
        box('shell',m,(l+r)/2,(f+t)/2,z,r-l,t-f,h)
    def collar(m,x,front,back,z,top):
        for l,r in [(-x,-w),(w,x)]:plate(m,l,r,front,back,z,top-z)
        for f,t in [(front,a),(b,back)]:plate(m,-w,w,f,t,z,top-z)
    # Continuous lining inside the existing E-G enclosures, then through
    # the cut D flooring and up to the margins of the C passage.
    collar('iron',w+.04,a-.04,b+.04,g,d-.085)
    collar('chalk',2.32,-15.65,-11.72,d-.085,c-.11)
    collar('iron',2.32,-15.65,-11.85,c-.11,c)
    # Free sides face the crew passage. Aft, keep the carpenter's wall.
    collar('iron',2.18,-15.625,-11.895,c,c+.23)
    nav['obstacles'].append(['L',-15.625,-11.85,-2.18,2.18])
    nav['obstacles'].append(['U',-15.65,-11.72,-2.32,2.32])
    # Supported transverse grating over longitudinal bearers. The openings
    # are real even with the bow detail streamed out. No collision proxy
    # permits the camera to step on the bars.
    for i in range(1,30):
        s=a+(b-a)*i/30
        plate('iron',-w,w,s-.011,s+.011,c+.192,.038)
    for i in range(1,24):
        x=-w+2*w*i/24
        plate('iron',x-.013,x+.013,a,b,c+.192-(.093 if i%6==0 else .032),
              .093 if i%6==0 else .032)
    # G cover remains continuously shut. No access through the cargo seal.
    plate('iron',-w,w,a,b,g,.22)
    plate('port',-w,w,a,b,g+.22,.04)
    for i in (-1,1):
        x=i*(w-.095)
        plate('deck',x-.043,x+.043,a,b,g+.26,.04)
        s=centre+i*(6*.3048-.095)
        plate('deck',-w+.138,w-.138,s-.043,s+.043,g+.26,.04)
