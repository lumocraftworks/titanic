"""Browne promenade details and the two faceted returns of the smoking room."""
from math import ceil,cos,sin,pi,hypot
from fittings import Parts
from skin import zone
from vestibule267 import CASING

def deck_joints(q,batches,deck):
    # Lay flush strips in the actual deck planes. Carry the joints along the
    # ship, stopping at the expansion gap. Stagger end butts over four runs.
    pitch,gap,length=q.boardStock
    for side in [-1,1]:
        # Split at both expansion strips, sheer changes and house setbacks.
        cuts=sorted(set(q.walkwayCuts+[48,55.92,65.8,70,75.4,81.2,86.4,105.9,110,120,129,
                      134.1,*q.court[:2]]+[s for s,_ in q.sheer if 27.5<s<165.4]+
                      [s+d for s in q.expansion for d in (-.09,.09)]))
        for a,b in zip(cuts,cuts[1:]):
            if b-a<.01 or any(abs((a+b)/2-s)<.09 for s in q.expansion):continue
            region=zone((a+b)/2)
            d=Parts(batches,'Detail.Caulking.%d'%int(a//8),region,(0,0,0))
            def strip(l,r,u,v):
                if v-u<.001:return
                d.add('port',[(side*x,-s,deck(x,s,'A')+.004)
                            for x,s in [(l,u),(r,u),(r,v),(l,v)]],[(0,1,2,3)],True)
            # Do not draw joints through the midships stair or across a lobby.
            wall=(9.53 if a<55.92 else 8.67 if a<65.8 else 6.8 if a<70 else
                  8.65 if side<0 and 75.4<=a<81.2 else 5.05 if a<81.2 else
                  9.82 if a<105.9 else 6.76 if a<110 else 5.1 if a<120 else
                  7.2 if a<129 else 9.56 if a<q.court[0] else 9.78 if a<q.court[1] else 9.35)
            if side<0 and 65.8<=a<70:wall=CASING
            for i in range(int((12.91-wall)/pitch)+1):
                x=12.91-i*pitch
                strip(x-gap/2,x+gap/2,a,b)
                joint=87.9616+length*((i%4)/4)
                joint+=ceil((a-joint)/length)*length
                while i and joint<b:
                    strip(x+gap/2,x+pitch-gap/2,joint,min(b,joint+gap))
                    joint+=length
            strip(12.93,12.949,a,b)

def lining(q,batches,deck,side,i,s,S):
    region=zone(s)
    d=Parts(batches,'Spandrel',region,(0,0,0))
    f=Parts(batches,'Detail.Face.%d'%(i//5),region,(0,0,0))
    def at(u,r,h):
        x=side*(13.12-r)
        return x,-u,deck(13.12,u,'A')+h
    # Recess between raised angles, with a continuous foot and sill return.
    for h,r,w,b,m in [(.079,.119,.102,.131,'port'),(.97,.112,.09,.068,'chalk'),
                        (1.035,.1,.2,.054,'deck'),(1.075,.138,.109,.04,'deck')]:
        d.girder(m,at(s,r,h),at(S,r,h),w,b,True)
    for k in range(4):
        u=s+(S-s)*k/4
        # A tapered web with a rolled inboard flange, visible edge-on
        # even where the white face of the bulwark is in full daylight.
        rows=[(.113,.208),(.198,.176),(.39,.151),(.761,.151),(.852,.146),(.913,.126),(.965,.088)]
        d.sweep('chalk',[[at(u+du,r,h) for du,r in
                [(-.008,.061),(.008,.061),(.008,R),(-.008,R)][::side]] for h,R in rows],True)
        for (h,r),(H,R) in zip(rows,rows[1:]):
            d.girder('chalk',at(u,r,h),at(u,R,H),.052,.014,True)
        f.girder('chalk',at(u+.023,.068,.139),at(u+.023,.068,.954),.049,.014,True)
        for h in [.174,.391,.607,.823,.939]:
            f.rod('port',at(u-.046,.063,h),at(u-.046,.083,h),.010,True,6)
        if k==0:
            f.girder('chalk',at(u,.066,1.084),at(u,.066,2.598),.054,.012,True)
        for h in [.937,.154]:
            for j in [1,2]:
                v=u+j*(S-s)/12
                f.rod('port',at(v,.064,h),at(v,.083,h),.011,True,5)
    # Return the hand cap inboard with a rounded lower lip.
    f.rod('deck',at(s,.194,1.066),at(S,.194,1.066),.022,True,10)
    for u in [s+.12,S-.12]:
        f.girder('port',at(u,.115,.878),at(u,.185,1.014),.019,.028,True)
    if S<q.court[1]-.05:
        # Riveting along the beam face and the short flange at its end.
        for k in [0,1]:
            t=s+k*(S-s)/2
            for j in range(20):
                r=.25+j*.15
                c=deck(13.12,t,'T')-deck(13.12,t,'A')-.18+r*.007
                f.rod('port',at(t-.025,r,c),at(t-.014,r,c),.008,True,5)

def smoking(q,routes,face,box):
    z=q.levels['A']
    for side in [-1,1]:
        for (a,l),(b,r) in zip(q.smokeBays,q.smokeBays[1:]):
            if max(l,r)<=q.smokeBase:continue
            width=hypot(b-a,r-l)
            def panel(u,v,h,H):
                face('after','chalk',[(side*(l+(r-l)*t/width),a+(b-a)*t/width,z+e)
                    for t,e in [(u,h),(v,h),(v,H),(u,H)]])
            # Follow the picture frames round each bevel. The 1.326 m
            # daylight falls just inside the jambs. Keep full-height piers.
            start=0
            for shift in ([0] if l!=r else [-.9144,.9144]):
                u=width/2+shift-.663
                v=u+1.326
                panel(start,u,0,2.78)
                panel(u,v,0,.87)
                panel(u,v,2.265,2.78)
                start=v
            panel(start,width,0,2.78)
            routes['obstacles'].append(['A',a,b,*sorted([side*q.smokeBase,side*max(l,r)])])
