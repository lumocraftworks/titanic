"""Orlop return ahead of N. Joint Plate V, fitted around the Allen heads."""
from fittings import Parts
from joinery import door
from doors29 import leaves

LEVEL='AftStore'
PORT=(176.22,177.49)
STBD=(176.35,177.35)


def inner_wall(wall,pt,hand,U,V,inner,H):
    # Clip only the inner lining. Keep the original shell loft and beams.
    assert inner==4
    a,b=PORT if hand<0 else STBD
    for u,v in ((U,min(a,V)),(max(b,U),V)):
        if u<v:
            wall([pt(inner,u,0),pt(inner,v,0),pt(inner,v,H),pt(inner,u,H)])


def build(ctx,H,lane,midpoint):
    q,nav,_,batches,_,_=ctx
    z=q.levels[LEVEL]
    t=Parts(batches,'Cross519','after',(0,0,z))
    def slab(a,b,l,r,h,depth,m='chalk'):
        t.box(m,(l+r)/2,-(a+b)/2,h,r-l,b-a,depth)
    # The heads run to s176.123 and stand above Orlop. Keep this flat
    # narrow until clear. Its aft lining finishes ahead of the N guides.
    for a,b,w,limit in [(*PORT,4,4.34),(174.14,PORT[0],2.8,2.8)]:
        slab(a,b,-w,w,-.06,.06,'deck')
        slab(a,b,-w,w,H,.035)
        nav['areas'].append([LEVEL,a,b,-limit,limit])
    for piece in [
        (174.07,174.14,-2.8,2.8),
        (174.07,176.22,-2.87,-2.8),(174.07,176.22,2.8,2.87),
        (176.15,176.22,-4,-2.87),(176.15,176.22,2.87,4),
        # The aft closure and opening at N are fitted by refrigerator520.
        # Two outlines on the drawing. Reserve them without inferring access.
        (176.99,177.49,-2.86,-2.05),(175.48,176.99,-.16,1.74),
        # Finish the transverse wall at the machinery lining, not the hull.
        (174.48,174.56,4,4.96),(174.48,174.56,5.96,8.71)
    ]:
        slab(*piece,0,H)
        nav['obstacles'].append([LEVEL,*piece])
    for a,b in [(174.48,STBD[0]),(STBD[1],PORT[1])]:
        nav['obstacles'].append([LEVEL,a,b,3.96,4.04])
    # The shared LowerLeaf surround covers the first 79 mm over the opening.
    slab(*STBD,3.96,4.04,2.07,H-2.07)
    slab(174.48,174.56,4.96,5.96,2.07,H-2.07)
    nav['cross519']=[[x,s,LEVEL] for x,s in [
        (-lane,midpoint),(-lane,176.605),(-1.42,176.605),(-1.42,174.78),
        (2.26,174.78),(2.26,176.85),(lane,176.85),(lane,midpoint)]]
    nav['lowerPaths'].append(nav['cross519'])


def doors(q,nav,batches):
    # Append both moving assemblies after all existing feedback IDs.
    for label,x,s,axis,turn in [
        ('Orlop · Starboard provision vestibule',4,sum(STBD)/2,(0,-1),-1),
        ('Orlop · Refrigerated store',5.46,174.52,(-1,0),1)
    ]:
        d=Parts(batches,'LowerLeaf','after',(x,s,q.levels[LEVEL]),axis)
        door(d,.92,2)
        leaves[-1].update(kind='public',level=LEVEL,label=label,turn=turn,gate519=True)
        nav['leaves'].append(leaves[-1])
