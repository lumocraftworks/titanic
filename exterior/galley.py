"""D Deck service spaces. Stations and uncertainties in docs/sprint24.md."""
from service_stair import limits
import pantry47,service48

def rooms(q,nav,area,box):
    g=q.galley
    front=q.passenger['dining'][1]
    a,b,c,d=g['bands']
    end,serve=q.secondClass['service']
    w=g['width']
    L,R=g['lobby']
    start,stop,r=limits(q)
    z=q.levels['d']
    def block(l,h,u,v,H=2.72,base=0,mat='chalk',collision=True):
        if collision:nav['obstacles'].append(['d',u,v,l,h])
        box('galley',mat,(l+h)/2,(u+v)/2,z+base,h-l,v-u,H)
    def slab(u,v,l,h):
        area('d',u,v,l,h)
        block(l,h,u,v,.12,-.12,'deck',False)
        if (u,v,l,h)==(147,154.69,3.88,12.91):
            from surgery613 import CUT,TOP,OUT
            for left,right,a1,b1 in ((l,h,u,CUT),(l,8.33,CUT,TOP),(OUT,h,CUT,TOP),(l,h,TOP,v)):
                block(left,right,a1,b1,.075,2.68,'chalk',False)
        else:block(l,h,u,v,.075,2.68,'chalk',False)
    def door(s,l,h,x,width,name,side=False):
        def piece(u,v,H=2.72,base=0,mat='chalk',hit=True,t=.05):
            if side:block(s-t,s+t,u,v,H,base,mat,hit)
            else:block(u,v,s-t,s+t,H,base,mat,hit)
        i,j=x-width/2,x+width/2
        assert l<=i<j<=h
        piece(l,i)
        piece(j,h)
        piece(i,j,.55,2.17,'chalk',False)
        for k in [i,j]:
            piece(k-.04,k+.04,2.17,0,'deck',False,.082)
            piece(k-.065,k+.065,.16,0,'iron',False,.09)
        piece(i-.115,j+.115,.093,2.15,'deck',False,.09)
        piece(i,j,.012,0,'iron',False,.075)
        nav['serviceD'].append(['d',x if side else s,s if side else x,width,name,'x' if side else 's'])
    # Keep the actual stair opening and both engine casings out of the slabs.
    slab(front,a,-w,w)
    for sign in [-1,1]:
        l,h=sorted([sign*r,sign*w])
        slab(a,b,l,h)
        X=sign*r
        for u,v in [(a,start),(stop,b)]:block(X-.05,X+.05,u,v)
    for s in [a,b]:block(-r,r,s-.05,s+.05)
    # Side exit in the port wall of the existing D return landing.
    door(-r,start,stop,q.stewards[3]+.99,1.01,'Stewards’ return to pantry',True)
    slab(b,c,-w,w)
    slab(c,d,-w,g['turbine'])
    slab(d,end,-w,R)
    pantry47.rooms(q,nav,slab,block)
    service48.rooms(nav,slab,block)
    t,H=g['washEnd'],g['washSide']
    slab(130,t,w,H)
    door(w,130,t,g['wash'],1.24,'Galley wash-up',True)
    for s in [130,t]:block(w,H,s-.05,s+.05)
    block(H-.05,H+.05,130,t)
    door(b,-w,-r,g['port'],1.32,'Port galley door')
    door(b,r,w,g['starboard'],1.32,'Starboard galley door')
    door(c,-w,g['turbine'],g['alley'],1.18,'Galley to pantry passage')
    x,r,path=g['spiral']
    door(c,g['turbine'],w,x-r/2,r,'Restaurant spiral stair')
    block(g['turbine']-.05,g['turbine']+.05,c,d)
    block(g['turbine'],R,d-.05,d+.05)
    door(d,-w,g['turbine'],g['alley'],1.18,'Pantry return')
    door(L,d,end,g['turn'],1.24,'Passage to second-class pantry',True)
    block(R-.05,R+.05,d,end)
    block(-w,L,end-.05,end+.05)
    for l,h in [(L,serve-.68),(serve+.68,R)]:
        nav['obstacles'].append(['d',end-.05,end+.05,l,h])

def fit(q,nav,batches,deck):
    from fittings import Parts
    from dining_profile import height
    from skin import zone
    g=q.galley
    def part(name,x,s,w=0,l=0,axis=(1,0)):
        h=deck(x,s,'d')+height(vars(q),s)-q.levels['d']
        if w:nav['obstacles'].append(['d',s-l/2,s+l/2,x-w/2,x+w/2])
        return Parts(batches,'Galley.'+name,zone(s),(x,s,h),axis)
    def table(x,s,w,l,kind):
        p=part(kind,x,s,w,l)
        for i in [-1,1]:
            for j in [-1,1]:
                p.box('deck',i*(w/2-.074),j*(l/2-.08),-.018,.08,.08,.88,True)
            p.box('deck',i*(w/2-.073),0,.72,.082,l-.09,.128,True)
        p.box('deck',0,0,.17,w-.076,l-.08,.048,True)
        p.box('chalk',0,0,.84,w,l,.064,True)
        return p
    pantry47.fit(nav,part,table)
    service48.fit(part,table)
    # Comparative total frontage, divided over four working faces.
    length=g['frontageFt']*.3048/4
    for sign,x in [(-1,-2.23),(1,2.23)]:
        p=part('Range',x,131.25,1.63,length)
        p.box('iron',0,0,-.02,1.5,length-.14,.16,True)
        p.box('iron',0,0,.14,1.41,length-.06,.73,True)
        p.box('iron',0,0,.87,1.58,length,.067,True)
        for side in [-1,1]:
            p.rod('buff',(side*.783,-length/2,.822),(side*.783,length/2,.822),.022,True)
            for i in range(5):
                y=length*(i-2)/5
                p.rod('iron',(side*.71,y,.82),(side*.79,y,.82),.03,True)
                p.rod('port',(side*.38,y,.937),(side*.38,y,.956),.284,True,16)
                if sign==side==1 and i==4:continue
                p.box('port',side*.717,y,.224,.036,1.04,.49,True)
                p.box('iron',side*.74,y,.254,.027,.96,.423,True)
                p.rod('buff',(side*.79,y-.29,.587),(side*.79,y+.29,.587),.017,True)
                for j in [-1,1]:
                    p.rod('iron',(side*.738,y+j*.276,.587),(side*.79,y+j*.276,.587),.025,True)
                    p.box('iron',side*.756,y+j*.41,.236,.055,.118,.053,True)
        # Low stockpots. The comparative description puts the flues below deck.
        for j in [-1,1]:
            y=j*length*.2
            p.rod('iron',(0,y,.945),(0,y,1.37),.306,True,20)
            p.rod('buff',(0,y,1.37),(0,y,1.4),.323,True,20)
            p.rod('iron',(0,y,1.4),(0,y,1.46),.055,True)
            for side in [-1,1]:
                p.pipe('iron',[(side*.28,y-.09,1.29),(side*.38,y-.09,1.29),
                               (side*.38,y+.09,1.29),(side*.28,y+.09,1.29)],.016,True)
        table(sign*4.83,131.4,1.04,6.7,'Preparation')
        # Tall serving dressers with a rectangular pass above the counter.
        for s in [112,119.95]:
            p=table(sign*7.64,s,1.14,4.33,'Pass')
            for j in [-1,1]:
                p.box('deck',sign*.053,j*2.11,.904,1.02,.08,1.24,True)
                p.box('deck',sign*.518,j*1.59,.91,.066,1.09,1.2,True)
            for z in [1.59,2.1]:p.box('deck',sign*.13,0,z,.85,4.3,.054,True)
            for i in range(-4,5):
                for z in [.904,1.644]:
                    for k in range(4):
                        h=z+k*.023
                        p.rod('chalk',(0,i*.414,h),(0,i*.414,h+.02),.149,True,12)
        if sign==1:
            p=table(3.18,149.32,1.04,2.85,'HotCloset')
            p.box('iron',0,0,.22,.93,2.69,.6,True)
            for i in [-1,0,1]:
                p.box('port',-.475,i*.88,.26,.032,.81,.48,True)
                p.box('buff',-.502,i*.88,.64,.039,.28,.032,True)
    # The scullery trough is open above its drainboard, against the outer wall.
    p=part('Scullery',10.47,132.4,.89,3.95)
    p.box('iron',0,0,.56,.83,3.92,.055,True)
    for i in [-1,1]:
        p.box('iron',i*.405,0,.6,.052,3.92,.312,True)
        for j in [-1,1]:p.box('iron',i*.347,j*1.84,-.01,.066,.066,.58,True)
    for j in [-1,0,1]:
        p.box('iron',0,j*1.94,.6,.825,.046,.312,True)
        if j:p.pipe('buff',[(.38,j,.92),(.38,j,1.23),(.1,j,1.23),(.1,j,1.14)],.026,True)
    for h in [1.48,1.72]:
        p.rod('iron',(.39,-2.38,h),(.39,2.38,h),.044,True)
        for j in [-2,-1,0,1,2]:p.rod('buff',(.39,j-.047,h),(.39,j+.047,h),.057,True)
    # Bracketed transverse beams and columns at the range ends.
    for s in [127.12,135.42]:
        for sign in [-1,1]:
            p=part('Stanchion',2.23*sign,s,.25,.25)
            p.rod('chalk',(0,0,-.02),(0,0,2.58),.083,True,12)
            for h in [0,.17,2.35,2.48]:p.rod('iron',(0,0,h),(0,0,h+.092),.136,True,12)
            for j in [-1,1]:p.girder('chalk',(0,0,2.13),(j*.58,0,2.55),.084,.093,True)
        for i in range(-2,3):
            p=part('Beam',i*3.336,s)
            p.box('chalk',0,0,2.475,3.34,.176,.207,True)
            p.box('iron',0,0,2.46,3.34,.22,.035,True)
