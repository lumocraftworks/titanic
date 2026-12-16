"""Geometry-only indication of the signwriter's letter faces, dimensions in metres."""
from math import hypot,cos,sin,pi

def lettering(skin):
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
    def end(x):
        lo,hi=225,230.9622
        for _ in range(22):
            s=(lo+hi)/2
            if skin.curve(s)>abs(x):lo=s
            else:hi=s
        return (lo+hi)/2
    def word(text,side,height,pitch,depth):
        v,f=skin.batches.setdefault(('shell','yellow','Name' if side else 'Registry'),([],[]))
        def pt(x,y):
            if side:
                s=-23.21-side*x
                return side*(skin.curve(s)+.018),-s,skin.sheer(s)-depth+y
            s=end(x)
            z=skin.sheer(s)-depth+y
            hit=skin.tree.ray_cast((x,-235,z),(0,1,0),12)[0]
            return x,hit.y-.026 if hit else -s-.024,z
        for i,ch in enumerate(text):
            for stroke in glyphs[ch]:
                for (a,b),(c,d) in zip(stroke,stroke[1:]):
                    dx,dy=c-a,d-b
                    length=hypot(dx,dy)
                    u,w=dx/length,dy/length
                    j=len(v)
                    for X,Y,t,k in [(a,b,-1,-1),(a,b,-1,1),(c,d,1,1),(c,d,1,-1)]:
                        x=(i-(len(text)-1)/2)*pitch+height*(X-.38+.021*t*u-.052*k*w)
                        y=height*(Y-.5+.021*t*w+.052*k*u)
                        v.append(pt(x,y))
                    f.append((j,j+1,j+2,j+3))
    for sign in [-1,1]:word('TITANIC',sign,.4572,.64,3.19)
    word('TITANIC',0,.4572,.69,3.16)
    word('LIVERPOOL',0,.3048,.51,4.45)
