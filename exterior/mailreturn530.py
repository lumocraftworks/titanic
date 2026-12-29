"""Plate V centreline swing between baggage and mails, aft of the hatch."""
from fittings import Parts
from doors29 import record,leaves

S,A,B,H=17.32,13.42,21.88,2.05
L,R=-3.34,4.02

def build(q,nav,batches):
    z=q.levels['Mail']
    assert z==q.levels['Baggage']==-16.30
    t=Parts(batches,'MailReturn530','well',(0,0,z))
    def slab(m,l,r,a,b,k,h):
        t.box(m,(l+r)/2,-(a+b)/2,k,r-l,b-a,h)
    slab('deck',L,R,A,B,-.07,.07)
    slab('chalk',L,R,A,B,H,.035)
    # Downstand immediately inside both taller ceilings.
    for x in [L-.04,R]:
        slab('chalk',x,x+.04,A,B,H,2.20-H)
    for level,l,r in [('Baggage',L,.035),('Mail',-.035,R)]:
        nav['areas'].append([level,A,B,l,r])
        # Match the 920 mm stop width in the walking envelope.
        for side in [-1,1]:
            a=S+side*.50
            nav['obstacles'].append([level,a-.04,a+.04,-.055,.055])
        for a,b in [(A,A+.06),(B-.06,B),(A+.06,S-.54),(S+.54,B-.06)]:
            u,v=(l,r) if b-a<.1 else (-.035,.035)
            nav['obstacles'].append([level,a,b,u,v])
    for a,b in [(A,A+.06),(B-.06,B)]:
        slab('chalk',L,R,a,b,0,H)
    for a,b in [(A+.06,S-.54),(S+.54,B-.06)]:
        slab('chalk',-.035,.035,a,b,0,H)
    slab('chalk',-.035,.035,S-.54,S+.54,2.00,H-2.00)
    # 1.00 m jamb width, rebates on baggage side. Swing towards the mail.
    for sign in [-1,1]:
        a=S+sign*.52
        slab('iron',-.055,.055,a-.02,a+.02,0,2.00)
    slab('iron',-.055,.055,S-.50,S+.50,1.975,.025)
    # Stops cover the gaps against the resting leaf. At full opening
    # the hinge sits on the mail side, clear of the forward rebate.
    for sign in [-1,1]:
        a=S+sign*.48
        slab('iron',-.054,-.025,a-.02,a+.02,0,1.975)
    slab('iron',-.054,-.025,S-.46,S+.46,1.945,.030)
    for h in [.2,1.70]:
        t.rod('iron',(.025,-S+.474,h-.045),(.025,-S+.474,h+.045),.004)
        slab('iron',.021,.029,S-.50,S-.474,h-.045,.09)
    d=Parts(batches,'MailLeaf530','bridge',(0,S,z),(0,1))
    record(d,.94,1.955,'No. 3 baggage to mail room','public')
    leaves[-1].update(level='Baggage',across='Mail',turn=1,hingeX=.025,hingeStation=S-.474,gate530='X1085')
    nav['leaves'].append(leaves[-1])
    d.box('port',0,0,.012,.94,.046,1.943,True)
    for sign in (-1,1):
        for h in (.2,1.70):
            d.box('iron',-.14,sign*.030,h,.56,.014,.064,True)
            for u in (-.39,-.17,.06):
                d.rod('iron',(u,sign*.037,h+.032),(u,sign*.043,h+.032),.013,True)
        d.rod('buff',(.35,0,.97),(.35,sign*.092,.97),.022,True)
        d.rod('buff',(.35,sign*.092,.97),(.20,sign*.092,.97),.022,True)
    nav['mail530']=[[-4.02,S,'Baggage'],[2.4,S,'Mail'],[2.4,14.92,'Mail'],[4.88,14.92,'Mail']]
    nav['lowerPaths'].append(nav['mail530'])
