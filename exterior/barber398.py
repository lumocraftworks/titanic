"""Olympic comparison, with inferred dimensions and arrangement. Study 398."""
from detail33 import turn,seat
from mirrors220 import plate

def layout(fixed):
    fixed('Press',-3.155,125.03,.51,.79,-1,0)
    fixed('Sofa',-3.24,127.00,.66,1.86,-1,0)
    fixed('Basin',-6.64,126.6,.56,.70,1,0)
    for s in (125.55,127.65):
        fixed('Barber counter',-6.64,s,.56,1.39,1,0)
        fixed('Barber chair',-5.38,s,1.12,.69,-1,0)

def counter(p):
    def box(m,u,v,z,w,d,h):p.box(m,u,v,z,w,d,h,True)
    for u in (-.64,.64):
        box('deck',u,0,.04,.053,.50,.74)
        box('deck',u,0,.02,.074,.53,.07)
    box('deck',0,-.24,.07,1.26,.04,.69)
    seat(p,'chalk',0,0,.78,1.39,.56,.049,.032,.008)
    for u in (-.425,0,.425):
        box('deck',u,0,.58,.415,.52,.19)
        box('deck',u,.26,.59,.39,.012,.158)
        p.rod('buff',(u,.263,.673),(u,.28,.673),.022,True,8)
    box('deck',0,-.233,.829,1.24,.068,1.22)
    box('iron',0,-.19,.955,1.05,.014,.98)
    plate(p,-.183,.955,1.05,.98,'Barber glass')
    for k in (-1,1):
        box('deck',k*.55,-.18,.91,.047,.06,1.07)
        box('deck',0,-.18,1.42+k*.514,1.1,.06,.048)
    box('deck',0,-.23,2.04,1.30,.13,.045)
    # A low retaining rail on the worktop.
    for k in (-1,1):p.rod('buff',(k*.59,-.10,.828),(k*.59,-.10,.918),.012,True,8)
    p.rod('buff',(-.60,-.10,.915),(.60,-.10,.915),.011,True,8)

def chair(p):
    # Facing the counter. Leave the raised footboard inside the floor reserve.
    turn(p,'iron',0,-.096,[(0,.25),(.045,.26),(.082,.19),(.11,.084),(.36,.066),(.42,.15)],16)
    turn(p,'buff',0,-.096,[(.287,.074),(.32,.078),(.338,.073)],12)
    seat(p,'deck',0,-.096,.416,.55,.51,.076)
    seat(p,'iron',0,-.096,.492,.52,.49,.106)
    p.box('deck',0,-.38,.53,.5,.065,.56,True)
    p.box('iron',0,-.335,.62,.45,.045,.425,True)
    for k in (-1,1):
        for v in (-.27,.09):
            turn(p,'buff',k*.28,v,[(.45,.026),(.51,.02),(.696,.016),(.723,.032)],8)
        seat(p,'deck',k*.28,-.09,.72,.1,.52,.063,.035)
        p.rod('iron',(k*.195,.08,.45),(k*.195,.385,.195),.019,True,8)
    p.box('iron',0,.424,.177,.46,.21,.032,True)
    for i in range(-4,5):p.box('buff',.05*i,.424,.209,.012,.18,.008,True)
    p.rod('buff',(0,-.38,1.08),(0,-.38,1.21),.015,True,8)
    p.rod('iron',(-.14,-.36,1.23),(.14,-.36,1.23),.065,True,12)
