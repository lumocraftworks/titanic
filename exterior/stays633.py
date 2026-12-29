"""No. 2 cargo face at C. Conditional fit, see study 633."""
from fittings import Parts
from motor601 import HEAD

PITCH=(29+7/8)*.0254  # Wilding 20642. Transferred to C for this trial.
REACH=.3048
CHANNEL=.1524
STOCK=.012

def fit(ctx):
    q,nav,_,batches,deck,_=ctx
    _,k,_,b,_,H,_,_,_,r,_=q.cargo37[1]
    z,base=q.levels[k],q.levels['Motor']
    roof=z+q.crew37['height']+.07
    # Face of the existing cargo lining, not the nominal tank face.
    assert abs(b-6.55)<1e-6 and abs(q.crew37['half']-.76)<1e-6
    t=Parts(batches,'Stay633','bow',(0,b,0))
    br=Parts(batches,'Knee633','bow',(0,b,0))

    def member(x,low,high):
        # Roll a channel on the vertical. Omit the mating faces against
        # the partition, floor and ceiling, including the sloping G return.
        d=CHANNEL
        cap=[(-.038,0),(.038,0),(.038,d),(-.038,d),
             (-.038,d-STOCK),(.028,d-STOCK),(.028,STOCK),(-.038,STOCK)]
        points=[(x+a,s,h(s)) for h in (low,high) for a,s in cap]
        t.add('iron',points,[(i,(i+1)%8,8+(i+1)%8,8+i) for i in range(1,8)],True)
        for hand,height in [(1,low),(-1,high)]:
            # Short shoe at each end. Attach to the forward flange.
            def plate(half,poly,skip):
                if hand<0:
                    n=len(poly)
                    skip={(n-2-i)%n for i in skip}
                    poly=poly[::-1]
                p=[(x+a,s,height(s)+hand*h) for a in (-half,half) for s,h in poly]
                br.add('iron',p,[(3,2,1,0),(4,5,6,7)]+[
                    (i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4) if i not in skip],True)
            plate(.038,[(d,0),(REACH,0),(REACH,STOCK),(d,STOCK)],{0,3})
            plate(.006,[(d,STOCK),(REACH,STOCK),(REACH,.052),(d,.38)],{0,3})

    for hand in (-1,1):
        for i in range(11):
            x=hand*(i+.5)*PITCH
            member(x,lambda u:base,lambda u:deck(r,b-u,'g')-HEAD)
            if i<=6:
                # Two short sections over the protected tunnel. Defer
                # the outer four pairs below the Orlop at the turn of bilge.
                member(x,lambda u:roof if i==0 else z,lambda u:z+H)
            for level in (['Motor',k] if 0<i<=6 else ['Motor']):
                nav['obstacles'].append([level,b-REACH,b,x-.038,x+.038])
