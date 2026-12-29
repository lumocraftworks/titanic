"""Operable leaves. World coordinates are starboard, aft, up in metres."""
from fittings import Parts

leaves=[]

def record(d,w,h,label='',kind='front',reverse=False):
    x,s,z=d.origin
    ux,us=d.axis[:2]
    if reverse:ux,us=-ux,-us
    leaves.append(dict(family=d.name,x=x,s=s,z=z,ux=ux,us=us,w=w,h=h,
                       label=label or d.name,kind=kind,turn=-1 if reverse else 1))

def accommodation(routes,batches,deck):
    from skin import zone
    for level,s,x,width,label,axis in routes['roomDoors']+routes['suiteDoors']+routes['bDoors']+[routes['link410'],routes['link411'],routes['link415'],routes['link419'],routes['link423'],*routes['links431']]:
        if any(t in label.lower() for t in ['cross passage','branch','alley','wash passage','single cabin passage']):continue
        w=width-.032
        # Keep the turn between each cabin entrance and wardrobe clear.
        # Study 111. C-124 hinges aft, C-122 on its inboard jamb.
        hand=-1 if label in ('Starboard surgery','C-59','C-63','C-66','C-69','C-70','C-75','C-81','Starboard service','C-121','C-124','C-125','C-126','C-130','C-134','C-140') else 1
        # Study 494. Open the starboard wardrobe entrances about their
        # outboard jambs, mirroring the six on the port side.
        t=Parts(batches,'RoomLeaf' if level=='C' else 'ParlourLeaf',zone(s),(x,s,deck(x,s,level)),(0,hand) if axis=='x' else (-1 if label.startswith('Starboard wardrobe ') or label in ('C-69 to C-71','C-71 to C-73','C-85 to C-87','Starboard bath 79','Starboard bath 85','C-87 to C-89','C-2','C-3','C-6','C-8','C-10','C-18','C-41','C-109','C-113','C-118','C-122','Port barber shop') else 1,0))
        # Keep a single moving assembly in the regional file, including both handles.
        record(t,w,2.04,label,'room' if level=='C' else 'suite')
        # 415. This leaf hinges inboard, still opening aft into the next room.
        if label=='C-75 to C-77':leaves[-1].update(study=423,level='C',turn=-1)
        if label=='C-77 to C-79':leaves[-1].update(study=419,level='C',turn=-1)
        if label=='C-81 to C-83':leaves[-1].update(study=415,level='C',turn=-1)
        if label in ('C-69 to C-71','C-71 to C-73'):leaves[-1].update(study=431,level='C')
        if label=='C-85 to C-87':leaves[-1].update(study=411,level='C')
        if label=='C-87 to C-89':leaves[-1].update(study=410,level='C')
        if level=='C':
            # Study 70. Fixed head between the 2.04 m moving panel and
            # the 2.17 m rough opening. The face is a provisional fit.
            head=Parts(batches,'CabinHead70','shell',t.origin,t.axis[:2])
            if label=='Starboard surgery':
                # Plate IV. Throw back into the alley, clear of the
                # stair landing. The exact stop is a clearance fit.
                leaves[-1].update(hingeX=x-.084,stop618=172)
                head.box('deck',0,0,2.054,width+.15,.081,.116)
            else:head.box('deck',0,0,2.04,width,.081,.13)
        if level=='B':
            leaves[-1]['turn']=1 if axis=='s' else (1 if x>0 else -1)*(-1 if 'bath' in label else 1)
            for j in [-1,1]:t.box('deck',j*(w/2-.03),0,.08,.055,.056,1.92,True)
        t.box('deck',0,0,.026,w,.04,2.014,True)
        # 502. Keep the forward hinge indicated on exhibit 14b. Reduce
        # applied relief equally on both faces to clear the C-80 footpost.
        panel,depth,rail,back,slat,thickness=(
            (.019,.016,.027,.028,.032,.010) if label=='C-80' else
            (.022,.022,.034,.034,.041,.016))
        for face in (-1,1):
            for z,h in [(.14,.41),(.69,.42),(1.24,.67)]:
                t.box('deck',0,face*panel,z,w-.16,depth,h,True)
                for j in [-1,1]:
                    t.box('deck',j*(w/2-.08),face*rail,z,.026,.018,h,True)
                for a in [z,z+h]:t.box('deck',0,face*rail,a,w-.14,.018,.024,True)
            t.box('port',0,face*back,.18,w-.23,.007,.33,True)
            for j in range(8):t.box('deck',0,face*slat,.19+j*.04,w-.23,thickness,.019,True)
            u=w/2-.068
            t.box('buff',u,face*.026,.872,.054,.02,.198,True)
            t.rod('buff',(u,0,.99),(u,face*.073,.99),.021,True)
            t.rod('buff',(u,face*.073,.99),(u-.115,face*.073,.99),.015,True)
