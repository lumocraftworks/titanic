"""Unpierced Orlop flat around the dry inspection bay, forepeak to A."""
from frame204 import DIVISIONS
from peaks52 import PEAK526, UPPER_A

def roof(batches, hull, deck):
    return fill(batches,hull,deck,'Peak','PeakRoof562',PEAK526[3],DIVISIONS[0])

def fill(batches,hull,deck,level,name,span,A):
    # Follow the triangulated shell, not an idealised set of half breadths.
    # Preserve the 526 landing and the flat plane between its two sides.
    # Outside that width use a second plane through the nominal crown at
    # 3.3 m. The keel-side tank below is one volume, not a second deck.
    a,b=-28.22,UPPER_A[0]
    rims=[]
    step=.085
    slope=(deck(3.3,A,level)-deck(span,A,level))/(3.3-span)
    def point(hand,s,w,d):
        return (hand*w,-s,deck(span,s,level)+slope*max(0,w-span)-d)
    vertices,faces=batches.setdefault(('shell','deck',name),([],[]))
    def put(pts,reverse=False):
        pts=list(dict.fromkeys(pts))
        if len(pts)<3:return
        start=len(vertices)
        vertices.extend(pts)
        faces.append(tuple(range(start,start+len(pts)))[::-1 if reverse else 1])

    hull.calc_loop_triangles()
    raw=[tuple(v.co) for v in hull.vertices]
    triangles=[]
    for t in hull.loop_triangles:
        tri=[raw[i] for i in t.vertices]
        if all(-y>A for x,y,z in tri):continue
        if min(p[2] for p in tri)>-11 or max(p[2] for p in tri)<-15.5:continue
        triangles.append(tri)
    def trace(hand,d):
        knots={}
        for tri in triangles:
            for l,r,k in [(0,span,0),(span,5,slope)]:
                # The deck plane cuts one line through each shell triangle.
                # Clip that line to the half breadths of the current facet.
                seg=[]
                for i,(x,y,z) in enumerate(tri):
                    X,Y,Z=tri[i-1]
                    u=z-deck(span,-y,level)-k*(hand*x-span)+d
                    v=Z-deck(span,-Y,level)-k*(hand*X-span)+d
                    if (u<0)==(v<0):continue
                    f=u/(u-v)
                    seg.append((-y-(Y-y)*f,hand*(x+(X-x)*f)))
                if not seg:continue
                (s,w),(t,W)=sorted(seg,key=lambda p:p[1])
                if W<l or w>r:continue
                for V in [max(l,w),min(r,W)]:
                    S=s+(t-s)*(V-w)/(W-w) if W>w else s
                    key=round(S,9)
                    assert abs(knots.get(key,V)-V)<.00001
                    knots[key]=V
        line=sorted(knots.items())
        assert line[0][1]<.00001 and line[-1][0]>=A
        line[0]=(line[0][0],0.)
        for S in [a,b,A]:
            if S in knots:continue
            i=next(i for i,(s,_) in enumerate(line) if s>S)
            (s,w),(t,W)=line[i-1:i+1]
            line.insert(i,(S,w+(W-w)*(S-s)/(t-s)))
        return [(s,w) for s,w in line if s<=A]

    for hand in [-1,1]:
        back=[]
        for d in [0.,step]:
            line=trace(hand,d)
            if not d:rims.append(line)
            flip=(hand<0)!=(d>0)
            def p(s,w):return point(hand,s,w,d)
            for (s,w),(t,W) in zip(line,line[1:]):
                if s<a or t>b:
                    put([p(s,0),p(t,0),p(t,min(W,span)),p(s,min(w,span))],flip)
                if max(w,W)>span:
                    put([p(s,span),p(t,span),p(t,max(W,span)),p(s,max(w,span))],flip)
            back.append([p(A,w) for w in [0,span,line[-1][1]]])
        # Return only across the thickness at the aft edge. The outer edge ends on
        # the hull triangles directly, without a second coplanar skin.
        top,bottom=back
        for i in [0,1]:put([top[i],bottom[i],bottom[i+1],top[i+1]],hand<0)
    return rims
