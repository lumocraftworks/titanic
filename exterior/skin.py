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

def openings(skin,register):
    """Closed exterior reveals. Coordinates follow the shell, including below C."""
    for side,key in [(1,'starboard'),(-1,'port')]:
        data=register[key]
        doors=[]
        def hatch(s,z,w,h,kind,windows=False):
            y=skin.sheer(s)+z
            sec=zone(s)
            doors.append((s,z,w,h))
            def panel(name,m,u,v,b,l,d,near=True):
                points=[(u+i*b/2,v+j*l/2,d) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                skin.patch(side,name,m,points,[(0,1,2,3)],sec if near else 'shell')
            panel(kind,'port',s,y,w,h,.032,False)
            panel(kind,'hull',s,y,w-.065,h-.065,.044,False)
            for sign in [-1,1]:
                panel(kind,'iron',s+sign*(w/2-.018),y,.034,h,.055)
                panel(kind,'iron',s,y+sign*(h/2-.018),w,.034,.055)
                panel(kind,'port',s-w/2,y+sign*h*.31,.145,.056,.075)
                if windows:panel('DoorLights','glass',s+sign*w*.21,y+h*.19,w*.215,h*.305,.063,False)
            panel(kind,'port',s+w*.35,y,.072,.094,.06)
        for s in data['coal']:hatch(s,-9.53,.56,.715,'Coal')
        for s in data['ash']:hatch(s,-7.59,.85,1.65,'Ash')
        for s in [51.5,55.1]:hatch(s,-4.65,1.42,1.67,'Landing',True)
        for s in [163.7,175.6]:hatch(s,-7.37,1.56,1.78,'Cargo')
        for s in [166.7,169.4]:hatch(s,-1.53,1.31,1.94,'Landing')
        for s,z,diameter in data['ports']:
            r=diameter/2
            if any(abs(s-u)<w/2+r and abs(z-v)<h/2+r for u,v,w,h in doors):continue
            y=skin.sheer(s)+z
            # Sizes on the drawing include the frame. The largest symbols have flats.
            n=12 if diameter<.54 else 16
            def rim(i,R,d):
                angle=i*tau/n
                x=cos(angle)
                if diameter>.6:x=max(-.83,min(.83,x))
                return s+R*x,y+R*sin(angle),d
            skin.patch(side,'Lights','glass',[rim(i,r*.85,.032) for i in range(n)],
                       [tuple(range(n))],'shell')
            skin.strip(side,'Scuttles','port',[[rim(i,R,d) for R,d in [(r+.012,.002),(r,.066),(r*.82,.066),(r*.82,.031)]]
                       for i in range(n+1)],zone(s))
