"""Port and starboard cargo returns beside the protected stairs. Study 596."""
import frame204

# Inside faces of the fitted cargo lining, 50 mm off the existing casing.
INNER=2.235
TRACK=3.08

def extend(ctx,t,heights,sections,breadth,wall,beam,margin):
    q,nav,*_=ctx
    _,k,a,b,_,H,_,v,_,r,lane=q.cargo37[0]
    end=frame204.DIVISIONS[1]
    frames=[s for s in frame204.limits(1,a,end) if s>b]
    points=[b,*frames,end]
    assert v<b<frames[0] and r<INNER
    width={s:[breadth(s,h) for h in heights] for s in points}
    assert width[b]==sections[b]
    depth=q.cargo563[0]
    paths=[]
    nav['return596']=dict(end=end,inner=INNER,frames=frames,paths=paths)
    nav['obstacles'].extend([[k,b-.02,end,-INNER,INNER],[k,end-.02,end,-15,15]])
    for hand in (-1,1):
        def p(x,s,z):return hand*x,s,z
        def panel(pts,m='chalk',reverse=False):
            wall(pts[::-1] if (hand<0)!=reverse else pts,m)
        for u,v in zip(points,points[1:]):
            limit=min(width[u][0],width[v][0])-margin
            assert limit>TRACK>INNER+.21
            nav['areas'].append([k,u,v,*sorted((hand*INNER,hand*limit))])
            for h,j in zip(heights,heights[1:]):
                panel([p(breadth(u,h),u,h),p(breadth(v,h),v,h),
                       p(breadth(v,j),v,j),p(breadth(u,j),u,j)])
            panel([p(INNER,u,0),p(INNER,u,H),p(INNER,v,H),p(INNER,v,0)])
            # Both deck edges follow the same local waterlines as the
            # original plates. No internal face across the old boundary.
            for i,h in [(0,0),(-1,H+depth)]:
                L,R=width[u][i],width[v][i]
                for level,m in ((h,'deck'),(h-depth,'chalk')):
                    panel([p(INNER,u,level),p(INNER,v,level),
                           p(R,v,level),p(L,u,level)],m,level<h)
                for x,y in [(INNER,INNER),(L,R)]:
                    panel([p(x,u,h-depth),p(y,v,h-depth),p(y,v,h),p(x,u,h)],'iron',x!=INNER)
            h=H*.47
            beam(p(breadth(u,h),u,h),p(breadth(v,h),v,h),.095,.127)
        for h,j in zip(heights,heights[1:]):
            panel([p(INNER,end,h),p(breadth(end,h),end,h),
                   p(breadth(end,j),end,j),p(INNER,end,j)],reverse=True)
        for i,h in [(0,0),(-1,H+depth)]:
            x=width[end][i]
            panel([p(INNER,end,h-depth),p(x,end,h-depth),p(x,end,h),p(INNER,end,h)],'iron')
        for s in frames:
            frame204.frame(t,hand,s,heights,width[s],INNER,None)
        path=[[hand*lane,b-.54,k],[hand*TRACK,b-.54,k],[hand*TRACK,end-.54,k]]
        paths.append(path)
        nav['lowerPaths'].append(path)
