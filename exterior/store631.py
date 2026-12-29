"""Trial transverse channel beams below G. No change to walking limits."""
from math import cos,sin,tau
from fittings import Parts
from store628 import LOCKER,HALF,PITCH,G_WIDTH,REACH
from peaks52 import PEAK526

DEPTH=10*.0254  # Published amidship depth. End scantlings remain unknown.
RETURN=.076
CARLING=.056
LIP=.012

def channel(span):
    return [(0,0),(0,DEPTH),(span,DEPTH),(span,DEPTH-LIP),
            (.010,DEPTH-LIP),(.010,LIP),(span,LIP),(span,0)]

def rolled(part,rows,hand=1):
    # End flanges are convex quads. In particular the outer ends may
    # taper with the shell and need not lie in a single plane.
    n=len(rows[0])
    if n==8:
        caps=((0,1,4,5),(1,2,3,4),(0,5,6,7))
    else:
        assert n==6
        caps=((0,1,2,3),(0,3,4,5))
    if hand<0:
        caps=[tuple(n-1-i for i in c[::-1]) for c in caps]
    last=(len(rows)-1)*n
    ends=[c[::-1] for c in caps]+[tuple(last+i for i in c) for c in caps]
    for k in range(len(rows)-1):
        for i in range(n):
            a,b=k*n+i,k*n+(i+1)%n
            ends.append((a,b,b+n,a+n))
    part.add('iron',[p for row in rows for p in row],ends,True)

def build(batches,section,width,top):
    beam=Parts(batches,'PeakBeam631','bow',(0,0,0))
    border=Parts(batches,'PeakTrim631','bow',(0,0,0))
    knee=Parts(batches,'PeakKnee631','bow',(0,0,0))
    detail=Parts(batches,'Detail.Peak631','bow',(0,0,0))
    def head(x,s,z,hand=0):
        # Small domed heads. The two seating planes are the back of a
        # knee or beam clip and the transverse face of the return angle.
        def point(u,v,h):
            if hand:return (x+hand*h,-s+hand*u,z+v)
            return (x+u,-s-h,z+v)
        nodes=[point(r*cos(i*tau/8),r*sin(i*tau/8),h)
               for r,h in [(.016,0),(.012,.008)] for i in range(8)]
        nodes.append(point(0,0,.012))
        faces=[]
        for i in range(8):
            j=(i+1)%8
            faces.extend([(i,j,j+8,i+8),(i+8,j+8,16)])
        detail.add('port',nodes,faces,True)
    x,_,mouth,*_=PEAK526
    l,r=x-.47,x+.47
    a,b=mouth-.47,mouth+.47
    # The 142F web and locker face bound the two longitudinal channels.
    fore=round(LOCKER-2*PITCH,4)
    aft=LOCKER-HALF
    assert fore<a-.042 and b+.042<aft
    for hand,edge in ((1,l),(-1,r)):
        outer=edge-hand*CARLING
        rolled(border,[[(outer+hand*u,-s,top(0,s)-h)
                     for u,h in channel(CARLING)[::hand]]
                     for s in (fore,aft)],hand)
    # 56.2 mm between the after edge and the wall. Keep a shorter return
    # outside the hole. Clip the transverse lips at both side channels.
    for sign,s in [(1,a),(-1,b)]:
        for start,end,hi,lo,t in [(l,r,0,LIP,.042),(l,r,DEPTH-LIP,DEPTH,.042),
                                (l-CARLING+.010,r+CARLING-.010,LIP,DEPTH-LIP,.010)]:
            border.sweep('iron',[[(u,-s+sign*ds,top(u,s-sign*ds)-h)
                              for ds,h in [(0,hi),(0,lo),(t,lo),(t,hi)][::sign]]
                              for u in (start,end)],True)

    for f in range(141,155):
        s=round(LOCKER-(f-140)*PITCH,4)
        cuts={u:section(s-u) for u in (0,.010,RETURN)}
        def seat(hand,u,h,reach):
            line=cuts[u][hand]
            # Follow the flaring inner return at each flange height.
            x=0
            for _ in range(3):
                x=hand*(width(line,top(x,s-u)-h)-reach)
            return x
        def end(sign):
            return [(seat(sign,u,h,REACH-.002),u,h) for u,h in channel(RETURN)]
        def flat(x):
            return [(x,u,h) for u,h in channel(RETURN)]
        def point(row):
            return [(v,-s+u,top(v,s-u)-h) for v,u,h in row]
        # One station intersects the existing scuttle. Stop the two half
        # beams on the outside faces of the new longitudinal members.
        spans=[(end(-1),end(1))]
        if a<s<b:
            assert f==141
            spans=[(end(-1),flat(l-CARLING)),(flat(r+CARLING),end(1))]
        for left,right in spans:
            mids=[flat(x) for x in (-G_WIDTH,G_WIDTH)
                  if max(v for v,u,h in left)<x<min(v for v,u,h in right)]
            rolled(beam,[point(row) for row in [left,*mids,right]])

        # Plate knees on the aft faces. The outer leg laps onto the angle
        # above the reverse bar toe. Shorten the arm near the stem.
        for hand in [-1,1]:
            root=abs(seat(hand,0,.17,REACH))
            arm=min(.49,root*.65)
            def outer(h,d=.184):return abs(seat(hand,0,h,d))
            outline=[(outer(.045),.045),(outer(.464),.464),
                     (root-.075,.464),(root-arm,.220),(root-arm,.045)]
            knee.sweep('iron',[[(hand*v,-s-offset,top(v,s)-h)
                              for v,h in outline[::hand]] for offset in (.012,0)],True)
            # Fitted fastener marks in the optional close-range pack.
            for v,h in [(outer(.305,.208),.305),(outer(.410,.208),.410),
                        (root-arm*.31,.100),(root-arm*.80,.100)]:
                z=top(v,s)-h
                head(hand*v,s+.012,z)

        if f in (141,142):
            # Angle clips connect the interrupted beam and its neighbour
            # to the longitudinal carlings. Stay clear of the opening.
            clip=[(0,0),(0,.065),(.009,.065),(.009,.009),(.065,.009),(.065,0)]
            for hand,u in [(-1,l-CARLING),(1,r+CARLING)]:
                z=top(u,s)
                rolled(detail,[[(u+hand*v,-s-w,z-h) for v,w in clip[::hand]]
                                      for h in (.218,.040)],hand)
                for h in (.082,.176):
                    head(u+hand*.039,s+.009,z-h)
                    head(u+hand*.009,s+.039,z-h,hand)
