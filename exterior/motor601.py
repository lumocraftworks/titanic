"""No. 2 cargo tween deck, bounded inspection only. Study 601."""
import frame204
from fittings import Parts

# Modelled closed condition. Deck-specific rises remain approximate.
COVERS={'g':.305,'f':.381,'E':.254}
HEAD=.18
BOARD=.055
RIM=.026

def build(ctx,stations,sections,breadth):
    q,nav,_,batches,deck,_=ctx
    _,k,a,b,_,H,u,v,_,r,_=q.cargo37[1]
    base=q.levels['Motor']
    assert abs(base-q.levels[k]-H-.09)<1e-5
    assert q.forwardGrade[0]>v and q.passage['profile'][0][0]>v
    t=Parts(batches,'Motor601','bow',(0,0,0))
    def panel(m,pts,reverse=False,near=False):
        t.add(m,[(x,-s,z) for x,s,z in pts],[(3,2,1,0) if reverse else (0,1,2,3)],near)
    def flat(l,h,A,B,z,m='deck',down=False,near=False):
        panel(m,[(x,s,z(x,s)) for x,s in [(l,A),(l,B),(h,B),(h,A)]],down,near)
    def edge(l,h,A,B,low,high,m='chalk',reverse=False):
        panel(m,[(l,A,low(l,A)),(h,B,low(h,B)),(h,B,high(h,B)),(l,A,high(l,A))],reverse)
    # Straight soffit across the beams. The inset lets it pass
    # under outboard G cabin slabs where their camber drops away.
    def top(s):return deck(r,s,'g')-HEAD
    # Preserve the exact vertices of the Orlop plate. Bring the lining
    # up to the sloping G soffit on intermediate hull sections.
    steps=sorted(set([*stations,0.]))
    def section(s):
        width=sections[s][-1] if s in sections else (
            sections[left][-1]+(sections[right][-1]-sections[left][-1])*(s-left)/(right-left))
        rows=[(width,base)]
        for h in (1.,2.):
            rows.append((breadth(s,H+.09+h),base+h))
        rows.append((breadth(s,top(s)-q.levels[k]),top(s)))
        return rows
    left=max(s for s in stations if s<0)
    right=min(s for s in stations if s>0)
    bounds={s:section(s) for s in steps}
    for h in (-1,1):
        def at(s,i):
            x,z=bounds[s][i]
            return h*x,s,z
        for A,B in zip(steps,steps[1:]):
            for i in range(3):
                panel('chalk',[at(A,i),at(B,i),at(B,i+1),at(A,i+1)],h<0)
            cut=r if u<=A and B<=v else 0.
            panel('chalk',[(h*cut,A,top(A)),(h*cut,B,top(B)),
                           at(B,-1),at(A,-1)],h>0)
        for s in (a,b):
            def axis(j):return 0,s,bounds[s][j][1]
            for i in range(3):
                panel('chalk',[axis(i),at(s,i),at(s,i+1),axis(i+1)],(h>0)==(s==b))
    # Keep the same frame grid as the hold underneath. Carry the
    # channels up to G, with transverse beams trimmed at the hatch.
    ribs={}
    d=Parts(ribs,'Motor601','bow',(0,0,base))
    frames=frame204.limits(2,a,b)
    for s in frames:
        heights=[z-base for _,z in bounds[s]]
        xs=[x for x,_ in bounds[s]]
        for h in (-1,1):
            frame204.frame(d,h,s,heights,xs,0,(0,r) if u-.08<s<v+.08 else None)
    for (zone,m,_),(vs,fs) in ribs.items():
        p,f=batches.setdefault((zone,m,'MotorFrame601'),([],[]))
        n=len(p)
        # Rotate the short frame flange with the rising deck line.
        for x,y,z in vs:
            station=min(frames,key=lambda s:abs(s+y))
            p.append((x,y,z+(top(-y)-top(station))*(z-base)/(top(station)-base)))
        f.extend(tuple(i+n for i in face) for face in fs)
    # The court profile steps up at G, F and E. Each aperture has an
    # independent coaming and boards. The Orlop floor below stays flush.
    for level,rise in COVERS.items():
        def surface(d):return lambda x,s:deck(x,s,level)+d
        lower=surface(-.085)
        if level=='g':
            lower=lambda x,s:top(s)
        else:
            # Support the rim from the two alley linings. Only restore
            # the narrow margins of the registered void, no new walk.
            L,R,stop=(-3.65,3.52,5.42) if level=='f' else (-3.42,3.42,5.38)
            ledges=[(L,-r,.115,stop),(r,R,.115,stop)]
            for i in range(6):
                x=-r+i*r/3
                ledges.extend([(x,x+r/3,.115,u),(x,x+r/3,v,stop)])
            for x,y,U,V in ledges:
                flat(x,y,U,V,surface(0))
                flat(x,y,U,V,lower,'chalk',True)
        upper=surface(rise)
        soffit=surface(rise-BOARD)
        for side in (-1,1):
            edge(side*r,side*r,u,v,lower,upper,'iron',side<0)
            s=u if side<0 else v
            for i in range(6):
                l=-r+i*r/3
                edge(l,l+r/3,s,s,lower,upper,'iron',side>0)
        for i in range(6):
            l=-r+i*r/3
            flat(l,l+r/3,u,v,upper)
            flat(l,l+r/3,u,v,soffit,down=True)
        # Joints marked on the underside. Omit the fine parts when streamed out.
        span=(2*r-2*RIM)/10
        for j in range(1,10):
            x=-r+RIM+j*span
            flat(x-.004,x+.004,u,v,surface(rise-BOARD-.003),'iron',True,True)
        for j in (1,2,3):
            s=u+(v-u)*j/4
            # A uniform slope across the beam would miss the middle.
            for i in range(6):
                l=-r+i*r/3
                L=l+r/3
                low=surface(rise-BOARD-.18)
                flat(l,L,s-.045,s+.045,low,'iron',True,True)
                for t0 in (s-.045,s+.045):
                    panel('iron',[(l,t0,low(l,t0)),(L,t0,low(L,t0)),
                                  (L,t0,soffit(L,t0)),(l,t0,soffit(l,t0))],t0>s,True)
    # Keep the persistent plate exactly flush. Narrow visible joints
    # identify the lid above the six existing supports from study 564.
    def joint(x,s):return base+.002
    for x in [-r,r]:
        flat(x-.014,x+.014,u,v,joint,'iron',near=True)
    for j in range(8):
        s=u+j*(v-u)/7
        gap=.014 if j in (0,7) else .004
        flat(-r+.014,r-.014,s-gap,s+gap,joint,'iron',near=True)
    # No coupling with Cargo, the protected passage or the G crossing.
    for A,B in zip(steps,steps[1:]):
        w=min(bounds[A][0][0],bounds[B][0][0])-.55
        nav['areas'].append(['Motor',A,B,-w,w])
    for s in [a,b]:nav['obstacles'].append(['Motor',s-.02,s+.02,-12,12])
    # Start abaft both readings of the forward spiral casing.
    paths=[[[x,s,'Motor'] for x,s in line] for line in (
        [(0,-6.6),(0,2.69),(0,5.95)],
        [(-4.1,-6.6),(0,-6.6),(4.1,-6.6),(4.1,2.69),(4.1,5.95),(0,5.95),
         (-4.1,5.95),(-4.1,2.69),(-4.1,-6.6)],
        [(-4.1,2.69),(0,2.69),(4.1,2.69)])]
    nav['motor601']=dict(paths=paths,covers=COVERS)
    nav['lowerPaths'].extend(paths)
    from frame626 import fit
    fit(ctx,bounds,sections)
