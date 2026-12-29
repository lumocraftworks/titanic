"""No. 1 cargo deck levels and closed openings. See study 563."""
from bisect import bisect_right
import return596

def finish(ctx,t,stations,sections,H,u,v,r):
    q,_,_,batches,deck,_=ctx
    step,rim,axis=q.cargo563
    z=q.levels['ForeLower']
    assert abs(z+step+H-q.levels['Peak'])<.00001
    # Build both plates in the local frame already used by the hold
    # channels. Only the long edges of the working bay follow the lining.
    def panel(pts,material='deck',reverse=False):
        t.add(material,[(x,-s,h) for x,s,h in pts],[(3,2,1,0) if reverse else (0,1,2,3)])
    for hand in (-1,1):
        for U,V in zip(stations,stations[1:]):
            x=hand*r if u<=U and V<=v else 0
            for i,h in [(0,0),(-1,H+step)]:
                L,R=hand*sections[U][i],hand*sections[V][i]
                panel([(x,U,h),(x,V,h),(R,V,h),(L,U,h)],reverse=hand<0)
                panel([(x,U,h-step),(x,V,h-step),(R,V,h-step),(L,U,h-step)],
                      'chalk',hand>0)
                panel([(L,U,h-step),(R,V,h-step),(R,V,h),(L,U,h)],'iron',hand>0)
    for s in [stations[0],stations[-1]]:
        for i,h in [(0,0),(-1,H+step)]:
            # The side plates continue to B on either side of the casing.
            w=return596.INNER if s==stations[-1] else sections[s][i]
            panel([(-w,s,h-step),(w,s,h-step),(w,s,h),(-w,s,h)],'iron',s==stations[0])
    for h in [0,H+step]:
        for x in [-r,r]:
            panel([(x,u,h-step),(x,v,h-step),(x,v,h+rim),(x,u,h+rim)],'iron',x<0)
        for s in [u,v]:
            panel([(-r,s,h-step),(r,s,h-step),(r,s,h+rim),(-r,s,h+rim)],'iron',s==v)
        # Independent board covers. Width, thickness, seams and beam sizes
        # are fit choices. Preserve the 204 trimmed transverse channels.
        t.box('deck',0,-(u+v)/2,h+rim-.055,2*r,v-u,.055)
        t.box('iron',0,-(u+v)/2,h+rim-.205,2*r,.090,.15,True)
        for j in range(1,14):
            x=-r+j*2*r/14
            panel([(x-.003,u,h+rim+.002),(x-.003,v,h+rim+.002),
                   (x+.003,v,h+rim+.002),(x+.003,u,h+rim+.002)],'iron')
    # Apply the same sheer to all local fittings, ribs and plate seams.
    # The shell already contains other families using HoldFrame204.
    for key,(vs,fs) in t.batches.items():
        points,faces=batches.setdefault(key,([],[]))
        start=len(points)
        points.extend((x,y,Z+deck(axis,-y,'ForeLower')-z) for x,y,Z in vs)
        faces.extend(tuple(i+start for i in f) for f in fs)

def bottom(q,batches,hull):
    # At A use the aft face of the tank seal. The lower profile of the
    # fitted keel rises forward in facets. Smooth its short step near -17.
    from frame204 import DIVISIONS
    A,B=DIVISIONS[:2]
    inn=A+.074
    depth=5.25*.3048
    profile=[(inn,.658),(-21,.46),(-17,.205),(-15,0),(B,0)]
    vertices,faces=batches.setdefault(('shell','deck','TankTop563'),([],[]))
    hull.calc_loop_triangles()
    raw=[tuple(v.co) for v in hull.vertices]
    triangles=[]
    for t in hull.loop_triangles:
        pts=[raw[i] for i in t.vertices]
        if min(-p[1] for p in pts)>B or max(-p[1] for p in pts)<inn:continue
        if min(p[2] for p in pts)>-21.95 or max(p[2] for p in pts)<-23:continue
        triangles.append(pts)
    for (a,h),(b,k) in zip(profile,profile[1:]):
        def level(s):return q.keel+depth+h+(s-a)*(k-h)/(b-a)
        for hand in (-1,1):
            points={}
            for pts in triangles:
                for (x,y,z),(X,Y,Z) in zip(pts,pts[1:]+pts[:1]):
                    p=z-level(-y)
                    r=Z-level(-Y)
                    if (p<0)==(r<0):continue
                    t=p/(p-r)
                    w=hand*(x+t*(X-x))
                    if w>0:points[round(-y+t*(y-Y),7)]=w-.001
            keys=sorted(points)
            def width(s):
                if s in points:return points[s]
                j=bisect_right(keys,s)
                assert 0<j<len(keys)
                L,R=keys[j-1],keys[j]
                return points[L]+(points[R]-points[L])*(s-L)/(R-L)
            marks=[a]+[s for s in keys if a<s<b]+[b]
            for s,t in zip(marks,marks[1:]):
                index=len(vertices)
                vertices.extend([(0,-s,level(s)),(0,-t,level(t)),
                                 (hand*width(t),-t,level(t)),(hand*width(s),-s,level(s))])
                faces.append(tuple(range(index,index+4))[::hand])
