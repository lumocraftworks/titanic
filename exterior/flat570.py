"""Study 570. No. 6 Orlop edges and pocket over the machinery gate at O."""
from bisect import bisect_right
from return338 import PEAK

# Derived from the fitted ER slide and guides. These are installation trials.
C=90.5*.0254
L,R=C-.516,C+.516
W=.008
DEPTH=.074

def pocket(panel,s,a,b,span,H):
    # Reuse the existing machinery ceiling, leaving the moving hardware clear.
    fore,aft=s-DEPTH,s+DEPTH
    def slab(a,b,l,r,h,d):
        panel(a,b,l,r,h,d)
    for u,v in ((a,fore),(aft,b)):
        slab(u,v,-span,span,H,.10)
    for l,r in ((-span,L),(R,span)):
        slab(fore,aft,l,r,H,.10)
    # The lift and guides rise inside a closed recess between holds.
    for u,v in ((fore-W,fore),(aft,aft+W)):
        slab(u,v,L-W,R+W,H+.10,4.33-(H+.10))
    for l,r in ((L-W,L),(R,R+W)):
        slab(fore,aft,l,r,H+.10,4.33-(H+.10))
    slab(fore-W,aft+W,L-W,R+W,4.33,.015)

def finish(q,batches,hull):
    # Use the existing hold floor polygon edges verbatim, including the
    # closed extension to P. Add only the absent strips at their sides.
    from frame204 import DIVISIONS
    O=DIVISIONS[5]
    z=q.levels['AftStore']
    a,b=q.cargo37[4][3],q.cargo37[5][2]
    fore,aft=O-DEPTH-W,O+DEPTH+W
    assert a<fore<aft<b and abs(z-q.levels['ER']-2.90)<1e-5
    v,f=batches[('shell','deck','Hold6')]
    inner={}
    for x,y,h in v:
        if abs(h-z)<1e-5 and x>0:inner[round(-y,4)]=x
    assert min(inner)==b and max(inner)==PEAK
    verts,faces=batches.setdefault(('shell','deck','Flat570'),([],[]))
    def slab(U,V,l,r,L,R,sign=1):
        i=len(verts)
        verts.extend([(sign*l,-U,z),(sign*L,-V,z),(sign*R,-V,z),(sign*r,-U,z)])
        faces.append(tuple(range(i,i+4))[::sign])
    # Bridge 170 mm between the two end linings except at the lifting well.
    for u,v in ((a,fore),(aft,b)):
        slab(u,v,-3,3,-3,3)
    slab(fore,aft,-3,L-W,-3,L-W)
    slab(fore,aft,R+W,3,R+W,3)
    def width(rows):
        order=sorted(rows)
        def interp(s):
            if s in rows:return rows[s]
            i=bisect_right(order,s)
            assert 0<i<len(order)
            l,r=order[i-1:i+1]
            return rows[l]+(rows[r]-rows[l])*(s-l)/(r-l)
        return interp
    edge=width(inner)
    hull.calc_loop_triangles()
    xyz=[tuple(v.co) for v in hull.vertices]
    sides={1:{},-1:{}}
    for tri in hull.loop_triangles:
        pts=[xyz[i] for i in tri.vertices]
        if max(-y for x,y,h in pts)<a or min(-y for x,y,h in pts)>PEAK:continue
        for (x,y,h),(X,Y,H) in zip(pts,pts[1:]+pts[:1]):
            if (h<z)==(H<z):continue
            t=(z-h)/(H-h)
            u=x+t*(X-x)
            s=round(-y-t*(Y-y),7)
            side=sides[1 if u>0 else -1]
            assert abs(side.get(s,abs(u))-abs(u))<.0001
            side[s]=abs(u)
    for sign,rows in sides.items():
        outer=width(rows)
        marks=sorted({a,*inner,*[u for u in rows if a<u<PEAK]})
        for u,v in zip(marks,marks[1:]):
            l,r=(3,3) if v<=b else (edge(u),edge(v))
            assert min(outer(u)-l,outer(v)-r)>.18
            slab(u,v,l,outer(u),r,outer(v),sign)
