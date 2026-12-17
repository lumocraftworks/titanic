"""Applied attributes on the upper landing clock panel. See study 222."""
from math import sin, cos, tau


def emblems(d):
    # Local +x is the observer's left, y projects toward the A Deck approach.
    def oval(cx, cy, cz, w, depth, height):
        rows = []
        for i in range(-3, 4):
            a = i * .48
            rows.append([(cx + w*cos(a)*cos(t), cy + depth*cos(a)*sin(t),
                          cz + height*sin(a)) for t in (j*tau/12 for j in range(12))])
        d.sweep('deck', rows, True)

    # Honour. Fit the globe into the existing carved circle. Only the
    # projecting meridian and equator are modelled, no invented geography.
    oval(.71, .193, .928, .091, .078, .092)
    for along in (True, False):
        arc = []
        for j in range(-6, 7):
            r = .092*sin(j*.245)
            arc.append((.71 + (r if along else 0), .193 + .078*cos(j*.245),
                        .928 + (0 if along else r)))
        d.pipe('deck', arc, .005, True, 5)
    # The tablet's old front plane is y=.2305. Fit the edge rolls and grip.
    for h in (1.396, 1.709):
        d.rod('deck', (.587,.237,h),(.787,.237,h),.017,True,10)
    for x in (.614, .760):
        d.rod('deck', (x,.235,1.405),(x,.235,1.694),.007,True,6)
    oval(.678,.253,1.432,.041,.033,.032)
    oval(.752,.266,1.592,.046,.033,.033)
    d.rod('deck', (.668,.231,1.526),(.827,.304,1.661),.008,True,7)
    # Glory. A pair of tapering leaves at each point along the oval wreath.
    for j in range(16):
        a = j*tau/16
        x, z = -.72 + .119*cos(a), .915 + .065*sin(a)
        for side in (-1,1):
            def point(u, v, y):
                return x-u*sin(a)+side*v*cos(a), .174+y, z+u*cos(a)+side*v*sin(a)
            d.add('deck', [point(-.011,0,-.005),point(.005,.024,.015),
                           point(.027,.032,.023),point(.018,.004,.017),
                           point(.009,.014,.029),point(.009,.014,-.005)],
                  [(i,(i+1)%4,4) for i in range(4)] +
                  [((i+1)%4,i,5) for i in range(4)], True)
    # Grips at the branch and returning wrist. Keep the parent poses.
    oval(-.554,.166,2.104,.041,.040,.051)
    oval(-.949,.239,1.335,.041,.035,.049)
