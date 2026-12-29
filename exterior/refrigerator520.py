"""One low lateral door through N, abaft the dynamo room. Study 520."""
from doors29 import leaves
from fittings import Parts
from slides287 import lateral, WIDTH, SILL

LEVEL='AftStore'
N=177.6244
X=-4*.3048
HEIGHT=63*.0254
L,R=X-WIDTH/2,X+WIDTH/2
HEAD=HEIGHT+SILL
FRAME=HEAD+.064
FORE=177.49
CARGO=178.


def split_stop(nav,a,b,left=-15,right=15):
    nav['obstacles'].extend([[LEVEL,a,b,left,L],[LEVEL,a,b,R,right]])


def upper_panel(q,panel,end):
    # Only the upper portion of the machinery casing. Preserve the full
    # lower partition below Orlop, independent of the ER slide on starboard.
    assert end==N
    base=q.levels[LEVEL]-q.levels['ER']
    assert 2.72<base<5.7-FRAME
    for l,r in [(-8.8,L-.06),(R+.06,8.8)]:
        panel(N-.07,N,l,r,2.72,2.98)
    panel(N-.07,N,L-.06,R+.06,2.72,base-.06-2.72)
    for l,r in [(L-.06,L),(R,R+.06)]:
        panel(N-.07,N,l,r,base-.06,.06)
    panel(N-.07,N,L-.06,R+.06,base+FRAME,5.7-base-FRAME)


def fore_closure(wall,side,s,h,j):
    # Preserve the original two corners and the loft interpolation on
    # every horizontal band. The new cut is on the port half only.
    assert s==CARGO
    wall([(0,s,h),(R,s,h),(R,s,j),(0,s,j)])
    wall([(L,s,h),side(s,h),side(s,j),(L,s,j)])
    if j>HEAD:
        t=max(h,HEAD)
        wall([(R,s,t),(L,s,t),(L,s,j),(R,s,j)])


def insulated_end(d,sheet,profile,a,start,w,skin,pack,high):
    # Carry every board joint into the opening on BOTH cheeks, preserving
    # its 3 mm groove. Cut the outer skin too and close the exposed fill.
    assert a==CARGO and all(abs(h-HEAD)>.004 for h,_ in profile)
    bottom=[p for p in profile if p[0]<HEAD]+[(HEAD,0)]
    top=[(HEAD,0)]+[p for p in profile if p[0]>HEAD]
    for hand,u in [(-1,L),(1,R)]:
        outer=[(hand*(w+e),-start+e,h) for h,e in profile]
        edge=[(u,-start+e,h) for h,e in profile]
        sheet([outer,edge] if hand>0 else [edge,outer])
        cheek=[(u,-start+e,h) for h,e in bottom]
        back=[(u,-a-.02,h) for h,e in bottom]
        sheet([cheek,back] if hand>0 else [back,cheek])
        x=hand*(w+pack)
        d.box('deck',(x+u)/2,-a-.02-skin/2,0,abs(x-u),skin,high,True)
    sheet([[(u,-start+e,h) for h,e in top] for u in (R,L)])
    d.box('deck',X,-a-.02-skin/2,HEAD,WIDTH,skin,high-HEAD,True)
    sheet([[(u,-s,HEAD) for s in (a+.02,start)] for u in (R,L)])


def install(q,nav,batches):
    z=q.levels[LEVEL]
    t=Parts(batches,'Refrigerator520','after',(0,0,z))
    def piece(a,b,l,r,h,top,m='chalk'):
        assert a<b and l<r and h<top
        t.box(m,(l+r)/2,-(a+b)/2,h,r-l,b-a,top-h)
    # Recess the forward finish around the bolt heads and clipped wrench.
    for l,r in [(-4,L-.13),(R+.13,4)]:
        piece(FORE,N-.07,l,r,0,2.62)
    piece(FORE,N-.07,L-.13,R+.13,FRAME,2.62)
    split_stop(nav,FORE,177.52,-4,4)
    for l,r in [(L-.06,L),(R,R+.06)]:
        piece(N-.075,N+.075,l,r,0,FRAME,'iron')
    # Deck and lining round the moving mechanism. Close the slot at the
    # shoulders, leaving room aft of N for the spindle and two pinions.
    piece(FORE,N-.07,L-.13,R+.13,-.06,0,'deck')
    piece(N-.07,N,L,R,-.06,0,'deck')
    piece(N,CARGO,-1.85,.44,-.06,0,'deck')
    piece(N,177.94,-1.85,.44,2.14,2.19)
    for l,r in [(-1.85,-1.8),(.39,.44)]:
        piece(N,177.94,l,r,0,2.14)
    for l,r in [(-1.85,L),(R,.44)]:
        piece(177.94,CARGO,l,r,0,2.19)
    piece(177.94,CARGO,L,R,HEAD,2.19)
    for l,r in [(L-.02,L),(R,R+.02)]:
        piece(CARGO,CARGO+.02,l,r,0,HEAD,'deck')
    piece(CARGO,CARGO+.02,L,R,HEAD,HEAD+.02,'deck')
    nav['obstacles'].extend([[LEVEL,FORE,CARGO+.2104,-2,L],[LEVEL,FORE,CARGO+.2104,R,.44]])
    nav['areas'].append([LEVEL,FORE-.04,CARGO+.24,L,R])
    nav['pass520']=[[x,s,LEVEL] for x,s in [
        (-1.42,176.605),(X,176.605),(X,178.54),(-1.80,178.54)]]
    nav['lowerPaths'].append(nav['pass520'])
    # Preserve the older feedback numbers. Append after both 519 leaves.
    lateral(batches,lambda x,s,k:q.levels[k],N,X,LEVEL,'after',
            'Orlop · N bulkhead',520,'X174',face=1)
    assert abs(leaves[-1]['h']-HEIGHT)<1e-6
    nav['leaves'].append(leaves[-1])
