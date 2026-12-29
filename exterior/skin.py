"""Shell surface coordinates for exterior details. s aft, z above model datum."""
from math import ceil,cos,sin,tau
from mathutils.bvhtree import BVHTree
from loft import side_seam
from lights27 import STATEROOM

def zone(s):
    for end,key in [(0,'bow'),(15.24,'well'),(65,'bridge'),(128,'amidships'),(184,'after')]:
        if s<end:return key
    return 'stern'

class Skin:
    def __init__(self,batches,verts,faces,curve,sheer):
        self.batches,self.curve,self.sheer=batches,curve,sheer
        self.tree=BVHTree.FromPolygons(verts,[p for p,_ in faces])
    def register_counter(self,start,bow):
        self.bow_end=bow
        # Side seams and butt straps above the loft must land on the raked
        # plates, including the narrow strip closing the lower knuckle.
        self.counter_start=start
        verts,faces=[],[]
        for key in [('shell','hull'),('shell','hull','UpperSide'),('shell','chalk','UpperSide'),('shell','yellow','Sheer')]:
            points,polys=self.batches[key]
            for poly in polys:
                if not any(-points[i][1]<=bow for i in poly) and (
                        key[1]!='hull' or max(-points[i][1] for i in poly)<start):continue
                faces.append(tuple(range(len(verts),len(verts)+len(poly))))
                verts.extend(points[i] for i in poly)
        self.counter=BVHTree.FromPolygons(verts,faces)
    def x(self,s,h):
        if (s>=self.counter_start or s<self.bow_end) and h>=side_seam(self.sheer(s))-.15:
            hit=self.counter.ray_cast((18,-s,h),(-1,0,0))[0]
            if hit and hit.x>0:return hit.x
            if s<self.bow_end:
                # The joint itself now rakes aft. Test the lower triangles
                # before falling back to the full deck width near that joint.
                hit=self.tree.ray_cast((18,-s,h),(-1,0,0))[0]
                if hit and hit.x>0:return hit.x
        if h>=side_seam(self.sheer(s)):return self.curve(s)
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

def joints(q,side,j):
    # Replace the trial spacing only where both profiles give useful readings.
    l,r=q.centralButts['limits']
    rows=q.centralButts['courses']
    if j<len(rows):
        for s in rows[j]:yield s
        if side==1 and j==6:yield 86.98
    step=q.plateFrames*.9144
    s=q.frameZero+((j*3)%q.plateFrames)*.9144
    while s>-34:s-=step
    while s<225:
        if j>=len(rows) or s<l-1 or s>r+1:yield s
        s+=step

def intervals(a,b,cuts):
    for l,r in sorted(cuts):
        if l>=b:break
        if r<=a:continue
        if l-a>.002:yield a,l
        a=max(a,r)
    if b-a>.002:yield a,b

def paint_top(q,hull,s):
    for (a,b),(c,d) in zip(q.paint56['edgeDepth'],q.paint56['edgeDepth'][1:]):
        if s<=c:
            return -q.camber*(2*hull.curve(s)/q.beam)**2-b-(s-a)*(d-b)/(c-a)
    raise ValueError(s)

def plating(q,hull,register):
    # Height below local B. Measured near midships with narrowing toward the ends.
    # Use the original loft as the inside course. Only the exposed lip is built.
    for sign in [-1,1]:
        ports=register['starboard' if sign>0 else 'port']['ports']
        doors=hull.doors[sign]
        # Clip the exposed lap to the door edges and circular light rings.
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
            cuts=[(s-w/2,s+w/2) for s,z,w,h in doors
                  if abs(seam(s)-hull.sheer(s)-z)<h/2+.043]
            for s,z,d in ports:
                dh=max(0,abs(seam(s)-hull.sheer(s)-z)-.049)
                if dh<d/2+.008:
                    span=((d/2+.008)**2-dh**2)**.5
                    cuts.append((s-span,s+span))
            for left,right in intervals(a,end,cuts):
                while left<right-.002:
                    b=min(right,left+6)
                    n=ceil((b-left)/(.36 if left<12 or left>186 else 1.4))
                    mat='red' if seam((left+b)/2)<q.water else 'chalk' if depth<2.74 else 'hull'
                    hull.strip(sign,'Seams',mat,[row(left+(b-left)*i/n) for i in range(n+1)],zone((left+b)/2))
                    left=b
            previous=q.strakes[j-1] if j else 0
            for a in joints(q,sign,j):
                if not (15.4 if previous<3 else -34)<a<end:continue
                if j==0 and any(abs(a-u)<.5 for u in q.coveredLights):continue
                lo,hi=seam(a),hull.sheer(a)-(previous or .19)
                # Upper strap margins visible across adjoining courses.
                l,r=q.centralButts['limits']
                span=.346 if l<=a<=r and j in (0,2,3) else 0
                for delta in ([-span,span] if span else [0]):
                    def butt(t):
                        h=lo+(hi-lo)*t
                        return [(a+delta+u,h,d) for u,d in [(-.015,-.002),(0,q.lap),(.038,.014),(.062,0)]]
                    cuts=[(z-h/2,z+h/2) for s,z,w,h in doors if abs(a+delta-s)<w/2+.04]
                    for s,z,d in ports:
                        dx=max(0,abs(a+delta-s)-.034)
                        if dx<d/2+.008:
                            extent=((d/2+.008)**2-dx**2)**.5
                            cuts.append((z-extent,z+extent))
                    base=hull.sheer(a)
                    edge=paint_top(q,hull,a+delta)
                    for bot,top in intervals(lo-base,hi-base,cuts+[(edge-q.paint56['stripe']-.01,edge+.01)]):
                        hull.strip(sign,'Butts','red' if (hi+lo)/2<q.water else 'chalk' if bot>=edge else 'hull',
                               [butt((base+bot-lo+(top-bot)*i/4)/(hi-lo)) for i in range(5)],zone(a))

def openings(skin,register,q):
    """Closed exterior reveals. Coordinates follow the shell, including below C."""
    from marks251 import surface
    skin.doors={}
    for side,key in [(1,'starboard'),(-1,'port')]:
        data=register[key]
        doors=skin.doors[side]=[]
        import landing634
        def hatch(s,z,w,h,kind,windows=False,landing=False):
            y=skin.sheer(s)+z
            sec=zone(s)
            from doors29 import leaves
            leaves.append(dict(family=kind,x=side*skin.x(s,y),s=s,z=y-h/2,w=w,h=h,
                               ux=0,us=1,turn=side,kind='shell',label=kind+' port'))
            doors.append((s,z,w,h))
            def panel(name,m,u,v,b,l,d,near=True):
                points=[(u+i*b/2,v+j*l/2,d) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                face=(3,2,1,0) if landing and side>0 else (0,1,2,3)
                skin.patch(side,name,m,points,[face],sec if near else 'shell')
            # Turn the surround back into the shell and box the hinge straps.
            corners=[(s+i*w/2,y+j*h/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1),(-1,-1)]]
            if landing:landing634.frame(skin,side,leaves[-1])
            else:skin.strip(side,'DoorReturn','iron',[[(u,v,-.008),(u,v,.045)] for u,v in corners],sec)
            for k in [-1,1]:
                v=y+k*h*.31
                for d in [-.009,.009]:
                    panel('DoorStrap','port',s-w*.38,v+d,w*.23,.025,.073)
                skin.strip(side,'DoorPin','iron',[[(s-w/2+.027*cos(j*tau/10),v+i,.079+.027*sin(j*tau/10))
                           for i in [-.069,.069]] for j in range(11)],sec)
            panel(kind,'port',s,y,w,h,.032,False)
            if landing:
                # Continue the sheer stripe at both edges of each moving leaf.
                columns=[]
                for u in (s-(w-.065)/2,s+(w-.065)/2):
                    top=skin.sheer(u)+paint_top(q,skin,u)
                    columns.append([(u,v,.044) for v in (y-(h-.065)/2,top-q.paint56['stripe'],top,y+(h-.065)/2)])
                for i,mat in enumerate(('hull','yellow','chalk')):
                    skin.strip(side,kind,mat,[column[i:i+2] for column in columns[::side]],'shell')
            else:
                edge=skin.sheer(s)+paint_top(q,skin,s)
                low=edge-q.paint56['stripe']
                bottom,top=y-(h-.065)/2,y+(h-.065)/2
                for m,l,r in [('hull',bottom,min(low,top)),('yellow',max(bottom,low),min(edge,top)),('chalk',max(bottom,edge),top)]:
                    if r>l:panel(kind,m,s,(l+r)/2,w-.065,r-l,.044,False)
            for sign in [-1,1]:
                panel(kind,'iron',s+sign*(w/2-.018),y,.034,h,.055)
                panel(kind,'iron',s,y+sign*(h/2-.018),w,.034,.055)
                panel(kind,'port',s-w/2,y+sign*h*.31,.145,.056,.075)
                if windows:panel('DoorLights','glass',s+sign*w*.21,y+h*.19,w*.215,h*.305,.063,False)
            panel(kind,'port',s+w*.35,y,.072,.094,.06)
        for s in data['coal']:hatch(s,-9.53,.56,.715,'Coal')
        for s in data['ash']:hatch(s,-7.59,.85,1.65,'Ash')
        for s in [51.5,55.1]:hatch(s,-4.65,1.42,1.67,'Landing',True)
        landing,w,h,_=q.passage['gangway']
        for s in [landing,175.6]:hatch(s,-7.37,w,h,'Cargo')
        for s in landing634.CENTRES:
            hatch(s,landing634.DATUM,landing634.WIDTH,landing634.HEIGHT,'Landing',landing=True)
        for s,z,diameter in data['ports']:
            if surface(q,skin,side,s,z,diameter):continue
            if -2.7<z<0 and (side,s) in skin.cabins:continue
            r=diameter/2
            if any(abs(s-u)<w/2+r and abs(z-v)<h/2+r for u,v,w,h in doors):continue
            y=skin.sheer(s)+z
            # Sizes on the drawing include the frame. The largest symbols have flats.
            cabin=diameter>.6 and -2<z<0
            clear=STATEROOM[1]/2 if cabin else r*.792
            bead=clear+.009 if cabin else r*.83
            throat=clear+.006 if cabin else r*.82
            glass=clear+.003 if cabin else r*.85
            n=32 if cabin else 12 if diameter<.54 else 16
            def rim(i,R,d):
                angle=i*tau/n
                x=cos(angle)
                if cabin:
                    # Parallel flats on the frame and the 17-inch clear width.
                    limit=(STATEROOM[0]/2+R-clear)/R
                    x=max(-limit,min(limit,x))
                elif diameter>.6:x=max(-.83,min(.83,x))
                return s+R*x,y+R*sin(angle),d
            skin.patch(side,'Lights','glass',[rim(i,glass,.032) for i in range(n)],
                       [tuple(range(n))],'shell')
            # Reveal and inner retaining bead follow the same local projection
            # as the surrounding frame, including the large flat-sided lights.
            skin.strip(side,'Detail.Retainers','iron',
                       [[rim(i,R,d) for R,d in [(bead,.053),(clear,.054),(clear,.03)]]
                        for i in range(n+1)],zone(s))
            skin.strip(side,'Scuttles','port',[[rim(i,R,d) for R,d in [(r+.012,.002),(r,.066),(throat,.066),(throat,.031)]]
                       for i in range(n+1)],zone(s))

def fasteners(q,skin,register):
    # Eight metre groups are culled independently of the containing deck section.
    from joinery import screen_stations
    r,pitch=q.rivets
    for sign,key in [(1,'starboard'),(-1,'port')]:
        def head(s,z,x=None,m='hull'):
            if x is None:x=skin.x(s,z)
            if not x:return
            key=(zone(s),m,'Rivets.%s.%d'%('P' if sign<0 else 'S',s//8))
            v,f=skin.batches.setdefault(key,([],[]))
            k=len(v)
            for scale,offset in [(1,-.004),(.68,.013)]:
                for i in range(6):
                    a=tau*i/6
                    v.append((sign*(x+offset),-s+r*scale*cos(a),z+r*scale*sin(a)))
            v.append((sign*(x+.017),-s,z))
            for i in range(6):
                a,b=k+i,k+(i+1)%6
                f.extend([(a,b,b+6,a+6)[::sign],(a+6,b+6,k+12)[::sign]])
        # Suppress heads in the clear openings, including the coaming margin.
        ports=register[key]['ports']
        def shell_head(s,h):
            if -1.6<h<-.5 and any(abs(s-u)<.5 for u in q.coveredLights):return
            if any(abs(s-u)<w/2+r+.04 and abs(h-v)<l/2+r+.04 for u,v,w,l in skin.doors[sign]):return
            if any(abs(s-u)<r+d/2+.045 and abs(h-v)<r+d/2+.045 for u,v,d in ports):return
            head(s,skin.sheer(s)+h)
        for i in range(int(166/pitch)):
            s=16+i*pitch
            for h in [-.19,-q.strakes[0]-.14]:shell_head(s,h)
        # Each vertical pair terminates at the next course. Match plating stagger.
        for j,(top,bottom) in enumerate(zip([.19]+q.strakes[:3],q.strakes[:4])):
            for s in joints(q,sign,j):
                if not 16<s<182:continue
                for i in range(int((bottom-top-.15)/pitch)+1):
                    l,u=q.centralButts['limits']
                    shifts=[-.263,-.086,.086,.263] if l<=s<=u and j in (0,2,3) else [-.066,.085]
                    for shift in shifts:
                        shell_head(s+shift,-top-.08-i*pitch)
        for s in screen_stations():
            for j in [-1,1]:
                for i in range(8):
                    head(s+j*.552,skin.sheer(s)+3.76-q.camber*(26.24/q.beam)**2+i*.148,13.19,'chalk')
