"""Correct three symbols misread as scuttles on the two elevation drawings."""
from math import cos, sin, tau, hypot

def surface(q,skin,side,s,z,diameter):
    if (side,s,z,diameter)==(-1,140.35,-12.39,.23):
        # Filled, unlabelled symbol. No claim for a pipe or a through opening.
        y=skin.sheer(s)+z
        skin.patch(side,'SideMark','iron',
                   [(s-.115*cos(i*tau/24),y+.115*sin(i*tau/24),.032) for i in range(24)],
                   [tuple(range(24))],'shell')
        return True
    if (s,z,diameter)!=(91.5,-12.08,.51):return False
    # Board of Trade mark between frames 1A and 1F. Centre one inch
    # below the 34 ft 6 in upper edge of the two-inch summer line.
    station=92.06
    y=q.keel+413*.0254
    def pt(x,h,d=.033):
        return station-side*x,y+h,d
    skin.strip(side,'LoadMark','chalk',
               [[pt(r*cos(i*tau/32),r*sin(i*tau/32),.032) for r in (.1016,.1524)]
                 for i in range(33)],'shell')

    def bar(a,b,c,e,w):
        dx,dh=c-a,e-b
        k=w/(2*hypot(dx,dh))
        u,v=-dh*k,dx*k
        skin.patch(side,'LoadScale','chalk',
                   [pt(a-u,b-v),pt(c-u,e-v),pt(c+u,e+v),pt(a+u,b+v)],[(0,1,2,3)],'shell')

    # Signs follow the observer on either side. The seasonal scale is
    # always forward. Only the side carrying the scale reverses.
    bar(-.2286,0,.2286,0,.0508)
    x=side*.5588
    bar(x,-.254,x,.2413,.0508)
    bar(x,.2159,x-side*.254,.2159,.0508)
    for v in (0,-.2286):bar(x,v,x+side*.254,v,.0508)
    glyphs={
        'B':['0600','063645443303','033342413000'],
        'T':['0646','2620'],
        'F':['000646','0343'],
        'W':['0610233046'],
        'S':['46160504133342413000']
    }
    def letter(name,a,b,k):
        for path in glyphs[name]:
            p=[(a+int(u)*k,b+int(v)*k) for u,v in zip(path[::2],path[1::2])]
            for l,r in zip(p,p[1:]):bar(*l,*r,k*.75)
    letter('B',-.23,.031,.019)
    letter('T',.148,.031,.019)
    letter('F',side*.3048-.035,.246,.0068)
    letter('W',side*.3048,.246,.0068)
    letter('S',side*.8128-.013,.03,.0068)
    letter('W',side*.8128-.013,-.2,.0068)
    return True
