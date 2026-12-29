"""No. 1, between the upper Orlop boards and the closed G hatch."""
import frame204
from return596 import INNER, TRACK
from fittings import Parts


def build(ctx,stations,sections,breadth):
    q,nav,_,batches,deck,_=ctx
    _,_,a,b,_,H,u,v,_,r,_=q.cargo37[0]
    step,_,axis=q.cargo563
    end=frame204.DIVISIONS[1]
    rows=sorted(set([*stations,*nav['return596']['frames'],end]))
    # Match the outer vertices of the existing upper plate in hold563
    # and return596, which continue the side slope over the deck depth.
    base=lambda s:deck(axis,s,'Peak')
    top=q.levels['g']-q.levels['Peak']-.100
    heights=[0,.54,1.22,1.76,top]
    width={s:[breadth(s,H if not h else H+step+h) for h in heights] for s in rows}
    assert all(width[s][0]==sections[s][-1] for s in stations)
    t=Parts(batches,'Tween622','bow',(0,0,0))
    def panel(points,reverse=False,m='chalk'):
        t.add(m,[(x,-s,base(s)+h) for x,s,h in points],
              [(3,2,1,0) if reverse else (0,1,2,3)])
    # The G cover remains grating528's. Terminate the soffit at its four edges.
    for hand in (-1,1):
        def side(s,i):return hand*width[s][i],s,heights[i]
        for l,h in zip(rows,rows[1:]):
            for i in range(len(heights)-1):
                panel([side(l,i),side(h,i),side(h,i+1),side(l,i+1)],hand<0)
            cut=r if u<=l and h<=v else INNER if l>=b else 0
            panel([(hand*cut,l,top),(hand*cut,h,top),side(h,-1),side(l,-1)],hand>0)
            if l>=b:
                x=hand*INNER
                panel([(x,l,0),(x,h,0),(x,h,top),(x,l,top)],hand>0)
        for s,lo in [(a,0),(end,INNER)]:
            for i in range(len(heights)-1):
                def inside(j):return hand*lo,s,heights[j]
                panel([inside(i),side(s,i),side(s,i+1),inside(i+1)],(hand>0)==(s==end))
        x=hand*r
        def high(x):return q.levels['g']-q.levels['Peak']+q.camber*4*(axis*axis-x*x)/q.beam**2
        panel([(x,u,top),(x,v,top),(x,v,high(x)),(x,u,high(x))],hand<0,'iron')
        for j in range(4):
            l,h=(x*i/4 for i in (j,j+1))
            for s in [u,v]:
                panel([(l,s,top),(h,s,top),(h,s,high(h)),(l,s,high(l))],
                      (s==v)==(hand>0),'iron')
    panel([(-INNER,b,0),(INNER,b,0),(INNER,b,top),(-INNER,b,top)],True)

    # Extend the lower trial grid. The short central opening at G
    # trims the beams, with no new division down to the boards below.
    ribs={}
    frame=Parts(ribs,'Tween622','bow',(0,0,0))
    frames=sorted([*frame204.limits(1,a,b),*nav['return596']['frames']])
    for s in frames:
        for hand in (-1,1):
            frame204.frame(frame,hand,s,heights,width[s],INNER if s>b else 0,
                           (0,r) if u-.08<s<v+.08 else None)
    for (region,m,_),(points,faces) in ribs.items():
        vs,fs=batches.setdefault((region,m,'TweenFrame622'),([],[]))
        start=len(vs)
        vs.extend((x,y,z+base(-y)) for x,y,z in points)
        fs.extend(tuple(i+start for i in f) for f in faces)

    # Paired short strokes, Plate V. Trial web plates set against the
    # forward face of the tenth frame. Their vertical form is inferred.
    web=frames[9]
    assert abs(web+16.5332)<1e-5
    for level,half,hs,ws,delta in [
            ('Tween',2.57,heights,width[web],0),
            ('ForeLower',2.49,nav['frames204'][0][1],sections[web],-H-step)]:
        for hand in (-1,1):
            def point(s,i,inside=False):
                # The 12 mm trial plate stands just forward of the frame knee.
                return hand*(half if inside else ws[i]),s,delta+hs[i]
            front,back=web-.020,web-.008
            for i in range(len(hs)-1):
                for pos in [front,back]:
                    panel([point(pos,i,True),point(pos,i),point(pos,i+1),point(pos,i+1,True)],
                          (hand>0)==(pos==front),'iron')
                panel([point(front,i,True),point(back,i,True),point(back,i+1,True),
                       point(front,i+1,True)],hand<0,'iron')
            nav['obstacles'].append([level,front,back,*sorted([hand*half,hand*7])])

    k='Tween'
    for l,h in zip(rows,rows[1:]):
        # Inset enough to clear the downward projection of the knees.
        limit=min(width[l][0],width[h][0])-.99
        assert l<b or limit>TRACK
        nav['areas'].append([k,l,h,-limit,limit])
    nav['obstacles'].extend([[k,b-.02,end,-INNER,INNER],[k,end-.02,end,-10,10],
                             [k,a,a+.02,-10,10]])
    paths=[[[x,s,k] for x,s in line] for line in (
        [(0,-21.5),(0,-16.0),(0,-13.75)],
        [(-TRACK,-16.0),(0,-16.0),(TRACK,-16.0)],
        [(-TRACK,-13.75),(0,-13.75),(TRACK,-13.75)],
        *[[(h*TRACK,-16.0),(h*TRACK,-13.75),(h*TRACK,-9.5)] for h in [-1,1]])]
    nav['tween622']=dict(paths=paths,frames=frames,head=top)
