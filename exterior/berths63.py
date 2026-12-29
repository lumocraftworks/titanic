"""Reversible lower-deck furniture. Station increases aft. See study 63."""
from fittings import Parts
from craft34 import cushion
from berths59 import wash
from skin import zone

NAMES={'Third-class permanent room','After third-class room','Third-class room by court','Second-class room'}

def fit(w,a,b,l,r,name,door=0,reverse=False):
    # door is the fore/aft direction into a branch. The turbine pair instead
    # face inboard from the outer alley. Preserve their existing openings.
    second=name in ('Second-class room','Second class')
    w.nav.setdefault('cabins63',[]).append(w.nav['lowerRooms'][-1])
    def floor(x,s):
        return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
    def part(kind,u,s,dx,ds,L,D):
        X=w.x(u)
        width,length=(L,D) if dx else (D,L)
        assert l+.039<u-width/2 and u+width/2<r-.039,(name,u,width,l,r)
        assert a+.039<s-length/2 and s+length/2<b-.039,(name,s,length,a,b)
        w.nav.setdefault('fittings63',[]).append([w.k,X,s,width,length,kind])
        w.nav['obstacles'].append([w.k,s-length/2,s+length/2,X-width/2,X+width/2])
        return Parts(w.batches,('BasinMirror' if kind=='wash' else 'Cabin')+kind.title()+'63',
                     zone(s),(X,s,floor(X,s)),(dx,ds))
    def bunk(u,s,dx,ds,head,L=1.95,D=.64):
        d=part('bunk',u,s,dx,ds,L,D)
        if (w.k,name) in [('g','Third-class room by court'),('f','Third-class permanent room')]:
            from court131 import berth
            berth(w,d,dx,ds,head,L,D,floor)
            return
        # Local v faces the aisle. Bring every foot down to camber and sheer.
        mat='deck' if second else 'iron'
        for i in (-1,1):
            for j in (-1,1):
                x,y=i*(L/2-.032),j*(D/2-.032)
                z=floor(w.x(u)+dx*x+ds*y,s+ds*x-dx*y)-d.origin.z
                d.rod(mat,(x,y,z-.008),(x,y,1.78),.022,True,6)
                d.rod('buff' if second else mat,(x,y,1.77),(x,y,1.81),.03,True,6)
        for z in (.33,1.23):
            d.box(mat,0,0,z,L-.02,D-.03,.06,True)
            cushion(d,'chalk',0,0,z+.06,L-.052,D-.072,.118)
            cushion(d,'chalk',head*(L/2-.26),0,z+.178,.36,D-.14,.097)
            d.box(mat,head*(L/2-.033),0,z+.06,.04,D-.045,.32,True)
            d.box('deck',0,D/2-.024,z+.02,L-.055,.038,.205,True)
            end=head if second or reverse else 1
            d.rod('buff',(end*.14,D/2-.01,z+.27),(end*.9,D/2-.01,z+.27),.01,True,6)
            for x in (end*.14,end*.9):
                d.rod('buff',(x,D/2-.01,z+.18),(x,D/2-.01,z+.27),.01,True,6)
        if w.k in ('i','h') and name=='After third-class room':
            # Study 124. Scale the study 104 cap and collars to each short frame.
            t=Parts(w.batches,'Edge124' if w.k=='i' else 'Edge129',zone(s),d.origin,(dx,ds))
            for z in (.33,1.23):
                t.box('deck',0,D/2-.024,z+.219,L-.055,.046,.019,True)
                for i in (-1,1):
                    for j in (-1,1):
                        X,Y=i*(L/2-.032),j*(D/2-.032)
                        t.rod('iron',(X,Y,z+.056),(X,Y,z+.092),.028,True,12)
                    for h in (z+.051,z+.186):
                        X=i*(L/2-.080)
                        t.rod('buff',(X,D/2-.006,h),(X,D/2,h),.013,True)
        if second:
            # Study 130. Flush framed fronts and a cap on the aisle edge.
            t=Parts(w.batches,'Trim130',zone(s),d.origin,(dx,ds))
            for z in (.33,1.23):
                t.box('deck',0,D/2-.025,z+.221,L-.054,.046,.017,True)
                for j in (-1,1):
                    t.box('deck',j*(L/2-.082),D/2-.004,z+.038,.036,.008,.163,True)
            for i in (-1,1):
                for j in (-1,1):
                    t.box('deck',i*.46+j*.387,.302,.115,.025,.009,.167,True)
                for h in (.09,.282):
                    t.box('deck',i*.46,.302,h,.799,.009,.025,True)
            # Low twin-front storage, within the berth footprint.
            for i in (-1,1):
                d.box('deck',i*.46,0,.082,.90,.555,.244,True)
                d.box('deck',i*.46,.287,.096,.856,.024,.208,True)
                d.rod('buff',(i*.46-.068,.313,.207),(i*.46+.068,.313,.207),.009,True,6)
                for j in (-1,1):
                    d.rod('buff',(i*.46+j*.06,.298,.207),(i*.46+j*.06,.313,.207),.01,True,6)
    def basin(u,s,dx,ds):
        # Move the origin from the bounding centre back to the mounting rail.
        t=part('wash',u,s,dx,ds,.66,.5)
        t.origin.x-=ds*.15
        t.origin.y+=dx*.15
        wash(t)
        if w.k=='f' and name=='Third-class permanent room':
            from third104 import hardware
            # Transverse backing. The baths share a 90 mm wall on starboard.
            half=.045 if dx>0 and t.origin.x>0 and abs(b-38.6356)<.001 else .037
            back=abs(t.origin.y-(b if dx>0 else a))-half
            assert abs(back-(.16-half))<.001
            hardware(Parts(w.batches,'WashMount134',zone(s),t.origin,(dx,ds)),back)
        if w.k=='g' and name=='Third-class room by court':
            from court131 import mount
            mount(w,t)
        if w.k=='N' and name=='After third-class room':
            # 513. Both stands are 160 mm from their partition axes.
            # Follow the actual axis of each stand, including the aft wall.
            from third104 import hardware
            back=(b-t.origin.y if dx else r-t.origin.x)-.037
            assert abs(back-.123)<.001
            hardware(Parts(w.batches,'WashMount129',zone(s),t.origin,(dx,ds)),back)
        if w.k=='h' and name=='After third-class room':
            from third104 import fit as mount
            mount(w.nav,w.batches,w.deck,w.k,t.origin.x,s,'WashMount129')
        if second:
            t.box('deck',0,.18,.04,.55,.39,.55,True)
            for side in (-1,1):
                t.box('deck',side*.13,.38,.065,.245,.026,.49,True)
                t.rod('buff',(side*.048,.389,.33),(side*.048,.427,.33),.018,True,6)
            # Study 130. Bridge to the lining behind the tank and glass.
            # Side-wall stands sit 10 mm farther from it than end-wall stands.
            m=Parts(w.batches,'Case130',zone(s),t.origin,(dx,ds))
            back=.123 if dx or w.k=='E' else .133
            m.box('deck',0,-back/2-.008,.035,.485,back-.014,1.518,True)
            m.box('deck',0,-back/2-.008,1.503,.294,back-.014,.419,True)
            m.box('deck',0,-back/2+.0055,1.657,.654,back+.013,.086,True)
            for j in (-1,1):
                m.rod('iron',(j*.307,.009,1.69),(j*.307,.022,1.69),.028,True,12)
                m.box('deck',j*.131,.026,1.581,.021,.022,.321,True)
                m.box('deck',0,.026,1.741+j*.158,.275,.022,.018,True)
                m.box('deck',j*.213,.172,-.012,.047,.336,.060,True)
            m.box('deck',0,.01,1.918,.339,.088,.035,True)
    def locker(u,s):
        t=part('locker',u,s,1,0,.49,.56)
        t.box('deck',0,0,.02,.37,.54,1.72,True)
        t.box('deck',0,0,1.74,.39,.56,.045,True)
        # The inboard lockers otherwise present their pulls to the alley wall.
        face=w.hand
        t.box('deck',.181*face,0,.12,.026,.47,1.51,True)
        for j in (-1,1):
            t.box('deck',.198*face,j*.205,.143,.012,.025,1.465,True)
            t.box('deck',.198*face,0,.86+j*.717,.012,.39,.031,True)
            t.box('deck',0,j*.21,-.015,.32,.049,.046,True)
        t.rod('buff',(.23*face,.16,.83),(.23*face,.16,.98),.014,True,10)
        for h in (.843,.967):
            t.rod('buff',(.19*face,.16,h),(.23*face,.16,h),.011,True,8)

    x=(l+r)/2
    s=(a+b)/2
    if door and r-l<2:
        # Narrow return beside the court. Shift the doorway clear of the stack.
        # Study 175. The four court bays now clear the standard trial frame.
        length=1.95 if name=='Third-class room by court' else 1.9
        bunk(l+.363,s,0,w.hand,w.hand*door,length,.59)
    elif door and b-a<2.05:
        bunk(x,s+door*((b-a)/2-.405),door,0,w.hand*door)
        basin(l+.32,s-door*.27,0,w.hand)
    elif door:
        for j in (-1,1):
            bunk(x+j*((r-l)/2-.40),s,0,-j*w.hand,-j*w.hand*door)
        basin(x,s+door*((b-a)/2-.31),door,0)
    elif b-a<1.8:
        # Very long court-side room. A second facing row would close the aisle.
        for u in (l+2.04,l+4.06):bunk(u,a+.39,-1,0,-w.hand)
        basin(r-.31,s,0,-w.hand)
    elif r-l<2.7:
        bunk(r-.36,s,0,-w.hand,1,min(1.95,b-a-.11),.59)
    else:
        outer=l if reverse else r
        hand=-1 if reverse else 1
        for j in (-1,1):
            bunk(outer-hand*1.10,s+j*((b-a)/2-.364),j,0,j*w.hand*hand)
        # Study 245. Keep the washstand on its existing starboard backing.
        # Slide the inferred centre along it to avoid the registered lights.
        station=s
        if w.k=='E' and name=='Second class' and not reverse:
            WASH={90.976:93.54,94.968:96.04,98.96:100.59,102.80:104.948,106.944:108.84,
                  122.63:124.39,126.55:129.16,130.995:133.71,135.1775:137.36,
                  141.05:143.59,152.78:154.54,157.3:159.14}
            station=WASH.get(round(a,4),s)
            assert a+.684+.33<station<b-.684-.33
        if w.k=='N' and name=='After third-class room' and abs(a-196.615)<.001:
            # 513. The rail cannot clear 1925 between the two end stacks.
            # Turn the same stand forward on the aft partition.
            assert w.hand==1 and abs(b-198.94)<.001 and outer-2.075>5.80+.33
            basin(5.80,b-.31,1,0)
        else:
            basin(outer-hand*.31,station,0,-w.hand*hand)
        if r-l>3.9 and not reverse:
            # Leave the surveyed forward detour through bay 152 unobstructed.
            aft_seat=w.k=='E' and second and abs(a-122.63)<.001
            locker(l+.37,a+.38 if aft_seat else b-.38)
            if w.k=='E' and second:
                # Study 142. An upholstery trial in the remaining inboard strip.
                dx=1 if aft_seat else -1
                S=b-.365 if aft_seat else a+.365
                X=l+1.62
                t=part('settee',X,S,dx,0,1.38,.60)
                for i in (-1,1):
                    for j in (-1,1):
                        u,v=i*.615,j*.218
                        z=floor(X+dx*u,S-dx*v)-t.origin.z
                        t.rod('deck',(u,v,z-.008),(u,v,.292),.032,True,10)
                        t.rod('buff',(u,v,z+.02),(u,v,z+.053),.035,True,10)
                    t.box('deck',i*.65,0,.304,.065,.544,.292,True)
                    cushion(t,'deck',i*.65,0,.595,.074,.56,.05)
                t.box('deck',0,0,.247,1.35,.557,.101,True)
                t.box('deck',0,-.254,.327,1.36,.063,.55,True)
                cushion(t,'chalk',0,.056,.347,1.235,.473,.106)
                cushion(t,'chalk',0,-.17,.395,1.233,.142,.456)
                t.box('deck',0,-.217,.856,1.356,.132,.038,True)
