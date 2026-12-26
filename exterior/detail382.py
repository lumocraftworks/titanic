"""One fixed bed and an occasional sofa place. See study 382, figure 108."""
from fittings import Parts
from detail33 import turn

SINGLES = {f'B-{base+i}' for base in (18,24,30,36) for i in range(4)}
SINGLES.update(f'B-{n}' for n in (7,8,9,10,11,12,14,15))

def bed_end(part,name,inventory,L,D,H,j):
    assert abs(L-.985)<.001 and .38<=D<=.4
    s=part.origin.y
    p=Parts(part.batches,'Bed382',part.section,part.origin,part.axis[:2])
    p.left*=(D-.04)/.36
    u=j*(L-.04)
    for side in (-1,1):
        turn(p,'deck',u,side*.36,[(H+.026,.028),(H+.056,.032),
             (H+.079,.024),(H+.126,.013),(H+.137,.019),(H+.144,.013)],8)
    def rail(rows):
        p.sweep('deck',[[(u+dx,v,z) for dx,z in
            ((-.024,a),(-.024,b),(.024,b),(.024,a))] for v,a,b in rows],True)
    def spindle(v,a,b):
        turn(p,'deck',u,v,[(a+(b-a)*k,r) for k,r in
            ((0,.016),(.13,.009),(.55,.015),(.89,.01),(1,.016))],6)
    p.box('deck',u,0,.35,.054,.72,.057,True)
    if j>0:
        # Six short turnings over a low arched head field. The narrow
        # outer stiles drop down to a shaped shoulder on either side.
        def arch(v):return .733-.13*(v/.211)**2
        rail([(v,.36,arch(v)) for v in (.211*i/8 for i in range(-8,9))])
        rail([(.261*i/8,.849,.884+.05*(1-(i/8)**2)**2) for i in range(-8,9)])
        for i in range(6):
            v=(i-2.5)*.062
            spindle(v,arch(v)-.010,.853)
        for side in (-1,1):
            rail([(side*v,a,b) for v,a,b in [
                (.17,.624,.667),(.214,.643,.703),(.257,.653,.698),
                (.311,.645,.681),(.36,.661,.706)][::side]])
            p.sweep('deck',[[(u+dx,side*v+dy,z) for dx,dy in
                ((-.021,-.015),(.021,-.015),(.021,.015),(-.021,.015))]
                for z,v in ((.665,.236),(.76,.219),(.855,.239))],True)
        return
    rail([(.36*i/8,.600,.624+.036*(1-(i/8)**2)**3) for i in range(-8,9)])
    for i in range(10):spindle((i-4.5)*.065,.402,.604)

    # Work from the opposite sofa rather than assuming the same handedness
    # in every bay. Keep the gathered cloth clear of both turned posts.
    (x0,s0),=[row[2:4] for row in inventory if row[:2]==[name,'Sofa']]
    offset=(x0-part.origin.x)*part.left.x+(s0-s)*part.left.y
    assert abs(offset)>.3
    side=1 if offset>0 else -1
    p.box('deck',0,side*.366,.217,1.87,.038,.051,True)
    rows=[]
    for i in range(49):
        x=(i-24)*.036
        rows.extend([(x,side*(.374 if i%2 else .346),.055),
                     (x,side*(.371 if i%2 else .350),.219)])
    p.add('chalk',rows,[(i,i+1,i+3,i+2)[::side] for i in range(0,96,2)],True)
