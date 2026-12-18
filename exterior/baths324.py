"""Printed positions in Love 006, study 324. Heights, hardware and plumbing inferred."""
from math import cos,sin,tau
from forward299 import height

# Set out the stations separately from the D passage door schedule.
TUBS=(-4.84,-1.65,.43,2.405)
BASINS=(.68,1.31,1.94)
PITCH=6.06/7
TOILETS=tuple(-3.04+PITCH*(i+.5) for i in range(7))

def layout(nav):
    marks=nav['sanitary324']=[]
    def mark(label,x,s,w,d):
        marks.append([label,x,s,w,d])
        nav['obstacles'].append(['d',s-d/2,s+d/2,x-w/2,x+w/2])
    for x in TUBS:mark('Tub',x,24.86,.69,1.63)
    for x in TOILETS:mark('WC',x,29.90,.57,.87)
    for i in range(1,7):mark('Partition',-3.04+i*PITCH,29.56,.047,1.57)
    mark('Basin stand',1.31,27.222,1.89,.56)
    for x in BASINS:marks.append(['Basin',x,27.222,.54,.46])

def build(q,nav,batches,deck):
    from sanitary67 import bath
    from cabin221 import closet
    from fittings import Parts
    layout(nav)
    def floor(x,s):
        return deck(x,s,'d')+height(q,s)-q.levels['d']
    for label,x,s,w,d in nav['sanitary324']:
        # Keep reusable shapes in their own D batches, leaving the C
        # fixture register independent of these fittings.
        axis=(0,1) if label=='Tub' else (-1,0) if label.startswith('Basin') else (1,0)
        local={}
        t=Parts(local,'D324','bridge',(x,s,floor(x,s)),axis)
        if label=='Tub':
            bath(t,d/2,w/2)
        elif label=='WC':
            closet(t,w/2,.38)
        elif label=='Partition':
            for end in (-1,1):
                u=end*(d/2-.028)
                z=floor(x,s-u)-t.origin.z
                t.box('deck',0,u,z,.058,.056,1.88-z,True)
            t.box('chalk',0,0,.145,.032,d-.056,1.65,True)
            t.box('deck',0,0,1.795,w,d,.064,True)
            t.box('deck',0,0,.102,w,d,.043,True)
        elif label=='Basin stand':
            t.box('chalk',0,0,.76,w,d,.047,True)
            t.box('chalk',0,-.25,.807,w,.028,.165,True)
            for u in [-.88,-.315,.315,.88]:
                bottom=floor(x-u,s+.215)-t.origin.z
                t.rod('iron',(u,.215,bottom),(u,.215,.76),.021,True,10)
                t.rod('buff',(u,.215,bottom),(u,.215,bottom+.028),.041,True,10)
                t.girder('iron',(u,-.25,.75),(u,.215,.42),.032,.03,True)
        else:
            t.sweep('chalk',[[(r*cos(i*tau/18),.034+r*.74*sin(i*tau/18),z)
                                for i in range(18)] for r,z in
                                [(.15,.803),(.24,.87),(.25,.90),(.23,.91),(.145,.85),(.034,.829)]],True)
            t.rod('iron',(0,.034,.827),(0,.034,.835),.033,True,10)
            t.pipe('iron',[(0,.034,.76),(0,.034,.49),(0,-.052,.44),(0,-.243,.44)],.023,True)
            for k in [-1,1]:
                a=k*.123
                t.pipe('buff',[(a,-.181,.805),(a,-.181,.982),(a,-.064,.982),(a,-.064,.946)],.016,True)
                t.rod('buff',(a-.037,-.181,1.004),(a+.037,-.181,1.004),.012,True,8)
                t.rod('buff',(a,-.181,.968),(a,-.181,1.008),.012,True,8)
        for (section,mat,_),(verts,faces) in local.items():
            v,f=batches.setdefault(('bridge',mat,'D324'+label.replace(' ','')),([],[]))
            offset=len(v)
            f.extend(tuple(offset+i for i in poly) for poly in faces)
            v.extend(verts)
