"""Open A Deck. Services and furniture are provisional arrangements."""
from math import cos,sin,pi
from fittings import Parts
from skin import zone

def chair(d,folded):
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
    for i in range(9):
        x=(i-4)*.053
        d.girder('deck',(x,.056,H-.044),(x,.307,.352),.042,.021,True)
    for y,z in [(.035,H-.024),(.283,.408),(.749,.383),(.708,.099)]:
        frame.box('deck',0,y,z-.024,w-.026,.04,.048,True)
    for i in range(7):
        d.box('deck',0,.345+i*.062,.315+i*.009,w-.068,.053,.023,True)
    # Hinged footrest tucked down against the front rail or extended.
    def foot(t):
        return (.77+.074*t,.387-.34*t) if folded else (.77+(L-.794)*t,.387-.145*t)
    for j in [-1,1]:
        frame.girder('deck',(j*.229,*foot(0)),(j*.229,*foot(1)),.035,.042,True)
    for i in range(7):
        y,h=foot((i+.5)/7)
        d.box('deck',0,y,h,.446,.026 if folded else .058,.032,True)

def promenade(q,batches,deck,nav):
    for side in [-1,1]:
        for start,count,wall,folded in q.chairRuns:
            for i in range(count):
                s=start+.7315*i
                x=side*(wall+.13)
                d=Parts(batches,'Detail.Chairs.%d'%int(start),zone(s),(x,s,deck(x,s,'A')),(0,side))
                # Never bury furniture inside the lounge projections.
                a,b=s-.286,s+.286
                l,r=sorted([x,x+side*(.87 if folded else 1.372)])
                assert not any(level=='A' and a<end and b>start and l<right and r>left
                               for level,start,end,left,right in nav['obstacles']), (s,x)
                chair(d,folded)
                nav['obstacles'].append(['A',a,b,l,r])
        nav['obstacles'].append(['A',27.35,165.4,*sorted([side*13.05,side*13.34])])
        # Sockets and a light wire through the open bays above the handrail.
        for i in range(q.promenadeBays):
            s=87.9616+i*(165.4-87.9616)/q.promenadeBays
            S=87.9616+(i+1)*(165.4-87.9616)/q.promenadeBays
            x=side*13.12
            d=Parts(batches,'A.Edge',zone(s),(0,0,0))
            def pt(u,h,offset=0):return x-side*offset,-u,deck(x,u,'A')+h
            d.rod('iron',pt(s,1.712),pt(S,1.712),.009,True,5)
            d.rod('deck',pt(s,1.059),pt(S,1.059),.045,True,8)
            for k in range(2):
                u=s+(S-s)*k/2
                d.girder('chalk',pt(u,.03,.091),pt(u,1.035,.091),.069,.096,True)
                d.girder('chalk',pt(u,.86,.091),pt(u,1.02,.176),.064,.068,True)
            # Two beams per full bay. A shallow box and three longitudinal runs.
            if S>157.75:continue
            for k in range(2):
                t=s+(S-s)*k/2
                width=4.38 if t<105.9 else 5.72 if t<129 else 4 if t<151 else 3.3
                g=Parts(batches,'A.Beam',zone(t),(x,t,deck(x,t,'T')))
                g.girder('chalk',(0,0,-.184),(-side*width,0,-.15),.032,.148,True)
                g.girder('chalk',(0,0,-.258),(-side*width,0,-.224),.106,.019,True)
            if 106<S<120:continue
            for off,r in [(1.43,.042),(2.39,.073),(2.65,.056)]:
                a,b=pt(s,2.546,off),pt(S,2.546,off)
                d.rod('chalk',a,b,r,True,8)
                if i%2==0:
                    d.rod('chalk',a,pt(s+.118,2.546,off),r+.017,True,8)
                    d.rod('iron',pt(s+.06,2.58,off),pt(s+.06,2.79,off),.017,True,5)
            d.girder('chalk',pt(s,2.605,2.031),pt(S,2.605,2.031),.129,.152,True)
            if i%3==1:
                light=Parts(batches,'Detail.Housing',zone(s),(x-side*1.77,s+.39,deck(x,s+.39,'T')))
                for h,H,r,m in [(-.177,-.117,.138,'iron'),(-.234,-.17,.103,'glass'),(-.254,-.231,.071,'chalk')]:
                    light.rod(m,(0,0,h),(0,0,H),r,True,12)
