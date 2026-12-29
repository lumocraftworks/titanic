"""Tank side of bulkhead A. Keep both faces below the Orlop plate."""
from frame204 import DIVISIONS
from peaks52 import PEAK526

def seal(batches,hull,deck):
    A=DIVISIONS[0]
    span=PEAK526[3]
    # Thickness follows the upper model partition as a visual estimate.
    # Hold No. 1 starts at -22.31. No. 1 inspection floor is not extended.
    aft=A+.074
    slope=(deck(3.3,A,'Peak')-deck(span,A,'Peak'))/(3.3-span)
    def ceiling(x):
        return deck(span,A,'Peak')-.085+slope*max(0,abs(x)-span)
    verts,faces=batches.setdefault(('shell','chalk','Seal562'),([],[]))
    def add(points):
        start=len(verts)
        verts.extend(points)
        faces.append(tuple(range(start,len(verts))))

    hull.calc_loop_triangles()
    xyz=[tuple(v.co) for v in hull.vertices]
    lines=[{} for _ in range(2)]
    for tri in hull.loop_triangles:
        p=[xyz[i] for i in tri.vertices]
        if min(-y for x,y,z in p)>aft or max(-y for x,y,z in p)<A:continue
        for (x,y,z),(X,Y,Z) in zip(p,p[1:]+p[:1]):
            for s,pts in zip((A,aft),lines):
                if (-y<s)==(-Y<s):continue
                f=(s+y)/(y-Y)
                w=round(x+(X-x)*f,9)
                h=z+(Z-z)*f
                if h>-14:continue
                assert abs(pts.get(w,h)-h)<.00001
                pts[w]=h
    tops=[]
    for s,line in zip((A,aft),lines):
        assert line[0]<-23
        edges=[]
        for hand in (-1,1):
            samples=sorted((hand*x,h) for x,h in line.items() if hand*x>=0)
            i=next(i for i,(x,h) in enumerate(samples) if h>=ceiling(x))
            u,y=samples[i-1]
            v,z=samples[i]
            assert u>span
            w=u+(v-u)*(ceiling(u)-y)/(z-y-ceiling(v)+ceiling(u))
            edges.append([(hand*x,-s,h) for x,h in samples[:i]]+[(hand*w,-s,ceiling(w))])
        # From port down to the keel and back up to starboard. The two
        # plane faces touch the actual shell without copying its plating.
        perimeter=edges[0][:0:-1]+edges[1]
        top=[perimeter[0],(-span,-s,ceiling(span)),(span,-s,ceiling(span)),perimeter[-1]]
        tops.append(top)
        ring=perimeter+top[-2:0:-1]
        for a,b in zip(ring,ring[1:]+ring[:1]):
            assert a[0]*(b[2]+18)-b[0]*(a[2]+18)>0
            add([(0.,-s,-18.),*([b,a] if s==A else [a,b])])
    front,back=tops
    for i in range(3):
        add([front[i],back[i],back[i+1],front[i+1]])
