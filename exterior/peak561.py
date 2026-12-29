"""Study 561. Complete the two P faces and G flat around the existing landing.
Build on the exported hull triangulation. Neither plane adds walkable area.
"""
from bisect import bisect_right

def closure(q,nav,panel,peak,triangles):
    a,b,r,span=next(row[1:] for row in nav['areas'] if row[0]=='i' and row[1]>peak)
    assert r==-span and a>peak+.05
    z0=q.levels['AftStore']
    # Match the underside of the 85 mm G landing. Extend the same local
    # sheer to the after shell. Its transverse camber is unresolved.
    base=q.levels['i']-.085-q.camber*(2*span/q.beam)**2
    edges=[(tri[i-1],p) for tri in triangles for i,p in enumerate(tri)]
    def section(distance,axis):
        halves={-1:{},1:{}}
        for p,t in edges:
            d,e=distance(p),distance(t)
            if d*e>0 or d==e:continue
            f=d/(d-e)
            x=p[0]+f*(t[0]-p[0])
            key=axis(p)+f*(axis(t)-axis(p))
            for side in [-1,1]:
                if side*x>=-1e-7:
                    halves[side][round(key,7)]=max(abs(x)-.001,0)
        return halves
    def strips(values,lo,hi,at,cap=False):
        keys=sorted(values)
        def outer(t):
            if t in values:return values[t]
            j=bisect_right(keys,t)
            assert 0<j<len(keys),(lo,hi,t,keys)
            L,R=keys[j-1],keys[j]
            return values[L]+(values[R]-values[L])*(t-L)/(R-L)
        # Simplify shallow chords only. Leave a,b and each sheer break fixed.
        def chord(u,v):
            mid=[k for k in keys if u<k<v]
            if not mid:return []
            x,y=outer(u),outer(v)
            distance,split=max((abs(outer(k)-x-(y-x)*(k-u)/(v-u)),k) for k in mid)
            if distance<.0006:return []
            return chord(u,split)+[split]+chord(split,v)
        cuts=sorted({lo,hi,*[k for k in [a,b] if lo<k<hi]})
        marks=[lo]
        for u,v in zip(cuts,cuts[1:]):marks.extend(chord(u,v)+[v])
        for u,v in zip(marks,marks[1:]):
            left=span if cap and u>=a and v<=b else 0
            x,y=outer(u),outer(v)
            if max(x,y)<=left:continue
            assert min(x,y)>=left
            pts=list(dict.fromkeys([at(u,left),at(u,x),at(v,y),at(v,left)]))
            panel.add('deck' if cap else 'chalk',pts,[tuple(range(len(pts)))[::sign]])
    for end in [-1,1]:
        s=peak+end*.05
        rows=section(lambda p:-p[1]-s,lambda p:p[2])
        (S,H),(T,K)=next((m,n) for m,n in zip(q.sheer,q.sheer[1:]) if m[0]<=s<n[0])
        height=base+H+(s-S)*(K-H)/(T-S)
        for hand in [-1,1]:
            sign=end*hand
            strips(rows[hand],z0,height,lambda z,x:(hand*x,-s,z))
    for (l,h),(r,k) in zip(q.sheer,q.sheer[1:]):
        if r<=peak-.05:continue
        def roof(s):return base+h+(k-h)*(s-l)/(r-l)
        rows=section(lambda p:p[2]-roof(-p[1]),lambda p:-p[1])
        for hand in [-1,1]:
            sign=-hand
            lower=max(l,peak-.05)
            upper=min(max(rows[hand]),r)
            if upper>lower:
                strips(rows[hand],lower,upper,lambda s,x:(hand*x,-s,roof(s)),True)
