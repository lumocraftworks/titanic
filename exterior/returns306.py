"""Second-class D alleys. Model stations in metres, see studies 301 and 306."""
INNER=2.90
OUTER=4.25
ENTRY=178.85
MOUTH=1.20
# Study 368 aligns the passage to the midpoint between projected hatch edges.
CROSS=193.43
BAND=.80
LINING=.08
CASE=187.15

def build(q,nav,area,solid,box):
    level='j'
    z=q.levels[level]
    fore=q.secondClass['saloon'][1]
    aft=q.wellStairs['aft']['stations'][0]
    _,es,ex,ew=next(v for v in q.passage['doors'] if v[0]=='k' and v[1]>180)
    assert abs(ex-INNER)<.001
    u,v=ENTRY-MOUTH/2,ENTRY+MOUTH/2
    a,b=CROSS-BAND/2,CROSS+BAND/2
    def block(mat,l,r,s,t,h,H):
        box('shell',mat,(l+r)/2,(s+t)/2,z+h,r-l,t-s,H)
    def surround(l,r,s,t):
        solid(level,s,t,l,r,2.77)
    def floor(l,r,s,t):
        block('deck',l,r,s,t,-.12,.12)
    def lid(l,r,s,t):
        block('chalk',l,r,s,t,2.68,.09)
    for hand in (-1,1):
        def span(x,y):return sorted((hand*x,hand*y))
        l,r=span(INNER,OUTER)
        area(level,fore,aft,l,r)
        # E's crossing already contributes both faces over this interval.
        floor(l,r,fore,es-ew/2)
        floor(l,r,es+ew/2,aft)
        # Leave the dining lobby's existing three-metre overhead in place.
        lid(*span(3,OUTER),fore,179.65)
        lid(l,r,179.65,aft)
        from branches308 import passages
        passages(q,nav,area,solid,box,hand,OUTER,fore,aft)
        # The dining saloon and after entrance already enclose both ends.
        for s,t in [(fore-.06,fore+.06),(aft-.048,aft+.048)]:
            nav['obstacles'].append([level,s,t,l,r])
        x,y=span(INNER-.05,INNER+.05)
        for s,t in [(fore,u),(v,179.61),(CASE+.04,a),(b,aft)]:
            surround(x,y,s,t)
        # Lower.second builds this stair side on D. Keep the walking strip
        # separate even where the landing below has a transverse opening.
        nav['obstacles'].append([level,179.61,CASE+.04,*span(INNER-.11,INNER+.11)])
        block('chalk',x,y,u,v,2.18,.59)
        for s,t in [(u-.065,u),(v,v+.065)]:
            block('deck',x-.023,y+.023,s,t,0,2.18)
        block('deck',x-.023,y+.023,u-.065,v+.065,2.18,.065)
    area(level,a,b,-INNER,INNER)
    floor(-INNER,INNER,a,b)
    lid(-INNER,0,a,b)
    lid(0,INNER,a,b)
    from rooms367 import build as fore_rooms
    from rooms368 import build as inner_rooms
    fore_rooms(q,nav,area,solid,box)
    inner_rooms(q,nav,area,solid,box)
    from rooms364 import build as middle
    from rooms365 import build as after
    middle(q,nav,area,solid,box)
    after(q,nav,area,solid,box)
