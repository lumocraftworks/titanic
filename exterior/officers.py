"""Wheelhouse after bulkhead and two blind rooms. Read, figs 1 and 6."""
from fittings import Parts
from joinery import door, frame, paired_door

# Pilot door swings inboard of the berth. Its centre is a fit, not a surveyed offset.
def wheel_door(side):
    return 1.89 if side>0 else -2.19

def rooms(q,solid,box):
    hand,depth=q.chart
    a,b=28.32,28.32+depth
    port,starboard=wheel_door(-1),wheel_door(1)
    for l,r in [(-3.04,port-.42),(port+.42,starboard-.42),(starboard+.42,3.04)]:
        solid('T',a-.052,a+.052,l,r,2.87)
    for side in [-1,1]:
        box('shell','chalk',wheel_door(side),a,q.levels['T']+2.04,.84,.104,.83)
    solid('T',a,b,-.045,.045,2.87)
    solid('T',a,b,*sorted([-.61*hand,-.04*hand]),2.87)
    # Chart table, shallow locker and pilot berth share their walking footprints.
    for sign,l,r,start,end,h in [(hand,.07,1.77,b-.626,b,.92),
            (-hand,2.43,3.02,a+.063,b,.49),
            (-hand,.86,1.39,b-.49,b,.86)]:
        solid('T',start,end,*sorted((sign*l,sign*r)),h,'deck','bridge')

def fit(q,batches,deck):
    hand,depth=q.chart
    a,b=28.32,28.32+depth
    def part(name,x,s,z=0,axis=(1,0)):
        return Parts(batches,name,'bridge',(x,s,deck(x,s,'T')+z),axis)
    for side in (-1,1):
        jamb=part('WheelDoor',wheel_door(side),a)
        jamb.box('iron',0,0,0,.93,.168,.03,True)
        jamb.box('deck',0,0,2.036,.98,.169,.075,True)
        for j in (-1,1):
            jamb.box('deck',j*.432,0,0,.061,.169,2.075,True)
        # Working leaves in public55.
    # Fan trunk lights, two in chart room and one in pilot's cabin.
    for offset in [1.524,.3048,-.9144]:
        x=hand*offset
        light=part('FanLight',x,b,1.10)
        frame(light,.48,.735,False,1)
        light.box('deck',.068,.055,.03,.041,.055,.687,True)
        light.rod('buff',(-.14,.072,.078),(-.14,.139,.078),.016,True)
    table=part('ChartTable',hand*.921,b-.33)
    table.box('deck',0,0,.92,1.78,.717,.051,True)
    for dy in [-.33,.33]:table.box('deck',0,dy,.965,1.78,.032,.029,True)
    for i in range(4):
        table.box('deck',0,.31,.303+i*.146,1.578,.049,.134,True)
        for x in [-.52,.52]:
            table.rod('buff',(x,.327,.367+i*.146),(x,.373,.367+i*.146),.023,True)
    # Shallow case at the old solid footprint, with open shelving.
    for x in [1.865,2.42,2.975]:
        case=part('ChartCase',hand*x,b-.265)
        case.box('deck',0,0,0,.046,.53,2.17,True)
    case=part('ChartCase',hand*2.42,b-.265)
    for z in [.04,.44,.87,1.3,1.73,2.13]:
        case.box('deck',0,0,z,1.16,.49,.041,True)
        case.box('deck',0,.241,z,1.16,.023,.067,True)
    # Keep the central shelf divider and independently operable fronts.
    for j in (-1,1):
        d=part('ChartLocker',hand*2.42+j*.29,b-.54)
        d.origin.z=deck(hand*2.42,b-.54,'T')
        paired_door(d,.51,2.095,j>0)
    bed=part('PilotBerth',-hand*2.725,(a+b)/2)
    bed.box('chalk',0,0,.49,.57,depth-.16,.132,True)
    bed.box('chalk',0,-.725,.622,.465,.369,.092,True)
    for j in [-1,1]:bed.box('deck',0,j*(depth/2-.1),.49,.59,.054,.261,True)
