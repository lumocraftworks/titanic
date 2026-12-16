"""Geometry-only indication of the signwriter's letter faces, dimensions in metres."""
from math import hypot,cos,sin,pi

def lettering(skin,paint,cuts,upper,form):
    # Normalized centre lines. Use no external font or image.
    C=[(.38+.38*cos(a*pi/16),.5+.48*sin(a*pi/16)) for a in range(4,29)]
    glyphs={
       'T':[[(0,1),(.76,1)],[(.38,1),(.38,0)]],
       'I':[[(.38,0),(.38,1)]],
       'A':[[(0,0),(.38,1),(.76,0)],[(.14,.35),(.62,.35)]],
       'N':[[(0,0),(0,1),(.76,0),(.76,1)]],
       'C':[C],
       'L':[[(0,1),(0,0),(.73,0)]],
       'V':[[(0,1),(.38,0),(.76,1)]],
       'E':[[(.73,1),(0,1),(0,0),(.73,0)],[(0,.5),(.58,.5)]],
       'R':[[(0,0),(0,1),(.49,1),(.7,.91),(.74,.7),(.63,.55),(.48,.5),(0,.5)],[(.34,.5),(.75,0)]],
       'P':[[(0,0),(0,1),(.48,1),(.69,.91),(.73,.71),(.6,.55),(.44,.5),(0,.5)]],
       'O':[[(.38+.38*cos(a*pi/12),.5+.49*sin(a*pi/12)) for a in range(25)]]}
    # Project to the exported polygon chords, not the smooth control
    # spline. The counter turns sharply at the last two stations.
    from bisect import bisect_right
    counter=[s for s in reversed(cuts) if s>=225]
    breadth=[skin.curve(s) for s in counter]
    def end(x):
        i=bisect_right(breadth,abs(x))
        a,b=counter[i-1:i+1]
        return a+(b-a)*(abs(x)-breadth[i-1])/(breadth[i]-breadth[i-1])
    def station(s):
        i=bisect_right(cuts,s)
        a,b=cuts[i-1:i+1]
        return skin.curve(a)+(skin.curve(b)-skin.curve(a))*(s-a)/(b-a)
    def word(text,side,height,pitch,depth):
        v,f=skin.batches.setdefault(('shell','yellow','Name' if side else 'Registry'),([],[]))
        def pt(x,y):
            if side:
                # Lean the uprights toward the stem, normal to local sheer.
                u=paint['bowStation']-side*x
                slope=(skin.sheer(u+.1)-skin.sheer(u-.1))/.2
                s=u+slope*y
                return side*(station(s)+.012),-s,skin.sheer(s)-depth+y
            s=end(x)
            a,b=paint['edgeDepth'][-2:]
            boundary=upper(s)-a[1]-(b[1]-a[1])*(s-a[0])/(b[0]-a[0])
            # The specified height runs along the plating, not vertically.
            z=boundary-depth+y/hypot(1,form.slope(s))
            return x,-form.surface(x,s,z)[1]-.012,z
        for i,ch in enumerate(text):
            # Set the outside of each painted face to the rigging-plan
            # height. Stroke caps must not add to the specified size.
            origin=paint['bowCentres'][i] if side else (i-(len(text)-1)/2)*pitch
            start=len(v)
            for stroke in glyphs[ch]:
                for (a,b),(c,d) in zip(stroke,stroke[1:]):
                    dx,dy=c-a,d-b
                    length=hypot(dx,dy)
                    u,w=dx/length,dy/length
                    j=len(v)
                    for X,Y,t,k in [(a,b,-1,-1),(a,b,-1,1),(c,d,1,1),(c,d,1,-1)]:
                        x=origin+height*(X-.38+.021*t*u-.052*k*w)
                        y=height*(Y-.5+.021*t*w+.052*k*u)
                        v.append((x,y))
                    f.append((j,j+1,j+2,j+3))
            ys=[y for x,y in v[start:]]
            lo,hi=min(ys),max(ys)
            v[start:]=[pt(x,height*((y-lo)/(hi-lo)-.5)) for x,y in v[start:]]
    for sign in [-1,1]:word('TITANIC',sign,18*.0254,None,paint['bowDepth'])
    word('TITANIC',0,18*.0254,paint['sternPitch'],paint['sternBelowWhite'])
    word('LIVERPOOL',0,12*.0254,paint['registryPitch'],paint['registryBelowWhite'])
