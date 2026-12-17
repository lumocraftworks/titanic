"""Open A Deck. Services and furniture are provisional arrangements."""
from math import cos,sin,pi
from fittings import Parts
from skin import zone

def chair(d,folded,q):
    # Local X along the deck, Y outboard. MCNY envelope in inches.
    frame=Parts(d.batches,'ChairFrames',d.section,d.origin,d.axis[:2])
    w,L,H=[n*.0254 for n in (22.5,54,37.75)]
    for j in [-1,1]:
        x=j*(w/2-.024)
        for a,b in [((.04,H-.025),(.315,.325)),((.315,.325),(.762,.39)),
                    ((.162,.01),(.68,.594)),((.786,.012),(.243,.55)),
                    ((.206,.555),(.731,.594))]:
            frame.girder('deck',(x,*a),(x,*b),.039,.046,True)
        d.rod('buff',(x-j*.02,.481,.347),(j*w/2,.481,.347),.027,True,8)
    # Rounded upper rail, side pivots and slatted folding footboard.
    frame.pipe('deck',[(-.28,.039,.849),(-.28,.032,.917),(-.249,.029,.952),
                       (.249,.029,.952),(.28,.032,.917),(.28,.039,.849)],.022,True,6)
    for j in [-1,1]:
        for y,z in [(.231,.549),(.689,.583),(.752,.389)]:
            d.rod('port',(j*.265,y,z),(j*.294,y,z),.021,True,6)
        frame.girder('deck',(j*.252,.021,.244),(j*.252,.172,.012),.035,.038,True)
        frame.girder('deck',(j*.252,.021,.244),(j*.252,.283,.408),.035,.038,True)
    for j in [-1,1]:
        # Arm caps and pinned folding braces. Broader bearing surface at hand.
        x=j*(w/2-.024)
        # Round both ends of the arm cap and ease its rolled edges.
        d.sweep('deck',[[(x+k*w,y,z+h) for k,h in
            [(-1,0),(-1,.014),(-.78,.023),(.78,.023),(1,.014),(1,0)]]
            for y,z,w in [(.178,.584,.01),(.19,.585,.027),(.205,.586,.033),(.73,.623,.033)]],True)
        d.rod('deck',(x,.73,.607),(x,.73,.635),.033,True,10)
        d.girder('port',(x,.52,.37),(x,.68,.571),.016,.022,True)
        d.rod('buff',(x,.521,.371),(x+j*.029,.521,.371),.014,True,8)
    for i in range(9):
        x=(i-4)*.053
        d.girder('deck',(x,.056,H-.044),(x,.307,.352),.042,.021,True)
    for y,z in [(.035,H-.024),(.283,.408),(.749,.383),(.708,.099)]:
        frame.box('deck',0,y,z-.024,w-.026,.04,.048,True)
    for i in range(7):
        d.box('deck',0,.345+i*.062,.315+i*.009,w-.068,.053,.023,True)
    # Hinged footrest tucked down against the front rail or extended.
    def foot(t):
        return (.77+q.foldReach*t,.387-.318*t) if folded else (.77+(L-.794)*t,.387-.145*t)
    for j in [-1,1]:
        frame.girder('deck',(j*.229,*foot(0)),(j*.229,*foot(1)),.035,.042,True)
    for j in [-1,1]:
        frame.girder('deck',(j*.228,*foot(1)),(j*.219,.697,.029),.026,.029,True)
    for j in [-1,1]:
        d.rod('buff',(j*.207,.77,.387),(j*.262,.77,.387),.021,True,8)
    for i in range(7):
        # Follow the hinge angle. Each board spans the width of the footrest.
        y0,h0=foot((i+.09)/7)
        y1,h1=foot((i+.91)/7)
        dy,dh=y1-y0,h1-h0
        scale=.0095/(dy*dy+dh*dh)**.5
        d.sweep('deck',[[(x,y-k*dh*scale,z+k*dy*scale)
                         for x,k in [(-.223,-1),(.223,-1),(.223,1),(-.223,1)]]
                        for y,z in [(y0,h0),(y1,h1)]],True)
    for j in [-1,1]:
        x=j*.228
        d.girder('buff',(x,.708,.375),(x,*foot(.16)),.017,.012,True)
        d.rod('port',(x,.724,.382),(x+j*.021,.724,.382),.011,True,6)

def promenade(q,batches,deck,nav):
    from walkway import deck_joints,lining
    deck_joints(q,batches,deck)
    for side in [-1,1]:
        for start,count,wall,folded in q.chairRuns:
            for i in range(count):
                s=start+q.chairPitch*i
                x=side*(wall+.13)
                d=Parts(batches,'Detail.Chairs.%d'%int(start),zone(s),(x,s,deck(x,s,'A')),(0,side))
                # Never bury furniture inside the lounge projections.
                a,b=s-.286,s+.286
                l,r=sorted([x,x+side*(.805+q.foldReach if folded else 1.372)])
                assert not any(level=='A' and a<end and b>start and l<right and r>left
                               for level,start,end,left,right in nav['obstacles']), (s,x)
                chair(d,folded,q)
                nav['obstacles'].append(['A',a,b,l,r])
        nav['obstacles'].append(['A',27.35,165.4,*sorted([side*13.05,side*13.34])])
        # Sockets and a light wire through the open bays above the handrail.
        for i in range(q.promenadeBays):
            s=87.9616+i*(165.4-87.9616)/q.promenadeBays
            S=87.9616+(i+1)*(165.4-87.9616)/q.promenadeBays
            x=side*13.12
            d=Parts(batches,'A.Edge',zone(s),(0,0,0))
            def pt(u,h,offset=0):return x-side*offset,-u,deck(x,u,'A')+h
            # Post centres and overhead returns from the Browne comparison.
            for name,wire in [('Upper',q.wireHeight),('Lower',q.lowerWire)]:
                if not wire:continue
                line=Parts(batches,'A.Wire.'+name,zone(s),(0,0,0))
                # Tensioned spans end at eyes on the two opposing posts.
                for u,hand in [(s,1),(S,-1)]:
                    eye=u+.104*hand
                    line.rod('iron',pt(u,wire),pt(eye-.022*hand,wire),.012,True,6)
                    line.pipe('iron',[pt(eye+.023*cos(k*pi/5),wire+.023*sin(k*pi/5))
                                      for k in range(11)],.006,True,5)
                line.pipe('iron',[pt(s+.104+(S-s-.208)*k/6,wire-.017*k*(6-k)/9) for k in range(7)],.007,True,6)
            detail=Parts(batches,'Detail.Bay',zone(s),(0,0,0))
            # Clamp the foot of each open-bay upright inside its existing strip.
            shoe=Parts(batches,'Detail.PostShoe',zone(s),(0,0,0))
            shoe.girder('chalk',pt(s-.125,.021),pt(s+.125,.021),.136,.04,True)
            for dx in [-.045,.045]:
                for ds in [-.093,.093]:
                    shoe.rod('iron',pt(s+ds,.04,dx),pt(s+ds,.063,dx),.014,True,6)
            lining(q,batches,deck,side,i,s,S)
            # Two beams per full bay. A shallow box and three longitudinal runs.
            for k in range(2):
                t=s+(S-s)*k/2
                # Land on the actual house, or the outboard carling at a
                # stair opening. Carry the framing across the verandah return.
                inner=(8.65 if t<105.9 else 5.35 if t<110 else 5 if t<120
                       else 7.2 if t<129 else 9.05 if t<134.1 else q.smokeBase
                       if t<q.court[0] else 9.75 if t<q.court[1] else 8.04)
                for outline in (q.loungeBays,q.smokeBays):
                    for (u,l),(v,r) in zip(outline,outline[1:]):
                        if u<=t<v:inner=l+(r-l)*(t-u)/(v-u)
                if 106.94<t<109.36:inner=6.76
                if q.stewards[3]-.55<t<q.stewards[3]+.55:inner=5.1
                width=13.12-inner+.015
                g=Parts(batches,'A.Beam',zone(t),(x,t,deck(x,t,'T')))
                g.girder('chalk',(0,0,-.184),(-side*width,0,-.15),.032,.148,True)
                g.girder('chalk',(0,0,-.258),(-side*width,0,-.224),.106,.019,True)
            if S>q.court[1]:
                u=max(q.court[1],s)
                d.girder('chalk',pt(u,2.605,5.08),pt(S,2.605,5.08),.129,.152,True)
            if S>q.court[1]-.05 or 106<S<120:continue
            # Keep the innermost run clear of the verandah wall.
            for off,r in [(1.76,.042),(2.90,.073),(3.22,.056)]:
                a,b=pt(s,2.546,off),pt(S,2.546,off)
                d.rod('chalk',a,b,r,True,8)
                # Flanged joints and U straps read separately in the Browne view.
                joint=s+.29
                for shift in (-.027,.009):
                    detail.rod('chalk',pt(joint+shift,2.546,off),pt(joint+shift+.018,2.546,off),r+.016,True,12)
                if i%2==0:
                    d.rod('chalk',a,pt(s+.118,2.546,off),r+.017,True,8)
                    for j in [-1,1]:
                        delta=off+j*(r+.025)
                        detail.rod('iron',pt(s+.06,2.546,delta),pt(s+.06,2.824,delta),.011,True,6)
                        detail.rod('iron',pt(s+.06,2.79,delta),pt(s+.06,2.836,delta),.024,True,6)
                    detail.pipe('iron',[pt(s+.06,2.546-(r+.025)*sin(k*pi/8),off+(r+.025)*cos(k*pi/8))
                                        for k in range(9)],.011,True,6)
                # Return the cut ends into the overhead at the landing breaks.
                for u,sign in [(s,1),(S,-1)]:
                    if (sign==1 and (i==0 or s<120<=S)) or (sign==-1 and (S<=106<S+S-s or S<=157.75<S+S-s)):
                        d.pipe('chalk',[pt(u+sign*.13,2.546,off),pt(u,2.546,off),
                                        pt(u-sign*.09,2.622,off),pt(u-sign*.09,2.80,off)],r,True,10)
            d.girder('chalk',pt(s,2.605,2.59),pt(S,2.605,2.59),.129,.152,True)
            if i%3==0:
                light=Parts(batches,'Detail.Housing',zone(s),(x-side*2.14,s+.39,deck(x,s+.39,'T')))
                for h,H,r,m in [(-.177,-.117,.138,'iron'),(-.234,-.17,.103,'glass'),(-.254,-.231,.071,'chalk')]:
                    light.rod(m,(0,0,h),(0,0,H),r,True,12)
                light.pipe('iron',[(.104*cos(k*pi/10),.104*sin(k*pi/10),-.215) for k in range(21)],.009,True,6)
                for k in range(4):
                    x,y=.109*cos(k*pi/2),.109*sin(k*pi/2)
                    light.rod('iron',(x,y,-.163),(.57*x,.57*y,-.251),.008,True,5)
