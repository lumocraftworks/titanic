"""Shell surface coordinates for exterior details. s aft, z above model datum."""
from math import ceil,cos,sin,tau
from mathutils.bvhtree import BVHTree

def zone(s):
    for end,key in [(0,'bow'),(15.24,'well'),(65,'bridge'),(128,'amidships'),(184,'after')]:
        if s<end:return key
    return 'stern'

class Skin:
    def __init__(self,batches,verts,faces,curve,sheer):
        self.batches,self.curve,self.sheer=batches,curve,sheer
        self.tree=BVHTree.FromPolygons(verts,[p for p,_ in faces])
    def x(self,s,h):
        if h>=-3.38+.7*self.sheer(s):return self.curve(s)
        v=self.tree.ray_cast((18,-s,h),(-1,0,0))[0]
        return v.x if v and v.x>.05 else None
    def patch(self,side,key,m,pts,faces,section):
        data=[]
        for s,h,d in pts:
            x=self.x(s,h)
            if x is None:return
            data.append((side*(x+d),-s,h))
        v,f=self.batches.setdefault((section,m,key),([],[]))
        off=len(v)
        v.extend(data)
        f.extend(tuple(off+i for i in face) for face in faces)
    def strip(self,side,name,m,rows,section):
        n=len(rows[0])
        self.patch(side,name,m,[pt for row in rows for pt in row],
            [(i,i+1,i+1+n,i+n) for i in range((len(rows)-1)*n) if i%n<n-1],section)

def plating(q,hull):
    # Height below local B. Measured near midships with narrowing toward the ends.
    # Use the original loft as the inside course. Only the exposed lip is built.
    for sign in [-1,1]:
        for j,depth in enumerate(q.strakes):
            def seam(s):
                return hull.sheer(s)-depth+max(0,depth-8)*max(0,abs(s-95)-70)*.001
            def row(s):
                h=seam(s)
                d=q.lap
                direction=1 if j%2 else -1
                return [(s,h-.003*direction,-.003),(s,h,d),(s,h+.041*direction,d),(s,h+.08*direction,.001)]
            a=-35.4
            end=224 if depth<5.5 else 219 if depth<10 else 214
            if depth<3:a=15.24;end=182.88
            while a<end-.001:
                b=min(end,a+6)
                n=ceil((b-a)/(.36 if a<12 or a>186 else 1.4))
                mat='red' if seam((a+b)/2)<q.water else 'hull'
                hull.strip(sign,'Seams',mat,[row(a+(b-a)*i/n) for i in range(n+1)],zone((a+b)/2))
                a=b
            if j==0:continue
            # Trial stagger, never carry the same joint through adjacent courses.
            length=q.plateFrames*.9144
            a=q.frameZero+((j*3)%q.plateFrames)*.9144
            while a> -34:a-=length
            while a<end:
                if a>(15.4 if q.strakes[j-1]<3 else -34):
                    lo,hi=seam(a),hull.sheer(a)-q.strakes[j-1]
                    def butt(t):
                        h=lo+(hi-lo)*t
                        return [(a+u,h,d) for u,d in [(-.015,-.002),(0,q.lap),(.038,.014),(.062,0)]]
                    hull.strip(sign,'Butts','red' if (hi+lo)/2<q.water else 'hull',
                               [butt(i/4) for i in range(5)],zone(a))
                a+=length
