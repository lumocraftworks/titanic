"""B Deck. The Shipbuilder, fig. 108, modelled beads over intact lining."""
from math import ceil
from fittings import Parts

def trim(p,name,deck,nav):
    if name in ('B-7','B-8','B-9','B-10','B-38','B-39'):return
    _,a,b,l,r=next(row for row in nav['forwardCabins'] if row[0]==name)
    # Face the room. The two forward pairs have fore-and-aft bedsteads.
    x,s=p.origin[:2]
    if p.axis.x:
        inward=1 if s-a<b-s else -1
        X,S=(l+r)/2,(a if inward>0 else b)+inward*.042
        side=(0,inward)
        width=r-l-.084
    else:
        if name in ('B-14','B-15'):a=27.12  # B-16/17 doorway return
        inward=1 if x<0 else -1
        X,S=(r if x>0 else l)+inward*.042,(a+b)/2
        side=(inward,0)
        width=b-a-.084
    assert .44<abs((X-x)*side[0]+(S-s)*side[1])<.56,name
    d=Parts(p.batches,'Bead388','room-bridge-388-'+str(int(s//10)),
            (X,S,deck(X,S,'B')),(-side[1],side[0]))
    def point(u,v,z):
        xx=X+u*d.axis.x+v*d.left.x
        ss=S+u*d.axis.y+v*d.left.y
        return (u,v,z+deck(xx,ss,'B')-d.origin.z)
    # Run the dado foot and two fillets of the cornice over the full wall.
    # A few millimetres of rebate hide deck-plane interpolation at corners.
    for profile in [
        [(-.002,-.003),(.018,-.003),(.018,.105),(.022,.109),
         (.022,.124),(.014,.132),(.011,.146),(-.002,.146)],
        [(-.002,2.438),(.013,2.438),(.021,2.447),(.021,2.455),
         (.014,2.461),(.014,2.477),(.025,2.490),(.041,2.498),
         (.047,2.515),(.049,2.528),(.056,2.532),(.056,2.563),(-.002,2.563)]]:
        spans=ceil(width/.55)
        d.sweep('chalk',[[point((i/spans-.5)*(width+.004),v,z) for v,z in profile]
                         for i in range(spans+1)],True)
    # One continuous six-sided moulding. Mitre the short sloping returns
    # with the uprights. Recess remains the underlying shell.
    # Leave plain mounting strips beneath the three shelf brackets.
    # Increase the spacing at the narrow wall and under the lengthwise bed.
    margin=.070 if width<2.5 else .063 if width>3 else .042
    count=round(width/.44)
    pitch=width/count
    pocket=(x-X)*d.axis.x+(s-S)*d.axis.y-.326*p.axis.dot(d.axis)
    for i in range(count):
        center=(i+.5-count*.5)*pitch
        rows=[]
        # Stop the bead at the wall pocket's lower board, which seats
        # directly against the lining. Uprights either side clear the bead.
        wide=pitch/2-margin-.0095
        slot=[j for j in (-1,1) if abs(center+j*wide-pocket)<.126]
        profile=((0,-.002),(.002,.009),(.006,.014),(.012,.014),(.017,.007),(.019,-.002))
        for gap,v in profile:
            w=pitch/2-margin-gap
            low,top=.208+gap,2.342-gap
            clip=.040-gap*.586
            rows.append([point(center+u,v,z) for u,z in
                [(-w,low),(w,low),(w,top-clip),(w-clip,top),(-w+clip,top),(-w,top-clip)]])
        for j in slot:
            for k,(gap,v) in enumerate(profile):
                rows[k].extend([point(center+j*(pitch/2-margin-gap),v,z)
                                for z in ((.989,1.034) if j>0 else (1.034,.989))])
        # The back lies in the lining. The front strips face the cabin.
        count_v=len(rows[0])
        links=[(i,(i+1)%6) for i in range(6)]
        for k,j in enumerate(slot):
            at=1 if j>0 else 5
            links.remove((at,(at+1)%6))
            links.extend([(at,6+k*2),(7+k*2,(at+1)%6)])
        d.add('chalk',[v for row in rows for v in row],
              [(a+j*count_v,a+(j+1)*count_v,b+(j+1)*count_v,b+j*count_v)
               for j in range(len(rows)-1) for a,b in links],True)
