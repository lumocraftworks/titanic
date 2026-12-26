"""Single-room furniture. Olympic lots 273 and 297/300 for widths, fig 108 for table."""
from fittings import Parts
from fixtures395 import capture
from detail33 import seat,turn
from doors29 import leaves,record
from mirrors220 import plate,plates

def knob(p,u,v,z):
    p.rod('buff',(u,v,z),(u,v+.018,z),.007,True,7)
    p.rod('buff',(u,v+.015,z),(u,v+.024,z),.014,True,8)

def wardrobe(p,label,reverse,study=392,inches=26):
    trim=(26-inches)*.0254
    # Narrow the case and rails symmetrically, retaining stile and drawer pull spacing.
    # Keep the hinge on the outer face
    # and the stiles slightly behind it so the return clears at full swing.
    def box(u,v,z,l,d,h):p.box('deck',u,v,z,l,d,h,True)
    with capture(p,label,f'case-{inches}'):
        box(0,-.242,.05,.624-trim,.026,1.876)
        for i in [-1,1]:
            box(i*(.306-trim/2),-.003,.05,.028,.456,1.882)
        box(0,-.006,-.012,.622-trim,.454,.094)
        box(0,-.006,.632,.626-trim,.454,.038)
        box(0,-.008,1.911,.643-trim,.480,.048)
        box(0,-.006,1.959,.6604-trim,.492,.033)
        p.rod('buff',(-(.299-trim/2),0,1.785),((.299-trim/2),0,1.785),.013,True,8)
        for k in range(3):
            z=.082+.183*k
            box(0,-.007,z,.578-trim,.444,.178)
            box(0,.219,z+.016,.539-trim,.014,.146)
            for i in [-1,1]:knob(p,i*.169,.225,z+.089)
    panel=Parts(p.batches,'GlassPress392',p.section,p.origin+p.left*.230,p.axis[:2])
    panel.origin.z+=.675
    record(panel,.578-trim,1.231,label+' wardrobe','wardrobe',reverse)
    leaves[-1].update(level='B',study=study)
    with capture(panel,label,f'glass-{inches}-{int(reverse)}'):
        panel.box('deck',0,-.023,0,.578-trim,.022,1.231,True)
        for i in [-1,1]:
            panel.box('deck',i*(.259-trim/2),-.006,0,.060,.012,1.231,True)
        for z in [0,1.157]:
            panel.box('deck',0,-.006,z,.458-trim,.012,.074,True)
        panel.box('iron',0,-.007,.074,.458-trim,.010,1.083,True)
        plate(panel,-.002,.074,.458-trim,1.083,'Single wardrobe')
        plates[-1]['hinge']=leaves[-1]['label']
        knob(panel,-(.255-trim/2) if reverse else (.255-trim/2),0,.421)

def table(p,deck):
    def box(u,v,z,l,d,h):p.box('deck',u,v,z,l,d,h,True)
    for i in [-1,1]:
        for j in [-1,1]:
            u,v=i*.362,j*.172
            x,s=(p.origin+p.axis*u+p.left*v)[:2]
            foot=deck(x,s,'B')-p.origin.z-.002
            turn(p,'deck',u,v,[(foot,.024),(.029,.03),(.083,.016),(.127,.032),
                 (.173,.021),(.396,.02),(.445,.034),(.488,.024),(.544,.035)],8)
    box(0,-.012,.539,.791,.392,.241)
    seat(p,'deck',0,0,.78,.8382,.46,.046,.026,.008)
    for u,w,count in [(0,.343,1),(-.278,.194,2),(.278,.194,2)]:
        for j in range(count):
            z=.551+.215*j/count
            box(u,.191,z,w,.019,.215/count-.006)
            knob(p,u,.200,z+.1075/count)
    for i in [-1,1]:
        turn(p,'deck',i*.27,-.168,[(.826,.032),(.913,.034),(.957,.022),
             (1.59,.018),(1.65,.029),(1.68,.018),(1.72,.033),(1.748,.01)],8)
    looking_glass(p)

def looking_glass(p,rise=0):
    center=1.374+rise
    p.rod('buff',(-.27,-.168,center),(.27,-.168,center),.013,True)
    def frame(a,b,v):
        return [(x,v,center+y) for x,y in [(-a+.045,-b),(a-.045,-b),(a,-b+.045),
            (a,b-.045),(a-.045,b),(-a+.045,b),(-a,b-.045),(-a,-b+.045)]]
    p.sweep('deck',[frame(.235,.453,v) for v in [-.194,-.141]],True)
    p.sweep('iron',[frame(.203,.417,v) for v in [-.141,-.132]],True)
    plate(p,-.132,.957+rise,.406,.834,'Single dresser',corner=.045)
    path=frame(.215,.430,-.138)
    p.pipe('deck',path+path[:1],.01,True,7)

def furnish(batches,nav,deck,name,inventory):
    narrow=name in ('B-18','B-19','B-24','B-25','B-30','B-31','B-36','B-37')
    forward=name in ('B-7','B-8','B-9','B-10','B-11','B-12','B-14','B-15')
    window_return=name in ('B-38','B-39')
    if not (narrow or forward or window_return) and name not in ('B-20','B-21','B-26','B-27','B-32','B-33'):return
    leaf,=[d for d in leaves if d['label']==name and d['family']=='ForwardLeaf']
    x,s=leaf['x'],leaf['s']
    hand=1 if x>0 else -1
    _,_,sx,ss,sw,*_=next(r for r in inventory if r[:2]==[name,'Sofa'])
    _,_,_,bs,_,bh,*_=next(r for r in inventory if r[:2]==[name,'Basin'])
    direction=1 if ss>s else -1
    edge=abs(x)+(leaf['w']+.035)/2
    span=abs(sx)-sw/2-edge
    section='room-bridge-392-'+str(int(s//5))
    def item(kind,X,S,w,h,axis):
        nav.setdefault('fit392',[]).append([name,kind,X,S,w,h])
        nav['obstacles'].append(['B',S-h/2,S+h/2,X-w/2,X+w/2])
        return Parts(batches,kind+'392',section,(X,S,deck(X,S,'B')),axis)
    # Study 421. The short entrance bay leaves room for a wardrobe
    # only along the inboard wall. Hinge it beside the washstand.
    if name in ('B-7','B-8'):
        case=item('Wardrobe',hand*4.667,23.58,.510,.6604,(0,hand))
        wardrobe(case,name,hand<0,study=421)
        return
    # Study 417. Move 11 mm outboard of the 790 mm bay midpoint
    # to balance the projecting jamb against the bed-end fittings.
    if name in ('B-9','B-10'):
        case=item('Wardrobe',hand*8.221,s-.307,.6604,.510,(1,0))
        wardrobe(case,name,hand>0,study=417)
        # Study 425. Olympic lot 287 describes the smaller pedestal type.
        from detail425 import pedestal
        pedestal(item('Dresser',hand*6.942,23.596,.440,.6604,(0,hand)),deck,looking_glass)
        return
    # Study 412. The bed runs fore and aft here. Keep the mirror door
    # forward-hinged and the table across the forward partition.
    if name in ('B-11','B-12'):
        case=item('Wardrobe',hand*6.341,26.94,.510,.6604,(0,-hand))
        wardrobe(case,name,hand>0,study=412)
        table(item('Dresser',hand*6.055,26.19,.8382,.460,(-1,0)),deck)
        return
    if name in ('B-14','B-15'):
        # Use the aft inboard corner, clear of the table and settee.
        from detail434 import corner
        corner(item,deck,name,hand,knob)
        table(item('Dresser',hand*8.108,26.52,.460,.8382,(0,-hand)),deck)
        return
    compact=name in ('B-18','B-19','B-24','B-25','B-30','B-31')
    if compact:
        case=item('Wardrobe',hand*5.893,s+direction*.307,.6096,.510,(-direction,0))
        wardrobe(case,name,hand==direction,study=432,inches=24)
    assert abs(span-(.650 if compact else .625 if narrow else .815))<.00001,name
    # Study 406. Retain the 33-inch dresser alongside the basin.
    # The 26-inch wardrobe cannot fit the narrower entrance wall.
    if not narrow:
        case=item('Wardrobe',hand*(edge+span/2),s+direction*.307,.6604,.510,(-direction,0))
        wardrobe(case,name,case.axis.x==hand,study=412 if window_return else 392)
    centre=bs-direction*(bh/2+.04+.8382/2)
    table(item('Dresser',hand*(4.637 if narrow else 7.127),centre,.460,.8382,(0,hand)),deck)
    # Study 408. These longer cabins have room aft of the settee.
    # Both doors hinge at the forward end and swing into the cabin.
    if name in ('B-36','B-37'):
        case=item('Wardrobe',hand*6.543,45.04,.510,.6604,(0,-hand))
        wardrobe(case,name,hand>0,study=408)
