"""No. 6, local ruler from O (111 aft). No penetration of the cargo floor."""
from fittings import Parts
from frame626 import plate

# Plate V. Clear transverse half spans in the Orlop view.
WEBS=((115,3.43),(121,2.87),(125,1.74),(127,2.33))


def station(o,i):
    assert 111<=i<=133
    return round(o+.0254*(33*(min(121,i)-111)+30*max(0,i-121)),4)


def grid(o,a,b):
    # The return of the cargo lining occupies the 131A frame.
    rows=[station(o,i) for i in range(112,131)]
    assert a<rows[0] and rows[-1]<b and abs(station(o,131)-b)<.03
    return rows


def fit(ctx,o,sections,heights):
    q,nav,_,batches,_,_=ctx
    level='AftStore'
    z=q.levels[level]
    part=Parts(batches,'Aft632','stern',(0,0,0))
    for i,edge in WEBS:
        s=station(o,i)
        for hand in (-1,1):
            rows=zip(sections[s],(z+h for h in heights))
            foot=plate(part,hand,s,rows,edge)
            if foot<z+1.82:
                nav['obstacles'].append([level,s-.060,s+.034,*sorted((hand*(edge-.012),hand*11))])
    paths=[]
    for hand in (-1,1):
        def add(points):
            paths.append([[hand*x,s,level] for x,s in points])
        # Two sides of the hatch to the working floor past the third web.
        add([(.72,194.71),(3.38,194.71),(3.38,196.28),(2.98,196.28),
             (2.98,198.96),(2.32,198.96),(2.32,202.88),(1.42,202.88),
             (1.42,206.64),(.72,206.64),(.72,209.57)])
        add([(.72,197.436),(2.4232,197.436),(2.98,197.436)])
    # Test the reported fore-end ladder foot independently of X337.
    paths.append([[-2.98,196.232,level],[0,196.232,level],[2.98,196.232,level]])
    nav['frame632']=dict(paths=paths)
