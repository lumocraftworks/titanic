"""A Deck public rooms. Dimensions in ship coordinates. See study 20."""
from math import pi,sin,cos
from service_stair import limits
from skin import zone
from fittings import Parts
import pantry325 as service

def rooms(q,routes,solid,box,face):
    p=q.publicA
    z=q.levels['A']
    start,step,alcove,bend,fore=p['forward']
    aft=p['loungeEnd']
    hall,smoke=p['afterHall']
    end,_,cafe,_=q.court
    g=p['galleryX']
    x=p['aftX']
    low=q.levels['T']-z-.115
    high=q.levels['R']-z-.07
    # Keep ceiling liners close to the roof soffit. The two galleries
    # stop before the service stair opening.
    for a,b,l,r in q.lounge+[(smoke,end,-q.smokeBase,q.smokeBase)]:
        box('shell','chalk',(l+r)/2,(a+b)/2,z+high-.061,r-l,b-a,.046)
    for a,b,l,r in [(start,step,3.15,6.8),(step,fore,3.15,5.05),
                    (aft,110,-5.35,-3.15),(aft,service.BAR_END,3.15,5.35),(120,hall,-7.2,-3.15)]:
        box('shell','chalk',(l+r)/2,(a+b)/2,z+low-.085,r-l,b-a,.055)
    routes['publicA']=[]
    routes['barService']=[]
    # Station or transverse coordinate, limits along wall, clear openings.
    def wall(at,l,r,doors=(),side=False,H=low,mat='chalk',group='publicA'):
        def piece(a,b):
            if b-a<.001:return
            bounds=(a,b,at-.052,at+.052) if side else (at-.052,at+.052,a,b)
            if side and mat=='chalk':
                from glazing219 import cut
                routes['obstacles'].append(['A',*bounds])
                cut(at,a,b,H,z,mat,box,face)
            else:solid('A',*bounds,H,mat)
        def trim(u,w,d,h,t,m):
            X,S=(at,u) if side else (u,at)
            box('shell',m,X,S,z+h,d if side else w,w if side else d,t)
        for centre,w,name in doors:
            a,b=centre-w/2,centre+w/2
            assert a>=l and b<=r,(name,l,r,a,b)
            piece(l,a)
            head=2.92 if name=='Reading recess' else 2.22
            trim(centre,w,.104,head,H-head,mat)
            for u in [a,b]:
                trim(u,.076,.154,0,2.24,'deck')
                trim(u,.132,.194,0,.188,'deck')
                trim(u,.141,.179,2.074,.13,'buff')
            trim(centre,w+.22,.182,head-.005,.097,'deck')
            trim(centre,w+.32,.205,head+.101,.048,'deck')
            S,X=(centre,at) if side else (at,centre)
            routes[group].append(['A',S,X,w,name,'x' if side else 's'])
            l=b
        piece(l,r)
    def bays(sign,base,a,b,outline):
        # Cut through the original flat wall to the inside of each bay.
        # Retain a continuous low seat wall and a deep head reveal.
        last=a
        for (u,l),(v,r) in zip(outline,outline[1:]):
            if v<=a or max(l,r)<=base:continue
            u=max(a,u)
            if u>last:wall(sign*(base-.052),last,u,side=True,H=high)
            for h,H in [(0,.64),(2.47,high)]:
                box('shell','deck',sign*(base-.052),(u+v)/2,z+h,.104,v-u,H-h)
            for h in [.64,2.47]:
                pts=[(sign*x,s,z+h) for x,s in [(base-.16,u),(l,u),(r,v),(base-.16,v)]]
                face('shell','deck',pts)
            last=v
        if last<b:wall(sign*(base-.052),last,b,side=True,H=high)
    # Forward reach, port recess and two sides of the No. 2 casing.
    from vestibule267 import CASING,OUTER,recess
    recess(start,z,low,solid,box,wall,routes)
    from frontage274 import wall as arch_wall,END
    arch_wall(start,OUTER+.45,-CASING,z,low,.104,END,False,box,face,routes)
    wall(start,-CASING,7.15,[(g,1.53,'Forward Grand gallery')])
    wall(start,8.05,8.6)
    box('shell','chalk',7.60,start,z+2.06,.90,.104,low-2.06)
    for jamb in [7.16,8.04]:box('shell','deck',jamb,start,z,.066,.113,2.09)
    box('shell','deck',7.60,start,z+2.04,.962,.064,.097)
    # Port opens to the casing. The registered gallery belongs to starboard.
    solid('A',start+.052,step,-CASING,3.15,low)
    solid('A',step,bend,-CASING,3.15,low)
    wall(6.748,start,step,side=True)
    wall(step,5.05,6.8)
    wall(4.998,step,fore,side=True)
    # 14b shows one continuous promenade up to the port casing. The
    # vent and fan symbols are inboard of the existing solid at -3.30.
    wall(alcove,-8.65,-3.3,H=high)
    bays(-1,8.65,alcove,fore,q.readingBay)
    wall(-3.3,alcove,bend,side=True,H=high)
    wall(bend,-3.3,3.15,H=high)
    wall(3.15,bend,fore,[(p['readingDoor'],1.26,'Reading and writing room')],True,high)
    # Raised reading recess, with a short transition under the arch.
    rise=p['alcoveStep']
    box('shell','deck',-5.975,(alcove+bend-.42)/2,z,5.35,bend-alcove-.42,rise)
    face('shell','deck',[(X,S,z+h) for X,S,h in [(-8.65,bend,0),(-3.3,bend,0),(-3.3,bend-.42,rise),(-8.65,bend-.42,rise)]])
    wall(bend,-8.65,-3.3,[(-6,3.24,'Reading recess')],H=high)
    # Fig. 80 shows a continuous wall between the rooms, including
    # the reading-room fireplace. Reach each from the starboard passage.
    wall(fore,-8.65,8.65,[(g,1.55,'Lounge forward doors')],H=high)
    for sign in [-1,1]:
        bays(sign,8.65,fore,aft,q.loungeBays)
    solid('A',p['bookcase'],aft,-3.15,3.15,high,'deck')
    wall(aft,-8.65,8.65,[(x,1.45,'Lounge after doors'),(-x,1.44,'Lounge bar lobby')],H=high)
    # The service stair crosses the gallery at A. Its opening and side
    # exit are defined in decks.py. Keep both through paths unobstructed.
    a,b,turn=limits(q)
    solid('A',aft+.052,a,-3.15,3.15,low)
    solid('A',b,120,-3.15,3.15,low)
    wall(-5.298,aft,110,side=True)
    wall(110,-5.35,-5)
    wall(-4.948,110,q.stewards[3]-.65,side=True)
    wall(-4.948,q.stewards[3]+.65,120,side=True)
    # 14b. The lounge deck pantry opens at the stewards’ return.
    # Separate it from the cloakroom by the full tank room.
    routes['pantry325']=[]
    start325,outer,divide=service.BAR_END,service.OUTER,service.TANK_END
    wall(5.298,aft,start325,side=True)
    wall(start325,3.15,outer)
    wall(outer,start325,120,[(service.PANTRY,service.WIDTH,'Lounge deck pantry')],
         side=True,group='pantry325')
    wall(outer,divide,hall,[(service.CLOAK,service.WIDTH,'Aft cloakroom')],
         side=True,group='pantry325')
    for u,v in [(start325,120),(divide,hall)]:
        box('shell','chalk',(3.15+outer)/2,(u+v)/2,z+low-.085,outer-3.15,v-u,.055)
    wall(120,-7.2,-5)
    wall(-7.148,120,hall,side=True)
    solid('A',120,hall,-3.15,3.15,low)
    solid('A',120,divide,3.15,outer+.052,low)
    wall(hall,-9.05,9.05,[(x,1.49,'After Grand gallery')])
    # Two independent plate-glass doorways to the U-shaped smoking room.
    wall(smoke,-q.smokeBase,q.smokeBase,[(sign*p['smokeDoor'],1.49,'Smoking room '+name)
            for sign,name in [(-1,'port'),(1,'starboard')]],H=high)
    solid('A',smoke+.052,p['ventEnd'],-2.89,2.89,high,'deck')
    for hand in [-1,1]:
        bays(hand,q.smokeBase,smoke,end,q.smokeBays)
    # Read fig. 9. The revolving door aligns with the raised roof,
    # while the chimney projects forward and the bar straddles that line.
    assert abs(end-q.smoking[1])<.001 and abs(smoke-q.smoking[0])<.001
    h=p['hearth']
    divide=q.smokeBar['divide']
    fwd,back=q.smokeBar['service']
    wall(h,-3.15,3.15,H=high,mat='deck')
    wall(-3.15,h,end,[(fwd,.89,'Bar to smoking room')],True,high,'deck','barService')
    wall(-3.15,end,157.8,[(back,.88,'Bar to port verandah')],True,low,'chalk','barService')
    wall(3.15,h,end,side=True,H=high,mat='deck')
    wall(3.15,end,157.8,side=True)
    wall(divide,h,end,side=True,H=high)
    wall(divide,end,157.8,[(back,.86,'Pantry to bar')],True,low,'chalk','barService')
    wall(157.76,-3.15,3.15)
    wall(end,-q.smokeBase,-3.15,[(-cafe,1.64,'Port revolving door')],H=high)
    wall(end,3.15,q.smokeBase,H=high)
    # Counter and work surface. Keep the port staff lane clear.
    for X,S,W,L in [(-.81,h+.33,2.84,.50),(2.76,156.17,.59,2.91)]:
        solid('A',S-L/2,S+L/2,X-W/2,X+W/2,.935,'deck')
        box('shell','chalk',X,S,z+.935,W+.07,L+.07,.057)
    # Hold revolving leaves folded for inspection. The two curved side
    # cheeks and their collision segments leave the central lane open.
    r=p['drumRadius']
    for hand in [-1,1]:
        for i in range(10):
            points=[(-cafe+hand*r*cos(t),end+r*sin(t)) for t in [(k-5)*pi/22 for k in (i,i+1)]]
            (l,u),(m,v)=points
            routes['obstacles'].append(['A',u,v,min(l,m)-.03,max(l,m)+.03])
            for mat,h,H in [('deck',0,.43),('glass',.43,2.06),('deck',2.06,2.23)]:
                face('shell',mat,[(X,S,z+Z) for X,S,Z in [(l,u,h),(m,v,h),(m,v,H),(l,u,H)]])
